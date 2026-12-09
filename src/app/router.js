/**
 * URL query parser for ?code=<SECRET_CODE> and ?dev=1.
 * Cleans ?code after handling while preserving ?dev=1 so page reload
 * keeps localStorage state without re-triggering the scan popup.
 */

import { getStageByCode } from '../data/questData.js';

export function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const devParam = params.get('dev');
  const isDev = devParam === '1' || devParam === 'true';

  return {
    code: code ? code.trim() : null,
    isDev,
  };
}

export function clearCodeFromUrl() {
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has('code')) return;
    url.searchParams.delete('code');
    const cleanSearch = url.searchParams.toString();
    const nextUrl = `${url.pathname}${cleanSearch ? `?${cleanSearch}` : ''}${url.hash}`;
    window.history.replaceState({}, '', nextUrl);
  } catch {
    // Ignore history API errors on restricted file:// origins
  }
}

/**
 * Evaluates a scanned QR code against the player's current progress (0..11).
 * Returns one of:
 *   { status: 'unknown', code }
 *   { status: 'next', stage }     // scannedStep === currentStep + 1
 *   { status: 'early', stage }    // scannedStep > currentStep + 1
 *   { status: 'repeat', stage }   // scannedStep <= currentStep
 */
export function evaluateScan(code, currentStep) {
  const stage = getStageByCode(code);
  if (!stage) {
    return { status: 'unknown', code };
  }
  if (stage.step === currentStep + 1) {
    return { status: 'next', stage };
  }
  if (stage.step > currentStep + 1) {
    return { status: 'early', stage };
  }
  return { status: 'repeat', stage };
}
