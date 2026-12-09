/**
 * Interactive 3D Levitating Artifact Cloud (360° finger-rotatable Fibonacci sphere).
 *
 * - Distributes all 11 quest artifacts generously on a 3D sphere so they levitate
 *   freely without crowding or overlapping.
 * - Supports smooth horizontal + vertical touch/pointer dragging with inertial momentum
 *   and gentle idle drift.
 * - Always faces artifacts toward the viewer (billboarded) with live Z-depth sorting,
 *   perspective scale, and soft golden levitation bobbing.
 * - Cleanly separates drag gestures from taps: tapping any collected artifact opens
 *   its full info & 3D inspection card.
 */

import { QUEST_STAGES, getStageLocalized } from '../data/questData.js';
import { getLayoutByStep } from '../data/mechanismLayout.js';
import { renderArtifactMarkup } from './artifactsSvg.js';

/**
 * Computes evenly spaced points on a unit 3D sphere using the Fibonacci lattice.
 */
function buildFibonacciSphere(count) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    // Keep y within [-0.82, 0.82] so poles don't bunch at very top/bottom edges
    const y = 0.82 - (i / Math.max(1, count - 1)) * 1.64;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
      phase: i * 0.95,
    });
  }
  return points;
}

export class ArtifactCloudScene {
  constructor(containerEl, options = {}) {
    this.container = containerEl;
    this.onSelectArtifact = options.onSelectArtifact || (() => {});
    this.lang = options.lang || 'ru';
    this.unlockedStep = options.unlockedStep ?? 0;

    this.points = buildFibonacciSphere(QUEST_STAGES.length);
    this.nodes = [];
    this.rotX = 0.16;
    this.rotY = 0.35;
    this.velX = 0;
    this.velY = 0;
    this.targetRotX = null;
    this.targetRotY = null;

    this.dragging = false;
    this.dragMoved = 0;
    this.lastX = 0;
    this.lastY = 0;
    this.rafId = null;
    this.destroyed = false;

    this._mount();
    this._bindInteraction();
    this._startLoop();
  }

  _mount() {
    this.container.innerHTML = '';

    const stage = document.createElement('div');
    stage.className = 'cloud-stage';

    // Subtle cosmic brass astrolabe rings behind the levitating cloud
    const rings = document.createElement('div');
    rings.className = 'cloud-astrolabe-bg';
    rings.setAttribute('aria-hidden', 'true');
    rings.innerHTML = `
      <div class="cloud-nebula"></div>
      <div class="cloud-orbit-ring ring-outer"></div>
      <div class="cloud-orbit-ring ring-inner"></div>
    `;
    stage.appendChild(rings);

    const field = document.createElement('div');
    field.className = 'cloud-field';

    this.nodes = QUEST_STAGES.map((stageData, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cloud-node';
      btn.dataset.step = String(stageData.step);

      const layout = getLayoutByStep(stageData.step);
      const artHtml = renderArtifactMarkup(stageData.artifactId, layout?.pngPath, 'inspector');

      btn.innerHTML = `
        <span class="cloud-node-glow" aria-hidden="true"></span>
        <span class="cloud-node-art">${artHtml}</span>
        <span class="cloud-node-orb" aria-hidden="true">
          <span class="cloud-orb-q">?</span>
        </span>
        <span class="cloud-node-badge">#${stageData.step}</span>
      `;

      field.appendChild(btn);
      return {
        step: stageData.step,
        stageData,
        el: btn,
        base: this.points[idx],
      };
    });

    stage.appendChild(field);
    this.container.appendChild(stage);
    this.stageEl = stage;
    this.fieldEl = field;

    this.update(this.unlockedStep, this.lang);
  }

  update(unlockedStep, lang = this.lang, focusNewStep = null) {
    this.unlockedStep = unlockedStep;
    this.lang = lang;

    this.nodes.forEach((node) => {
      const unlocked = node.step <= unlockedStep;
      const loc = getStageLocalized(node.stageData, lang);
      node.el.classList.toggle('is-unlocked', unlocked);
      node.el.classList.toggle('is-locked', !unlocked);
      node.el.classList.toggle('is-newest', focusNewStep === node.step);
      node.el.disabled = !unlocked;
      node.el.setAttribute(
        'aria-label',
        unlocked ? `#${node.step} ${loc.artifactName}` : `#${node.step}`
      );
      node.el.title = unlocked ? `${node.step}. ${loc.artifactName}` : `#${node.step}`;
    });

    if (focusNewStep) {
      this.focusStep(focusNewStep);
    }
  }

  /**
   * Smoothly rotates the 3D cloud so the specified artifact glides to the front center.
   */
  focusStep(step) {
    const node = this.nodes.find((n) => n.step === step);
    if (!node) return;
    const { x, y, z } = node.base;
    // Rotate around Y to face +Z, then tilt X slightly to center vertically
    this.targetRotY = -Math.atan2(x, z);
    const horiz = Math.hypot(x, z);
    this.targetRotX = Math.atan2(y, horiz) * 0.65;
    this.velX = 0;
    this.velY = 0;
  }

