/**
 * Interactive CSS-3D Mechanism Scene & Single-Artifact 3D Inspector.
 * Maps the 1000x1000 coordinate blueprint and Z-layers (-1..+3) from docs/ASSETS_AND_3D.md
 * to responsive percentage positioning and hardware-accelerated CSS 3D parallax.
 *
 * Supports dynamic scattered-to-assembled 3D assembly:
 * - Stages 1..3 (before Stone Frame #4): collected pieces float gently scattered around blueprint.
 * - Stage 4: Stone Frame anchors and collected pieces (#1..#3) magnetically fly together onto it.
 * - Stages 5..10: each newly unlocked artifact swoops in from its 3D scattered offset into its socket.
 * - Stage 11 Finale & Replay: all 11 parts start exploded/scattered in 3D space and assemble in
 *   engineering order into one unified clockwork, followed by Seal 90° lock, ignition, 12:00 & Gong!
 */

import { MASTER_CANVAS, MECHANISM_LAYOUT, Z_DEPTH_PX, getLayoutByStep } from '../data/mechanismLayout.js';
import { renderArtifactMarkup } from './artifactsSvg.js';
import { soundFx } from './soundFx.js';

/**
 * Attaches gentle touch/pointer 3D tilt parallax to a stage element.
 */
function attachTiltInteraction(viewportEl, worldEl, maxDeg = 14) {
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let currentRotY = 0;
  let currentRotX = 0;

  const applyRotation = (rx, ry, smooth = false) => {
    worldEl.style.transition = smooth ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    worldEl.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const onDown = (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    viewportEl.setPointerCapture?.(e.pointerId);
  };

  const onMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const ry = Math.max(-maxDeg, Math.min(maxDeg, currentRotY + dx * 0.14));
    const rx = Math.max(-maxDeg, Math.min(maxDeg, currentRotX - dy * 0.12));
    applyRotation(rx, ry, false);
  };

  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    currentRotX = 0;
    currentRotY = 0;
    applyRotation(0, 0, true);
  };

  viewportEl.addEventListener('pointerdown', onDown);
  viewportEl.addEventListener('pointermove', onMove);
  viewportEl.addEventListener('pointerup', onUp);
  viewportEl.addEventListener('pointercancel', onUp);

  return () => {
    viewportEl.removeEventListener('pointerdown', onDown);
    viewportEl.removeEventListener('pointermove', onMove);
    viewportEl.removeEventListener('pointerup', onUp);
    viewportEl.removeEventListener('pointercancel', onUp);
  };
}

/**
 * Renders the full 11-artifact 3D assembled clockwork scene into a container.
 */
export class MechanismScene {
  constructor(containerEl, options = {}) {
    this.container = containerEl;
    this.interactive = options.interactive !== false;
    this.compact = Boolean(options.compact);
    this.cleanupTilt = null;
    this.finaleTimers = [];
    this.worldEl = null;
    this.stageEl = null;
    this.layerMap = new Map();
    this.layoutMap = new Map();
    this._mount();
  }

