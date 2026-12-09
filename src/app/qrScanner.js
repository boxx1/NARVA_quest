/**
 * Built-in In-App Mobile QR Scanner for Kuldse Kure Saladus.
 *
 * Dual-engine decoding for 100% iOS Safari + Android Chrome compatibility:
 *   1. Native `BarcodeDetector` API when supported (fast hardware decoding).
 *   2. On-demand `jsQR` pure-JS fallback (loaded lazily only when needed, 0 initial payload).
 * Also supports Torch/Flashlight toggle on winter evenings and a Photo-capture fallback
 * (`<input type="file" capture="environment">`) if live camera access is restricted.
 */

let jsQrPromise = null;

function loadJsQr() {
  if (typeof window.jsQR === 'function') {
    return Promise.resolve(window.jsQR);
  }
  if (jsQrPromise) return jsQrPromise;

  const loadScript = (src) =>
    new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => {
        if (typeof window.jsQR === 'function') resolve(window.jsQR);
        else reject(new Error('jsQR loaded without global'));
      };
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(s);
    });

  jsQrPromise = loadScript('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js')
    .catch(() => loadScript('https://unpkg.com/jsqr@1.4.0/dist/jsQR.min.js'))
    .catch((err) => {
      jsQrPromise = null;
      throw err;
    });

  return jsQrPromise;
}

/**
 * Extracts quest `?code=` or bare stage code from any scanned QR text.
 * Returns:
 *   { type: 'code', code: 'kurg-gate' }
 *   { type: 'start' } // Official start QR without ?code=
 *   { type: 'raw', value: '...' } // Unknown QR string
 */
export function parseScannedQrPayload(rawText) {
  const text = String(rawText || '').trim();
  if (!text) return { type: 'raw', value: '' };

  // 1. Try parsing as URL
  try {
    const parsed = new URL(text);
    const codeParam = parsed.searchParams.get('code');
    if (codeParam) {
      return { type: 'code', code: codeParam.trim().toLowerCase() };
    }
    // Check if it looks like the quest root URL (Start QR)
    const pathLower = parsed.pathname.toLowerCase();
    if (
      pathLower.includes('narva_quest') ||
      parsed.origin === window.location.origin
    ) {
      return { type: 'start' };
    }
  } catch {
    // Not a full URL — fall through to regex / bare code check
  }

  // 2. Query fragment fallback (e.g. "?code=kurg-gate")
  const match = text.match(/[?&]code=([a-z0-9_-]+)/i);
  if (match && match[1]) {
    return { type: 'code', code: match[1].trim().toLowerCase() };
  }

  // 3. Bare secret code (e.g. "kurg-gate")
  if (/^kurg-[a-z0-9_-]+$/i.test(text)) {
    return { type: 'code', code: text.toLowerCase() };
  }

  return { type: 'raw', value: text };
}

/**
 * Creates a decoder function `(canvasCtx, width, height, sourceEl) => Promise<string|null>`
 * preferring native BarcodeDetector and falling back to jsQR.
 */
async function createDecoder() {
  if ('BarcodeDetector' in window) {
    try {
      const formats = await window.BarcodeDetector.getSupportedFormats?.();
      if (!formats || formats.includes('qr_code')) {
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        return async (_ctx, _w, _h, sourceEl) => {
          const results = await detector.detect(sourceEl);
          return results && results.length ? results[0].rawValue : null;
        };
      }
    } catch {
      // Fall through to jsQR
    }
  }

  const jsQR = await loadJsQr();
  return async (ctx, width, height) => {
    const imgData = ctx.getImageData(0, 0, width, height);
    const decoded = jsQR(imgData.data, width, height, { inversionAttempts: 'attemptBoth' });
    return decoded ? decoded.data : null;
  };
}

/**
 * Decodes a QR code from a user-selected/captured image File (photo fallback).
 */
export async function decodeQrFromImageFile(file) {
  const decoder = await createDecoder();
  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Image load failed'));
      el.src = objectUrl;
    });

    // Scale down giant mobile camera photos for snappy decoding
    const maxDim = 1280;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);

    return await decoder(ctx, w, h, canvas);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Manages live camera streaming and frame-by-frame QR detection inside a modal.
 */
export class InAppQrScanner {
  constructor({ videoEl, onDetected, onError, onTorchSupport }) {
    this.videoEl = videoEl;
    this.onDetected = onDetected;
    this.onError = onError;
    this.onTorchSupport = onTorchSupport || (() => {});

    this.stream = null;
    this.videoTrack = null;
    this.torchOn = false;
    this.active = false;
    this.rafId = null;
    this.lastScanTs = 0;
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
    this.decoder = null;
  }

  async start() {
    this.active = true;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.onError('unsupported');
      return;
    }

    try {
      this.decoder = await createDecoder();
    } catch {
      this.onError('decoder');
      return;
    }

    if (!this.active) return;

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
    } catch (err) {
      const name = err?.name || '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        this.onError('permission');
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        this.onError('no-camera');
      } else {
        this.onError('camera-failed');
      }
      return;
    }

    if (!this.active) {
      this.stop();
      return;
    }

    this.videoEl.srcObject = this.stream;
    this.videoEl.setAttribute('playsinline', 'true');
    this.videoEl.muted = true;

    try {
      await this.videoEl.play();
    } catch {
      // Some browsers require autoplay muted (already set)
    }

    this.videoTrack = this.stream.getVideoTracks()[0] || null;
    const caps = this.videoTrack?.getCapabilities?.();
    if (caps && caps.torch) {
      this.onTorchSupport(true);
    }

    this._scheduleLoop();
  }

  async toggleTorch() {
    if (!this.videoTrack) return false;
    const next = !this.torchOn;
    try {
      await this.videoTrack.applyConstraints({ advanced: [{ torch: next }] });
      this.torchOn = next;
      return this.torchOn;
    } catch {
      return false;
    }
  }

  _scheduleLoop() {
    const scanFrame = async (ts) => {
      if (!this.active) return;
      this.rafId = requestAnimationFrame(scanFrame);

      // Decode roughly ~7 frames per second to stay cool & battery-friendly in winter
      if (ts - this.lastScanTs < 140) return;
      if (this.videoEl.readyState < 2 || !this.videoEl.videoWidth) return;

      this.lastScanTs = ts;

      try {
        const vw = this.videoEl.videoWidth;
        const vh = this.videoEl.videoHeight;
        // Cap canvas size for snappy mobile decoding
        const scale = Math.min(1, 640 / Math.max(vw, vh));
        const cw = Math.max(1, Math.round(vw * scale));
        const ch = Math.max(1, Math.round(vh * scale));

        if (this.canvas.width !== cw || this.canvas.height !== ch) {
          this.canvas.width = cw;
          this.canvas.height = ch;
        }

        this.ctx.drawImage(this.videoEl, 0, 0, cw, ch);
        const raw = await this.decoder(this.ctx, cw, ch, this.videoEl);

        if (raw && this.active) {
          this.stop();
          navigator.vibrate?.(65);
          this.onDetected(raw);
        }
      } catch {
        // Ignore transient single-frame decode hiccups
      }
    };

    this.rafId = requestAnimationFrame(scanFrame);
  }

  stop() {
    this.active = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // Ignore track stop errors
        }
      });
      this.stream = null;
    }
    this.videoTrack = null;
    if (this.videoEl) {
      this.videoEl.srcObject = null;
    }
  }
}