  _bindInteraction() {
    const onPointerDown = (e) => {
      this.dragging = true;
      this.dragMoved = 0;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.velX = 0;
      this.velY = 0;
      this.targetRotX = null;
      this.targetRotY = null;
      this.stageEl.classList.add('is-dragging');
      this.stageEl.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.dragMoved += Math.hypot(dx, dy);

      const sensitivity = 0.0085;
      this.rotY += dx * sensitivity;
      this.rotX = Math.max(-1.15, Math.min(1.15, this.rotX - dy * sensitivity));
      this.velY = dx * sensitivity * 0.72;
      this.velX = -dy * sensitivity * 0.72;
    };

    const onPointerUp = (e) => {
      if (!this.dragging) return;
      this.dragging = false;
      this.stageEl.classList.remove('is-dragging');

      // Treat clean short pointer release (< 10px travel) as a tap on the underlying node
      if (this.dragMoved < 10) {
        const hitEl = document.elementFromPoint(e.clientX, e.clientY);
        const nodeBtn = hitEl?.closest?.('.cloud-node.is-unlocked');
        if (nodeBtn) {
          const step = Number(nodeBtn.dataset.step);
          if (step && step <= this.unlockedStep) {
            this.onSelectArtifact(step);
          }
        }
      }
    };

    // Keyboard accessibility (Enter/Space on focused unlocked node)
    const onKeyClick = (e) => {
      if (e.detail !== 0) return; // Pointer clicks handled via onPointerUp above
      const nodeBtn = e.target.closest?.('.cloud-node.is-unlocked');
      if (!nodeBtn) return;
      const step = Number(nodeBtn.dataset.step);
      if (step && step <= this.unlockedStep) {
        this.onSelectArtifact(step);
      }
    };

    this.stageEl.addEventListener('pointerdown', onPointerDown);
    this.stageEl.addEventListener('pointermove', onPointerMove);
    this.stageEl.addEventListener('pointerup', onPointerUp);
    this.stageEl.addEventListener('pointercancel', onPointerUp);
    this.stageEl.addEventListener('click', onKeyClick);

    this._unbind = () => {
      this.stageEl.removeEventListener('pointerdown', onPointerDown);
      this.stageEl.removeEventListener('pointermove', onPointerMove);
      this.stageEl.removeEventListener('pointerup', onPointerUp);
      this.stageEl.removeEventListener('pointercancel', onPointerUp);
      this.stageEl.removeEventListener('click', onKeyClick);
    };
  }

  _startLoop() {
    const tick = (nowMs) => {
      if (this.destroyed) return;
      this.rafId = requestAnimationFrame(tick);

      // Skip projection work if hidden inside a closed screen/modal
      if (this.stageEl.offsetParent === null) return;

      const tSec = nowMs * 0.001;

      if (!this.dragging) {
        if (this.targetRotY !== null && this.targetRotX !== null) {
          // Shortest angular interpolation toward focused artifact (serene 3x slower glide)
          const diffY = Math.atan2(
            Math.sin(this.targetRotY - this.rotY),
            Math.cos(this.targetRotY - this.rotY)
          );
          const diffX = this.targetRotX - this.rotX;
          this.rotY += diffY * 0.032;
          this.rotX += diffX * 0.032;
          if (Math.abs(diffY) < 0.01 && Math.abs(diffX) < 0.01) {
            this.targetRotY = null;
            this.targetRotX = null;
          }
        } else {
          // Gentle inertial damping + 3x slower weightless auto-orbit
          this.rotY += this.velY + 0.00086;
          this.rotX = Math.max(-1.1, Math.min(1.1, this.rotX + this.velX));
          this.velY *= 0.94;
          this.velX *= 0.92;
        }
      }

      const rect = this.stageEl.getBoundingClientRect();
      const size = Math.min(rect.width || 320, rect.height || 320);
      const radius = size * 0.365;

      const cosY = Math.cos(this.rotY);
      const sinY = Math.sin(this.rotY);
      const cosX = Math.cos(this.rotX);
      const sinX = Math.sin(this.rotX);

      for (let i = 0; i < this.nodes.length; i++) {
        const node = this.nodes[i];
        const { x, y, z, phase } = node.base;

        // Rotate around Y axis
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;

        // Rotate around X axis
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX; // range [-1, 1], +1 is closest to viewer

        // Subtle slow weightless vertical levitation drift
        const bobPx = Math.sin(tSec * 0.85 + phase) * 5.5;

        // Perspective projection
        const perspective = 2.65 / (2.65 - z2 * 0.85);
        const px = x1 * radius * perspective;
        const py = y2 * radius * perspective + bobPx;

        const depthNorm = (z2 + 1) * 0.5; // 0 (back) -> 1 (front)
        const isUnlocked = node.step <= this.unlockedStep;
        const scale = (isUnlocked ? 0.64 : 0.48) + depthNorm * (isUnlocked ? 0.56 : 0.34);
        const opacity = isUnlocked
          ? 0.42 + depthNorm * 0.58
          : 0.16 + depthNorm * 0.28;
        const zIndex = Math.round(100 + z2 * 80);

        node.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        node.el.style.opacity = opacity.toFixed(3);
        node.el.style.zIndex = String(zIndex);
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }

  destroy() {
    this.destroyed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this._unbind) this._unbind();
  }
}