  _mount() {
    this.container.innerHTML = '';
    const viewport = document.createElement('div');
    viewport.className = `mechanism-viewport${this.compact ? ' is-compact' : ''}`;

    const world = document.createElement('div');
    world.className = 'mechanism-world';

    // Ambient warm golden glow behind the clockwork
    const aura = document.createElement('div');
    aura.className = 'mechanism-backdrop-glow';
    world.appendChild(aura);

    // Sound-wave emitter anchored at Exchange Gong (500, 170)
    const gongWaves = document.createElement('div');
    gongWaves.className = 'gong-sound-waves';
    gongWaves.style.left = '50%';
    gongWaves.style.top = '17%';
    gongWaves.innerHTML = '<span class="gong-wave-ring r1"></span><span class="gong-wave-ring r2"></span><span class="gong-wave-ring r3"></span>';
    world.appendChild(gongWaves);

    // Render all 11 layers in exact Z/order from MECHANISM_LAYOUT
    const sorted = [...MECHANISM_LAYOUT].sort((a, b) => a.renderOrder - b.renderOrder);
    sorted.forEach((item) => {
      const layer = document.createElement('div');
      layer.className = `mech-layer ${item.roleClass}`;
      layer.dataset.step = String(item.step);
      layer.dataset.artifact = item.id;

      const leftPct = ((item.cx - item.width / 2) / MASTER_CANVAS.width) * 100;
      const topPct = ((item.cy - item.height / 2) / MASTER_CANVAS.height) * 100;
      const widthPct = (item.width / MASTER_CANVAS.width) * 100;
      const heightPct = (item.height / MASTER_CANVAS.height) * 100;
      const zPx = Z_DEPTH_PX[String(item.z)] ?? 0;
      const sc = item.scatter || { sx: item.cx, sy: item.cy, z: 40, rot: 0, scale: 0.7 };
      const scatterDxPct = (((sc.sx ?? item.cx) - item.cx) / item.width) * 100;
      const scatterDyPct = (((sc.sy ?? item.cy) - item.cy) / item.height) * 100;

      layer.style.left = `${leftPct}%`;
      layer.style.top = `${topPct}%`;
      layer.style.width = `${widthPct}%`;
      layer.style.height = `${heightPct}%`;
      layer.style.setProperty('--z-depth', `${zPx}px`);
      layer.style.setProperty('--scatter-x', `${scatterDxPct.toFixed(2)}%`);
      layer.style.setProperty('--scatter-y', `${scatterDyPct.toFixed(2)}%`);
      layer.style.setProperty('--scatter-z', `${sc.z}px`);
      layer.style.setProperty('--scatter-rot', `${sc.rot}deg`);
      layer.style.setProperty('--scatter-scale', String(sc.scale ?? 0.65));
      layer.style.zIndex = String(10 + item.renderOrder);

      const inner = document.createElement('div');
      inner.className = 'mech-layer-inner';
      inner.style.transformOrigin = `${item.pivot.x}% ${item.pivot.y}%`;
      inner.innerHTML = renderArtifactMarkup(item.id, item.pngPath, 'scene');

      layer.appendChild(inner);
      world.appendChild(layer);
      this.layerMap.set(item.step, layer);
      this.layoutMap.set(item.step, item);
    });

    viewport.appendChild(world);
    this.container.appendChild(viewport);
    this.stageEl = viewport;
    this.worldEl = world;

    if (this.interactive) {
      this.cleanupTilt = attachTiltInteraction(viewport, world, 15);
    }
  }

  /**
   * Updates which of the 11 artifacts are collected vs blueprint silhouettes,
   * and animates newly discovered pieces gliding in from scattered 3D positions!
   * @param {number} unlockedStep - highest completed stage (0..11)
   * @param {number|null} highlightStep - optionally animate a newly installed part flying in
   */
  updateProgress(unlockedStep, highlightStep = null) {
    this.stopFinaleTimers();
    this.stageEl.classList.toggle('is-complete', unlockedStep >= 11);
    const hasStoneFrame = unlockedStep >= 4;

    this.layerMap.forEach((layerEl, step) => {
      const isCollected = step <= unlockedStep;
      layerEl.classList.toggle('is-collected', isCollected);
      layerEl.classList.toggle('is-blueprint', !isCollected);
      layerEl.classList.remove('is-just-installed', 'is-snapped', 'no-transition');

      // Before Stage 4 (Stone Frame), collected artifacts float scattered around the blueprint
      if (isCollected && !hasStoneFrame) {
        layerEl.classList.add('is-scattered', 'is-floating-loose');
      } else {
        layerEl.classList.remove('is-scattered', 'is-floating-loose');
      }
    });

    // If Stage 4 (Stone Frame) was just unlocked, magnetically assemble #4 + floating #1..#3!
    if (highlightStep === 4) {
      const group = [4, 3, 2, 1];
      group.forEach((s) => {
        const el = this.layerMap.get(s);
        if (el) {
          el.classList.add('no-transition', 'is-scattered');
          el.classList.remove('is-floating-loose');
        }
      });
      void this.stageEl.offsetWidth;
      group.forEach((s, idx) => {
        const el = this.layerMap.get(s);
        if (!el) return;
        el.classList.remove('no-transition');
        this.finaleTimers.push(
          setTimeout(() => {
            el.classList.remove('is-scattered');
            el.classList.add('is-snapped');
          }, 120 + idx * 210)
        );
      });
      return;
    }

    // For Stages 5..10 (or Stage 1..3), fly the freshly unlocked piece in smoothly
    if (highlightStep && highlightStep <= unlockedStep) {
      const targetEl = this.layerMap.get(highlightStep);
      if (targetEl && hasStoneFrame) {
        targetEl.classList.add('no-transition', 'is-scattered');
        void targetEl.offsetWidth;
        targetEl.classList.remove('no-transition');
        this.finaleTimers.push(
          setTimeout(() => {
            targetEl.classList.remove('is-scattered');
            targetEl.classList.add('is-snapped');
          }, 80)
        );
      } else if (targetEl) {
        void targetEl.offsetWidth;
        targetEl.classList.add('is-just-installed');
      }
    }
  }

