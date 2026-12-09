/**
 * Lightweight zero-asset Web Audio API synthesizer for cinematic steampunk audio:
 * - Warm brass chime on artifact unlock
 * - Gentle friendly two-tone wink on early scan
 * - Heavy metallic clang/clank as each clockwork part locks into place
 * - Uplifting cinematic sub-bass & swelling warm pad across the assembly crescendo
 * - Heavy vault-bolt bronze seal lock
 * - Deep resonant copper Exchange Gong strike at 12:00
 */

class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.activeBed = null;
    this.noiseBuffer = null;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (!this.enabled) {
      this.stopAssemblyBed();
    }
  }

  _ensureContext() {
    if (!this.enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _getNoiseBuffer(ctx) {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  /**
   * Warm brass chime when a new artifact clicks into place.
   */
  playUnlock() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.48);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.52);
    });
  }

  /**
   * Soft playful double-boop for early scan.
   */
  playEarlyWink() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [440, 554.37].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.11);
      gain.gain.setValueAtTime(0.0001, now + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.1, now + i * 0.11 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.28);
    });
  }

  /**
   * Heavy metallic steampunk clang/clank as each scattered artifact locks into the mechanism.
   * Combines:
   *  1. Band-passed steel-on-brass impact noise transient
   *  2. Layered inharmonic metallic bell/gear partials
   *  3. Punchy mechanical low-end weight thud
   */
  playAssemblyClang(index = 0) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Slight pitch variation per piece so the cascade feels organically mechanical
    const pitchShift = 0.88 + (index % 5) * 0.065 + Math.min(index, 10) * 0.022;

    // 1. Sharp metallic strike transient (band-passed noise burst)
    const noise = ctx.createBufferSource();
    noise.buffer = this._getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400 * pitchShift, now);
    bp.Q.setValueAtTime(4.2, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.24, now + 0.004);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    noise.connect(bp);
    bp.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.1);

    // 2. Inharmonic metallic ring partials (steel + brass resonance)
    const baseMetal = 390 * pitchShift;
    const ratios = [
      { r: 1.0, g: 0.095, dur: 0.42, type: 'triangle' },
      { r: 1.54, g: 0.075, dur: 0.34, type: 'square' },
      { r: 2.38, g: 0.06, dur: 0.26, type: 'sine' },
      { r: 3.62, g: 0.045, dur: 0.19, type: 'triangle' },
    ];

    const metalHp = ctx.createBiquadFilter();
    metalHp.type = 'highpass';
    metalHp.frequency.setValueAtTime(320, now);
    metalHp.connect(ctx.destination);

    ratios.forEach((p) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(baseMetal * p.r, now);
      osc.frequency.exponentialRampToValueAtTime(baseMetal * p.r * 0.982, now + p.dur);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(p.g, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);

      osc.connect(gain);
      gain.connect(metalHp);
      osc.start(now);
      osc.stop(now + p.dur + 0.03);
    });

    // 3. Heavy mechanical thud (seating weight)
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(132 * Math.min(1.15, pitchShift), now);
    thud.frequency.exponentialRampToValueAtTime(44, now + 0.14);

    thudGain.gain.setValueAtTime(0.0001, now);
    thudGain.gain.exponentialRampToValueAtTime(0.22, now + 0.008);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    thud.connect(thudGain);
    thudGain.connect(ctx.destination);
    thud.start(now);
    thud.stop(now + 0.2);
  }

  /**
   * Uplifting cinematic sub-bass & swelling warm pad playing throughout the assembly sequence.
   * Builds from hushed cosmic winter warmth into a triumphant D-major harmonic lift right
   * before the 12:00 Exchange Gong strike.
   */
  startAssemblyBed(durationSec = 14) {
    this.stopAssemblyBed();
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = Math.max(6, durationSec);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.19, now + 2.2);
    masterGain.gain.linearRampToValueAtTime(0.26, now + dur * 0.78);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 1.4);
    masterGain.connect(ctx.destination);

    const nodesToStop = [];

    // --- A. UPLIFTING SUB-BASS + WARM FILTERED SAW BASS ---
    const bassFilter = ctx.createBiquadFilter();
    bassFilter.type = 'lowpass';
    bassFilter.frequency.setValueAtTime(125, now);
    bassFilter.frequency.exponentialRampToValueAtTime(520, now + dur * 0.85);
    bassFilter.Q.setValueAtTime(1.8, now);
    bassFilter.connect(masterGain);

    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subGain.gain.setValueAtTime(0.55, now);

    const sawBass = ctx.createOscillator();
    const sawBassGain = ctx.createGain();
    sawBass.type = 'sawtooth';
    sawBassGain.gain.setValueAtTime(0.22, now);

    // Ascending uplifting bass progression: D2 -> F2 -> G2 -> A2 -> D3
    const bassProg = [
      { t: 0.0, f: 73.42 },   // D2
      { t: 0.26, f: 87.31 },  // F2
      { t: 0.50, f: 98.00 },  // G2
      { t: 0.70, f: 110.00 }, // A2
      { t: 0.86, f: 146.83 }, // D3 (triumphant octave lift)
    ];

    bassProg.forEach((step, idx) => {
      const at = now + dur * step.t;
      if (idx === 0) {
        subOsc.frequency.setValueAtTime(step.f, at);
        sawBass.frequency.setValueAtTime(step.f, at);
      } else {
        subOsc.frequency.exponentialRampToValueAtTime(step.f, at);
        sawBass.frequency.exponentialRampToValueAtTime(step.f, at);
      }
    });

    subOsc.connect(subGain);
    subGain.connect(bassFilter);
    sawBass.connect(sawBassGain);
    sawBassGain.connect(bassFilter);

    subOsc.start(now);
    sawBass.start(now);
    subOsc.stop(now + dur + 1.5);
    sawBass.stop(now + dur + 1.5);
    nodesToStop.push(subOsc, sawBass);

    // --- B. SWELLING UPLIFTING SHIMMER PAD (DETUNED WARM CHORD VOICES) ---
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(340, now);
    padFilter.frequency.exponentialRampToValueAtTime(2450, now + dur * 0.86);
    padFilter.frequency.exponentialRampToValueAtTime(820, now + dur + 1.2);
    padFilter.Q.setValueAtTime(0.9, now);
    padFilter.connect(masterGain);

    // Voices lift smoothly from airy open Dsus2 into radiant Dmaj9 as the Seal locks
    const padVoices = [
      { start: 146.83, lift: 146.83, detune: -6, type: 'sawtooth', gain: 0.11 }, // D3
      { start: 220.00, lift: 220.00, detune: +5, type: 'triangle', gain: 0.14 }, // A3
      { start: 293.66, lift: 293.66, detune: -4, type: 'sawtooth', gain: 0.09 }, // D4
      { start: 329.63, lift: 369.99, detune: +7, type: 'triangle', gain: 0.12 }, // E4 -> F#4 (major lift!)
      { start: 440.00, lift: 587.33, detune: -5, type: 'sine', gain: 0.09 },     // A4 -> D5 (soaring crest)
      { start: 587.33, lift: 659.25, detune: +4, type: 'sine', gain: 0.06 },     // D5 -> E5 (magical 9th shimmer)
    ];

    padVoices.forEach((v) => {
      const osc = ctx.createOscillator();
      const vGain = ctx.createGain();
      osc.type = v.type;
      osc.detune.setValueAtTime(v.detune, now);
      osc.frequency.setValueAtTime(v.start, now);
      if (v.lift !== v.start) {
        osc.frequency.setValueAtTime(v.start, now + dur * 0.56);
        osc.frequency.exponentialRampToValueAtTime(v.lift, now + dur * 0.84);
      }

      vGain.gain.setValueAtTime(v.gain, now);
      osc.connect(vGain);
      vGain.connect(padFilter);
      osc.start(now);
      osc.stop(now + dur + 1.5);
      nodesToStop.push(osc);
    });

    this.activeBed = { masterGain, nodesToStop };
  }

  stopAssemblyBed() {
    if (!this.activeBed || !this.ctx) {
      this.activeBed = null;
      return;
    }
    const { masterGain, nodesToStop } = this.activeBed;
    const now = this.ctx.currentTime;
    try {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
      nodesToStop.forEach((n) => {
        try {
          n.stop(now + 0.35);
        } catch {
          // Already stopped
        }
      });
    } catch {
      // Ignore audio teardown edge cases
    }
    this.activeBed = null;
  }

  /**
   * Heavy bronze vault-key lock when the Great Seal turns 90° into the pedestal.
   */
  playSealLock() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    // Layer a weighty metallic clang + deep resonant vault bolt
    this.playAssemblyClang(8);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(145, now + 0.04);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.28);
    gain.gain.setValueAtTime(0.0001, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.2, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + 0.04);
    osc.stop(now + 0.38);
  }

  /**
   * Deep resonant copper Exchange Gong strike (layered inharmonic metallic partials).
   */
  playGong() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const partials = [
      { freq: 196.0, gain: 0.24, dur: 3.8, type: 'sine' },
      { freq: 293.66, gain: 0.15, dur: 3.1, type: 'triangle' },
      { freq: 418.0, gain: 0.1, dur: 2.5, type: 'sine' },
      { freq: 587.33, gain: 0.075, dur: 2.0, type: 'sine' },
      { freq: 830.6, gain: 0.045, dur: 1.5, type: 'sine' },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(p.freq, now);
      osc.frequency.exponentialRampToValueAtTime(p.freq * 0.992, now + p.dur);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(p.gain, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + p.dur + 0.06);
    });
  }
}

export const soundFx = new SoundFX();