  /**
   * Stage 11 Grand Finale Choreography:
   * 1. All 11 artifacts start exploded/scattered in 3D space (clearly separate pieces).
   * 2. Parts #4 -> #3 -> #6 -> #8 -> #9 -> #10 -> #5 -> #2 -> #1 -> #7 cascade smoothly
   *    into their exact mechanical sockets with subtle golden snaps & watchmaker clicks.
   * 3. Great Seal (#11) swoops into the pedestal and turns 90° like a key.
   * 4. Golden energy wave climbs the carved stone arch and copper conduits.
   * 5. Star Reactor flares; background gears, Spring, Pendulum, Weight & Fishes come alive.
   * 6. Golden Hands sweep 11:55 -> 12:00.
   * 7. Exchange Gong strikes with expanding golden acoustic shockwaves + copper chime.
   */
  playFinaleSequence({ withSound = true } = {}) {
    this.stopFinaleTimers();

    const cls = this.stageEl.classList;
    cls.remove(
      'finale-seal-lock',
      'finale-wave',
      'finale-running',
      'finale-midnight',
      'finale-gong-hit'
    );
    cls.add('is-complete', 'is-assembling-finale');

    // Step 0: Instantly place all 11 collected artifacts in their exploded/scattered 3D positions
    this.layerMap.forEach((layerEl) => {
      layerEl.classList.add('is-collected', 'no-transition', 'is-scattered');
      layerEl.classList.remove('is-blueprint', 'is-floating-loose', 'is-snapped', 'is-just-installed');
    });

    // Force browser layout so scattered start frame paints before animating inward
    void this.stageEl.offsetWidth;

    // Re-enable smooth springy 3D assembly transitions
    this.layerMap.forEach((layerEl) => {
      layerEl.classList.remove('no-transition');
    });

    // Order the first 10 parts by mechanical assembly sequence (Stone Frame first, Gong & Lantern crowning last)
    const assemblySteps = [...MECHANISM_LAYOUT]
      .filter((item) => item.step !== 11)
      .sort((a, b) => (a.assemblyOrder ?? a.renderOrder) - (b.assemblyOrder ?? b.renderOrder));

    const holdScatteredMs = 1500;
    const staggerMs = 645; // 3x slower cinematic assembly cascade

    // Start uplifting sub-bass & warm swelling pad across the whole assembly crescendo
    const sealStartMs = holdScatteredMs + assemblySteps.length * staggerMs + 1150;
    const gongTimeMs = sealStartMs + 5100;
    if (withSound) {
      soundFx.startAssemblyBed((gongTimeMs + 900) / 1000);
    }

    assemblySteps.forEach((item, idx) => {
      const startAt = holdScatteredMs + idx * staggerMs;
      this.finaleTimers.push(
        setTimeout(() => {
          const el = this.layerMap.get(item.step);
          if (!el) return;
          el.classList.remove('is-scattered');
          // Trigger metallic clang + golden snap flash as the part seats into its socket
          this.finaleTimers.push(
            setTimeout(() => {
              el.classList.add('is-snapped');
              if (withSound) soundFx.playAssemblyClang(idx);
            }, 1350)
          );
        }, startAt)
      );
    });

    // Step 3: Great Seal (#11) swoops into the pedestal and turns 90° like a key
    this.finaleTimers.push(
      setTimeout(() => {
        const sealEl = this.layerMap.get(11);
        if (sealEl) {
          sealEl.classList.remove('is-scattered');
          sealEl.classList.add('is-snapped');
        }
        cls.add('finale-seal-lock');
        if (withSound) soundFx.playSealLock();
      }, sealStartMs)
    );

    // Step 4: Golden light wave climbs up the stone arch & copper pipes
    this.finaleTimers.push(
      setTimeout(() => {
        cls.add('finale-wave');
      }, sealStartMs + 1450)
    );

    // Step 5: Star Reactor flares & mechanical heart springs to life
    this.finaleTimers.push(
      setTimeout(() => {
        cls.remove('is-assembling-finale');
        cls.add('finale-running');
      }, sealStartMs + 2350)
    );

    // Step 6: Golden Hands sweep from 11:55 to 12:00
    this.finaleTimers.push(
      setTimeout(() => {
        cls.add('finale-midnight');
      }, sealStartMs + 2950)
    );

    // Step 7: Exchange Gong strike & golden acoustic rings
    this.finaleTimers.push(
      setTimeout(() => {
        this.triggerGongStrike({ withSound });
      }, gongTimeMs)
    );
  }

  /**
   * Immediately sets the mechanism into the fully assembled & running post-finale state.
   */
  setRunningState() {
    this.stopFinaleTimers();
    this.stageEl.classList.remove('is-assembling-finale');
    this.layerMap.forEach((layerEl) => {
      layerEl.classList.add('is-collected');
      layerEl.classList.remove('is-blueprint', 'is-scattered', 'is-floating-loose', 'no-transition');
    });
    this.stageEl.classList.add('is-complete', 'finale-running', 'finale-midnight');
  }

  /**
   * Triggers a single Exchange Gong hammer strike + golden acoustic waves.
   */
  triggerGongStrike({ withSound = true } = {}) {
    const cls = this.stageEl.classList;
    cls.remove('finale-gong-hit');
    void this.stageEl.offsetWidth;
    cls.add('finale-gong-hit');
    if (withSound) soundFx.playGong();
  }

  stopFinaleTimers() {
    this.finaleTimers.forEach((id) => clearTimeout(id));
    this.finaleTimers = [];
    soundFx.stopAssemblyBed();
  }

  destroy() {
    this.stopFinaleTimers();
    if (this.cleanupTilt) this.cleanupTilt();
  }
}

/**
 * Renders a single artifact inside an interactive 3D showcase box (for Inventory / Unlock modal).
 */
export function renderArtifactInspector(containerEl, step) {
  const layout = getLayoutByStep(step);
  if (!layout) return () => {};

  containerEl.innerHTML = '';
  const stage = document.createElement('div');
  stage.className = `inspector-viewport inspect-${layout.id}`;

  const card = document.createElement('div');
  card.className = 'inspector-world';

  const aura = document.createElement('div');
  aura.className = 'inspector-aura';

  const artBox = document.createElement('div');
  artBox.className = `inspector-artifact ${layout.roleClass}`;
  artBox.innerHTML = renderArtifactMarkup(layout.id, layout.pngPath, 'inspector');

  card.appendChild(aura);
  card.appendChild(artBox);
  stage.appendChild(card);
  containerEl.appendChild(stage);

  return attachTiltInteraction(stage, card, 22);
}
