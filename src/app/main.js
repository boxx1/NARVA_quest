/**
 * Main controller for "Kuldse Kure Saladus / Тайна Золотого Журавля" MVP.
 * Connects localized data, localStorage persistence, QR code routing,
 * 3D SVG mechanism scenes, inventory cards, finale choreography, and ?dev=1 panel.
 */

import { SUPPORTED_LANGS, t } from '../data/i18n.js';
import {
  QUEST_STAGES,
  TOTAL_STAGES,
  getStageByStep,
  getStageLocalized,
} from '../data/questData.js';
import { getLayoutByStep } from '../data/mechanismLayout.js';
import { renderArtifactMarkup } from '../visuals/artifactsSvg.js';
import { MechanismScene, renderArtifactInspector } from '../visuals/mechanismScene.js';
import { ArtifactCloudScene } from '../visuals/artifactCloud.js';
import { soundFx } from '../visuals/soundFx.js';
import { loadState, saveState, resetQuestProgress } from './storage.js';
import { readUrlParams, clearCodeFromUrl, evaluateScan } from './router.js';
import {
  InAppQrScanner,
  parseScannedQrPayload,
  decodeQrFromImageFile,
} from './qrScanner.js';

class QuestApp {
  constructor() {
    this.state = loadState();
    this.urlInfo = readUrlParams();
    this.isDev = this.urlInfo.isDev;
    this.devExpanded = true;

    this.activeScreen = 'start'; // 'start' | 'quest' | 'finale'
    this.questCloud = null;
    this.finaleScene = null;
    this.modalCloud = null;
    this.activeScanner = null;
    this.cleanupInspector = null;
    this.lastInspectedStep = null;

    soundFx.setEnabled(this.state.soundEnabled);

    this._cacheDom();
    this._mountScenes();
    this._bindEvents();
    this._applyInitialRoute();
  }

  _cacheDom() {
    this.el = {
      headerLangBtns: document.querySelectorAll('[data-lang-switch]'),
      soundToggle: document.getElementById('soundToggleBtn'),
      // Screens
      screenStart: document.getElementById('screenStart'),
      screenQuest: document.getElementById('screenQuest'),
      screenFinale: document.getElementById('screenFinale'),
      // Start screen
      startHeroPreview: document.getElementById('startHeroPreview'),
      startLangPicker: document.getElementById('startLangPicker'),
      startBtn: document.getElementById('startQuestBtn'),
      // Quest screen
      progressCounter: document.getElementById('progressCounter'),
      progressGears: document.getElementById('progressGears'),
      questMechanismHost: document.getElementById('questMechanismHost'),
      riddleBadge: document.getElementById('riddleBadge'),
      riddleStageTitle: document.getElementById('riddleStageTitle'),
      riddleText: document.getElementById('riddleText'),
      openScannerBtn: document.getElementById('openScannerBtn'),
      riddleScanTip: document.querySelector('#screenQuest .scan-tip'),
      openInventoryBtn: document.getElementById('openInventoryBtn'),
      openFinaleFromQuestBtn: document.getElementById('openFinaleFromQuestBtn'),
      openResetBtn: document.getElementById('openResetBtn'),
      // Finale screen
      finaleMechanismHost: document.getElementById('finaleMechanismHost'),
      finaleReplayBtn: document.getElementById('finaleReplayBtn'),
      finaleRingGongBtn: document.getElementById('finaleRingGongBtn'),
      finaleSealsList: document.getElementById('finaleSealsList'),
      finaleInventoryBtn: document.getElementById('finaleInventoryBtn'),
      finaleRestartBtn: document.getElementById('finaleRestartBtn'),
      // Modals
      modalBackdrop: document.getElementById('modalBackdrop'),
      modalDialog: document.getElementById('modalDialog'),
      modalContent: document.getElementById('modalContent'),
      // Dev panel
      devPanel: document.getElementById('devPanel'),
      devToggleFab: document.getElementById('devToggleFab'),
      devButtonsGrid: document.getElementById('devButtonsGrid'),
      devResetBtn: document.getElementById('devResetBtn'),
      devEarlyBtn: document.getElementById('devEarlyBtn'),
      devCollapseBtn: document.getElementById('devCollapseBtn'),
    };
  }

  _mountScenes() {
    this.questCloud = new ArtifactCloudScene(this.el.questMechanismHost, {
      lang: this.state.lang,
      unlockedStep: this.state.currentStep,
      onSelectArtifact: (step) => this.openArtifactDetailModal(step),
    });
    this.finaleScene = new MechanismScene(this.el.finaleMechanismHost, {
      interactive: true,
      compact: false,
    });

    // Subtle glowing Crane Pendulum + Star emblem on Start hero
    if (this.el.startHeroPreview) {
      this.el.startHeroPreview.innerHTML = `
        <div class="hero-emblem-stack">
          <div class="hero-emblem-star">${renderArtifactMarkup('star')}</div>
          <div class="hero-emblem-seal">${renderArtifactMarkup('seal')}</div>
        </div>
      `;
    }
  }

  _bindEvents() {
    // Header & start screen language switchers
    this.el.headerLangBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.langSwitch;
        this.setLanguage(nextLang);
      });
    });

    this.el.startLangPicker?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-start-lang]');
      if (!btn) return;
      this.setLanguage(btn.dataset.startLang);
    });

    // Sound toggle
    this.el.soundToggle?.addEventListener('click', () => {
      this.state.soundEnabled = !this.state.soundEnabled;
      soundFx.setEnabled(this.state.soundEnabled);
      saveState(this.state);
      this._renderSoundButton();
    });

    // Start / Continue button
    this.el.startBtn?.addEventListener('click', () => {
      this.state.started = true;
      saveState(this.state);
      if (this.state.currentStep >= TOTAL_STAGES) {
        this.showScreen('finale', { playFinale: !this.state.finalePlayed });
      } else {
        this.showScreen('quest');
      }
    });

    // Scanner, Inventory & Reset triggers
    this.el.openScannerBtn?.addEventListener('click', () => this.openScannerModal());
    this.el.openInventoryBtn?.addEventListener('click', () => this.openInventoryModal());
    this.el.finaleInventoryBtn?.addEventListener('click', () => this.openInventoryModal());
    this.el.openFinaleFromQuestBtn?.addEventListener('click', () =>
      this.showScreen('finale', { playFinale: true })
    );
    this.el.openResetBtn?.addEventListener('click', () => this.openResetConfirmModal());
    this.el.finaleRestartBtn?.addEventListener('click', () => this.openResetConfirmModal());

    // Finale interactive controls
    this.el.finaleReplayBtn?.addEventListener('click', () => {
      this.finaleScene.playFinaleSequence({ withSound: this.state.soundEnabled });
    });
    this.el.finaleRingGongBtn?.addEventListener('click', () => {
      this.finaleScene.triggerGongStrike({ withSound: this.state.soundEnabled });
    });

    // Modal backdrop click & ESC close
    this.el.modalBackdrop?.addEventListener('click', (e) => {
      if (e.target === this.el.modalBackdrop) {
        this.closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.el.modalBackdrop.hidden) {
        this.closeModal();
      }
    });

    // Progress gear click -> open artifact card if already collected
    this.el.progressGears?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-gear-step]');
      if (!chip) return;
      const step = Number(chip.dataset.gearStep);
      if (step <= this.state.currentStep) {
        this.openArtifactDetailModal(step);
      }
    });

    // Dev panel bindings
    if (this.isDev) {
      this._toggleDevPanel(true);
      this.el.devCollapseBtn?.addEventListener('click', () => this._toggleDevPanel(false));
      this.el.devToggleFab?.addEventListener('click', () => this._toggleDevPanel(true));
      this.el.devResetBtn?.addEventListener('click', () => this._performReset());
      this.el.devEarlyBtn?.addEventListener('click', () => this.handleCodeScan('kurg-seal'));
      this.el.devButtonsGrid?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-dev-code]');
        if (!btn) return;
        this.handleCodeScan(btn.dataset.devCode);
      });
    }
  }

  _applyInitialRoute() {
    this._renderAllText();

    // Determine base screen from saved state
    if (this.state.currentStep >= TOTAL_STAGES) {
      this.showScreen('finale', { playFinale: false });
      this.finaleScene.setRunningState();
    } else if (this.state.started) {
      this.showScreen('quest');
    } else {
      this.showScreen('start');
    }

    // Handle incoming ?code=<SECRET_CODE> QR scan
    if (this.urlInfo.code) {
      const scannedCode = this.urlInfo.code;
      clearCodeFromUrl();
      this.handleCodeScan(scannedCode);
    }

    if (this.isDev) {
      this._renderDevPanel();
    }
  }

  setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    this.state.lang = lang;
    saveState(this.state);
    this._renderAllText();
    if (this.isDev) this._renderDevPanel();

    // If an artifact detail modal is open, re-render it in the new language
    if (!this.el.modalBackdrop.hidden && this.lastInspectedStep) {
      this.openArtifactDetailModal(this.lastInspectedStep);
    }
  }

  showScreen(name, options = {}) {
    this.activeScreen = name;
    this.el.screenStart.hidden = name !== 'start';
    this.el.screenQuest.hidden = name !== 'quest';
    this.el.screenFinale.hidden = name !== 'finale';

    if (name === 'quest') {
      this._renderQuestScreen(options.highlightStep || null);
    } else if (name === 'finale') {
      this._renderFinaleScreen();
      if (options.playFinale) {
        this.state.finalePlayed = true;
        saveState(this.state);
        // Let layout paint before starting choreography
        requestAnimationFrame(() => {
          this.finaleScene.playFinaleSequence({ withSound: this.state.soundEnabled });
        });
      } else {
        this.finaleScene.setRunningState();
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Core QR scan handler enforcing strict 1..11 progression.
   */
  handleCodeScan(code) {
    const result = evaluateScan(code, this.state.currentStep);

    if (result.status === 'unknown') {
      this.openUnknownCodeModal();
      return;
    }

    if (result.status === 'next') {
      const unlockedStage = result.stage;
      this.state.started = true;
      this.state.currentStep = unlockedStage.step;
      saveState(this.state);

      soundFx.playUnlock();

      if (unlockedStage.step === TOTAL_STAGES) {
        // Show final discovery card, then launch full Stage 11 clockwork finale!
        this.showScreen('quest', { highlightStep: unlockedStage.step });
        this.openUnlockModal(unlockedStage, true);
      } else {
        this.showScreen('quest', { highlightStep: unlockedStage.step });
        this.openUnlockModal(unlockedStage, false);
      }

      if (this.isDev) this._renderDevPanel();
      return;
    }

    if (result.status === 'early') {
      // Friendly wink card — never harsh red error!
      soundFx.playEarlyWink();
      if (!this.state.started) {
        this.state.started = true;
        saveState(this.state);
      }
      if (this.activeScreen === 'start') {
        this.showScreen('quest');
      }
      this.openEarlyScanModal(result.stage);
      return;
    }

    if (result.status === 'repeat') {
      if (this.activeScreen === 'start') {
        this.showScreen(this.state.currentStep >= TOTAL_STAGES ? 'finale' : 'quest');
      }
      this.openRepeatScanModal(result.stage);
    }
  }

  _renderAllText() {
    const lang = this.state.lang;
    document.documentElement.lang = lang;
    document.title = `${t(lang, 'appTitle')} · ${t(lang, 'hashtag')}`;

    // Update all declarative [data-i18n] nodes
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      const val = t(lang, key);
      if (typeof val === 'string') {
        node.textContent = val;
      }
    });

    // Active language button highlights
    this.el.headerLangBtns.forEach((btn) => {
      const active = btn.dataset.langSwitch === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    this.el.startLangPicker?.querySelectorAll('[data-start-lang]').forEach((btn) => {
      const active = btn.dataset.startLang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Start vs Continue label
    if (this.el.startBtn) {
      this.el.startBtn.textContent =
        this.state.currentStep > 0 ? t(lang, 'continueButton') : t(lang, 'startButton');
    }

    this._renderSoundButton();
    this._renderQuestScreen();
    this._renderFinaleScreen();
  }

  _renderSoundButton() {
    if (!this.el.soundToggle) return;
    const on = this.state.soundEnabled;
    this.el.soundToggle.classList.toggle('is-muted', !on);
    this.el.soundToggle.setAttribute('aria-label', t(this.state.lang, on ? 'soundOn' : 'soundOff'));
    this.el.soundToggle.innerHTML = on
      ? '<span aria-hidden="true">🔊</span>'
      : '<span aria-hidden="true">🔇</span>';
  }

  _renderQuestScreen(highlightStep = null) {
    const lang = this.state.lang;
    const count = this.state.currentStep;

    if (this.el.progressCounter) {
      this.el.progressCounter.textContent = t(lang, 'progressCounter', { count });
    }

    // 11 gear/segment progress chips
    if (this.el.progressGears) {
      this.el.progressGears.innerHTML = QUEST_STAGES.map((stage) => {
        const done = stage.step <= count;
        const current = stage.step === count + 1;
        const cls = done ? 'is-done' : current ? 'is-next' : 'is-locked';
        const loc = getStageLocalized(stage, lang);
        return `
          <button
            type="button"
            class="gear-chip ${cls}"
            data-gear-step="${stage.step}"
            title="${stage.step}. ${loc.artifactName}"
            aria-label="${stage.step}. ${loc.artifactName}"
            ${done ? '' : 'tabindex="-1"'}
          >
            <span class="gear-chip-num">${stage.step}</span>
          </button>`;
      }).join('');
    }

    // Update interactive 3D levitating cloud of collected artifacts
    this.questCloud?.update(count, lang, highlightStep);

    // Current riddle card (next stage to find)
    const nextStep = Math.min(TOTAL_STAGES, count + 1);
    const nextStage = getStageByStep(nextStep);
    const nextLoc = getStageLocalized(nextStage, lang);

    if (count >= TOTAL_STAGES) {
      this.el.riddleBadge.textContent = t(lang, 'finaleBadge');
      this.el.riddleStageTitle.textContent = t(lang, 'finaleTitle');
      this.el.riddleText.textContent = t(lang, 'finaleGreeting');
      if (this.el.openScannerBtn) this.el.openScannerBtn.hidden = true;
      if (this.el.riddleScanTip) this.el.riddleScanTip.hidden = true;
      this.el.openFinaleFromQuestBtn.hidden = false;
    } else {
      this.el.riddleBadge.textContent = t(lang, 'currentTaskBadge', { step: nextStep });
      this.el.riddleStageTitle.textContent = nextLoc.stageTitle;
      this.el.riddleText.textContent = nextLoc.riddle;
      if (this.el.openScannerBtn) this.el.openScannerBtn.hidden = false;
      if (this.el.riddleScanTip) this.el.riddleScanTip.hidden = false;
      this.el.openFinaleFromQuestBtn.hidden = true;
    }

    if (this.el.openInventoryBtn) {
      this.el.openInventoryBtn.textContent = t(lang, 'inventoryButton', { count });
    }
    if (this.el.openFinaleFromQuestBtn) {
      this.el.openFinaleFromQuestBtn.textContent = t(lang, 'viewFinaleButton');
    }
  }

  _renderFinaleScreen() {
    const lang = this.state.lang;
    const seals = t(lang, 'finaleSeals');
    if (this.el.finaleSealsList && Array.isArray(seals)) {
      this.el.finaleSealsList.innerHTML = seals
        .map(
          (item) => `
          <li class="seal-timeline-item">
            <span class="seal-year-pill">${item.year}</span>
            <p class="seal-year-desc">${item.text}</p>
          </li>`
        )
        .join('');
    }
    if (this.el.finaleInventoryBtn) {
      this.el.finaleInventoryBtn.textContent = t(lang, 'inventoryButton', {
        count: this.state.currentStep,
      });
    }
  }

  /* ===================== MODALS ===================== */

  _openModalHtml(html, { tone = 'gold', inspectStep = null } = {}) {
    this._clearInspector();
    this.lastInspectedStep = inspectStep;
    this.el.modalDialog.dataset.tone = tone;
    this.el.modalContent.innerHTML = html;
    this.el.modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');

    // Wire any close button inside modal
    this.el.modalContent.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => this.closeModal());
    });

    if (inspectStep) {
      const mount = this.el.modalContent.querySelector('#modalInspectorMount');
      if (mount) {
        this.cleanupInspector = renderArtifactInspector(mount, inspectStep);
      }
    }
  }

  _clearInspector() {
    if (this.cleanupInspector) {
      this.cleanupInspector();
      this.cleanupInspector = null;
    }
    if (this.modalCloud) {
      this.modalCloud.destroy();
      this.modalCloud = null;
    }
    if (this.activeScanner) {
      this.activeScanner.stop();
      this.activeScanner = null;
    }
    this.lastInspectedStep = null;
  }

  closeModal() {
    this._clearInspector();
    this.el.modalBackdrop.hidden = true;
    this.el.modalContent.innerHTML = '';
    document.body.classList.remove('modal-open');
  }

  openUnlockModal(stage, isFinalStage) {
    const lang = this.state.lang;
    const loc = getStageLocalized(stage, lang);
    const nextStage = !isFinalStage ? getStageByStep(stage.step + 1) : null;
    const nextLoc = nextStage ? getStageLocalized(nextStage, lang) : null;

    const html = `
      <div class="modal-header-row">
        <span class="pill-badge pill-gold">${t(lang, 'unlockBadge', { step: stage.step })}</span>
        <button type="button" class="icon-close-btn" data-close-modal aria-label="${t(lang, 'inventoryClose')}">✕</button>
      </div>
      <h2 class="modal-title">${loc.artifactName}</h2>
      <p class="modal-subtitle">${loc.stageTitle} · ${t(lang, 'progressCounter', { count: stage.step })}</p>

      <div id="modalInspectorMount" class="modal-inspector-box"></div>
      <p class="inspector-hint">${t(lang, 'artifactModalDragHint')}</p>

      <div class="story-block">
        <h3>${t(lang, 'unlockStoryTitle')}</h3>
        <p>${loc.discoveryStory}</p>
      </div>

      <div class="story-block is-role">
        <h3>${t(lang, 'unlockRoleTitle')}</h3>
        <p>${loc.mechanismRole}</p>
      </div>

      ${
        nextLoc
          ? `<div class="story-block is-next-clue">
               <h3>${t(lang, 'unlockNextTitle')}</h3>
               <p>${nextLoc.riddle}</p>
             </div>`
          : ''
      }

      <button type="button" class="btn btn-primary btn-block" id="unlockActionBtn">
        ${isFinalStage ? t(lang, 'unlockGoFinale') : t(lang, 'unlockContinue')}
      </button>
    `;

    this._openModalHtml(html, { tone: 'gold', inspectStep: stage.step });

    document.getElementById('unlockActionBtn')?.addEventListener('click', () => {
      this.closeModal();
      if (isFinalStage) {
        this.showScreen('finale', { playFinale: true });
      }
    });
  }

  openEarlyScanModal(scannedStage) {
    const lang = this.state.lang;
    const nextStep = Math.min(TOTAL_STAGES, this.state.currentStep + 1);
    const scannedLoc = getStageLocalized(scannedStage, lang);

    const html = `
      <div class="modal-header-row">
        <span class="pill-badge pill-amber">${t(lang, 'earlyBadge')}</span>
        <button type="button" class="icon-close-btn" data-close-modal aria-label="${t(lang, 'inventoryClose')}">✕</button>
      </div>
      <div class="friendly-icon" aria-hidden="true">🧭✨</div>
      <h2 class="modal-title">${t(lang, 'earlyTitle')}</h2>
      <p class="modal-lead">${t(lang, 'earlyBody', { scannedStep: scannedStage.step })}</p>
      <div class="story-block is-note">
        <p><strong>${scannedStage.step}. ${scannedLoc.stageTitle}</strong></p>
        <p class="muted-note">${t(lang, 'earlyCurrentNote', { nextStep })}</p>
      </div>
      <button type="button" class="btn btn-primary btn-block" data-close-modal>
        ${t(lang, 'earlyButton')}
      </button>
    `;

    this._openModalHtml(html, { tone: 'amber' });
  }

  openRepeatScanModal(scannedStage) {
    const lang = this.state.lang;
    const loc = getStageLocalized(scannedStage, lang);

    const html = `
      <div class="modal-header-row">
        <span class="pill-badge pill-brass">${t(lang, 'repeatBadge', { scannedStep: scannedStage.step })}</span>
        <button type="button" class="icon-close-btn" data-close-modal aria-label="${t(lang, 'inventoryClose')}">✕</button>
      </div>
      <div class="friendly-icon" aria-hidden="true">⚙️✨</div>
      <h2 class="modal-title">${t(lang, 'repeatTitle')}</h2>
      <p class="modal-subtitle">${loc.artifactName}</p>
      <p class="modal-lead">${t(lang, 'repeatBody')}</p>
      <div class="modal-actions-stack">
        <button type="button" class="btn btn-secondary btn-block" id="repeatInspectBtn">
          ${t(lang, 'repeatReadCard')}
        </button>
        <button type="button" class="btn btn-primary btn-block" data-close-modal>
          ${t(lang, 'repeatBackButton')}
        </button>
      </div>
    `;

    this._openModalHtml(html, { tone: 'gold' });

    document.getElementById('repeatInspectBtn')?.addEventListener('click', () => {
      this.openArtifactDetailModal(scannedStage.step);
    });
  }

  openScannerModal() {
    const lang = this.state.lang;
    const html = `
      <div class="modal-header-row">
        <span class="pill-badge pill-gold">${t(lang, 'hashtag')}</span>
        <button type="button" class="icon-close-btn" data-close-modal aria-label="${t(lang, 'inventoryClose')}">✕</button>
      </div>
      <h2 class="modal-title">${t(lang, 'scannerTitle')}</h2>
      <p class="modal-subtitle">${t(lang, 'scannerHint')}</p>

      <div class="scanner-viewport">
        <video id="qrVideoEl" class="scanner-video" autoplay playsinline muted></video>
        <div class="scanner-reticle" aria-hidden="true">
          <span class="reticle-corner tl"></span>
          <span class="reticle-corner tr"></span>
          <span class="reticle-corner bl"></span>
          <span class="reticle-corner br"></span>
          <span class="scanner-laser"></span>
        </div>
        <div id="scannerStatusOverlay" class="scanner-status-overlay">${t(lang, 'scannerStarting')}</div>
      </div>

      <div id="scannerFeedback" class="scanner-feedback" hidden></div>

      <div class="scanner-tools-row">
        <button type="button" id="scannerTorchBtn" class="btn btn-secondary" hidden>
          🔦 ${t(lang, 'scannerTorchOff')}
        </button>
        <label class="btn btn-copper scanner-photo-label">
          📸 ${t(lang, 'scannerPhotoBtn')}
          <input type="file" id="scannerPhotoInput" accept="image/*" capture="environment" hidden />
        </label>
      </div>

      <button type="button" class="btn btn-secondary btn-block" data-close-modal>
        ${t(lang, 'inventoryClose')}
      </button>
    `;

    this._openModalHtml(html, { tone: 'gold' });

    const videoEl = document.getElementById('qrVideoEl');
    const statusOverlay = document.getElementById('scannerStatusOverlay');
    const feedbackEl = document.getElementById('scannerFeedback');
    const torchBtn = document.getElementById('scannerTorchBtn');
    const photoInput = document.getElementById('scannerPhotoInput');

    const showFeedback = (msg) => {
      if (!feedbackEl) return;
      feedbackEl.textContent = msg;
      feedbackEl.hidden = false;
    };

    const handleDecodedText = (rawText) => {
      const parsed = parseScannedQrPayload(rawText);
      if (parsed.type === 'code') {
        this.closeModal();
        this.handleCodeScan(parsed.code);
        return;
      }
      if (parsed.type === 'start') {
        this.closeModal();
        this.openStartQrInfoModal();
        return;
      }
      this.closeModal();
      this.openUnknownCodeModal();
    };

    videoEl?.addEventListener(
      'playing',
      () => {
        if (statusOverlay) statusOverlay.hidden = true;
      },
      { once: true }
    );

    const scanner = new InAppQrScanner({
      videoEl,
      onDetected: (rawText) => handleDecodedText(rawText),
      onTorchSupport: (supported) => {
        if (supported && torchBtn) {
          torchBtn.hidden = false;
        }
      },
      onError: (reason) => {
        if (statusOverlay) statusOverlay.hidden = true;
        if (reason === 'permission') {
          showFeedback(t(lang, 'scannerErrPermission'));
        } else if (reason === 'unsupported') {
          showFeedback(t(lang, 'scannerErrUnsupported'));
        } else {
          showFeedback(t(lang, 'scannerErrGeneric'));
        }
      },
    });

    this.activeScanner = scanner;
    scanner.start();

    torchBtn?.addEventListener('click', async () => {
      const isOn = await scanner.toggleTorch();
      torchBtn.textContent = `🔦 ${t(lang, isOn ? 'scannerTorchOn' : 'scannerTorchOff')}`;
    });

    photoInput?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const decoded = await decodeQrFromImageFile(file);
        if (decoded) {
          handleDecodedText(decoded);
        } else {
          showFeedback(t(lang, 'scannerPhotoNotFound'));
        }
      } catch {
        showFeedback(t(lang, 'scannerPhotoNotFound'));
      } finally {
        photoInput.value = '';
      }
    });
  }

  openStartQrInfoModal() {
    const lang = this.state.lang;
    const html = `
      <div class="modal-header-row">
        <span class="pill-badge pill-gold">${t(lang, 'hashtag')}</span>
        <button type="button" class="icon-close-btn" data-close-modal aria-label="${t(lang, 'inventoryClose')}">✕</button>
      </div>
      <div class="friendly-icon" aria-hidden="true">✨🧭</div>
      <h2 class="modal-title">${t(lang, 'appTitle')}</h2>
      <p class="modal-lead">${t(lang, 'scannerStartQrMsg')}</p>
      <button type="button" class="btn btn-primary btn-block" data-close-modal>
        ${t(lang, 'earlyButton')}
      </button>
    `;
    this._openModalHtml(html, { tone: 'gold' });
  }

  openUnknownCodeModal() {
    const lang = this.state.lang;
    const html = `
      <div class="modal-header-row">
        <span class="pill-badge pill-amber">${t(lang, 'unknownBadge')}</span>
        <button type="button" class="icon-close-btn" data-close-modal aria-label="${t(lang, 'inventoryClose')}">✕</button>
      </div>
      <div class="friendly-icon" aria-hidden="true">🔎</div>
      <h2 class="modal-title">${t(lang, 'unknownTitle')}</h2>
      <p class="modal-lead">${t(lang, 'unknownBody')}</p>
      <button type="button" class="btn btn-primary btn-block" data-close-modal>
        ${t(lang, 'unknownButton')}
      </button>
    `;
    this._openModalHtml(html, { tone: 'amber' });
  }

  openInventoryModal() {
    const lang = this.state.lang;
    const unlocked = this.state.currentStep;

    const quickChipsHtml = QUEST_STAGES.map((stage) => {
      const isUnlocked = stage.step <= unlocked;
      const loc = getStageLocalized(stage, lang);
      return `
        <button
          type="button"
          class="cloud-quick-chip ${isUnlocked ? 'is-unlocked' : 'is-locked'}"
          data-cloud-chip="${stage.step}"
          title="${stage.step}. ${loc.artifactName}"
          ${isUnlocked ? '' : 'disabled'}
        >#${stage.step}</button>`;
    }).join('');

    const html = `
      <div class="modal-header-row">
        <span class="pill-badge pill-gold">${t(lang, 'progressCounter', { count: unlocked })}</span>
        <button type="button" class="icon-close-btn" data-close-modal aria-label="${t(lang, 'inventoryClose')}">✕</button>
      </div>
      <h2 class="modal-title">${t(lang, 'inventoryTitle')}</h2>
      <p class="modal-subtitle">${t(lang, 'inventorySubtitle')}</p>

      <div id="modalCloudMount" class="modal-cloud-box"></div>

      <div class="cloud-quick-bar" aria-label="Quick select">${quickChipsHtml}</div>

      <button type="button" class="btn btn-secondary btn-block" data-close-modal>
        ${t(lang, 'inventoryClose')}
      </button>
    `;

    this._openModalHtml(html, { tone: 'gold' });

    const mount = this.el.modalContent.querySelector('#modalCloudMount');
    if (mount) {
      this.modalCloud = new ArtifactCloudScene(mount, {
        lang,
        unlockedStep: unlocked,
        onSelectArtifact: (step) => this.openArtifactDetailModal(step),
      });
      if (unlocked > 0) {
        this.modalCloud.focusStep(unlocked);
      }
    }

    this.el.modalContent.querySelectorAll('[data-cloud-chip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const step = Number(chip.dataset.cloudChip);
        if (step <= this.state.currentStep) {
          this.openArtifactDetailModal(step);
        }
      });
    });
  }

  openArtifactDetailModal(step) {
    const stage = getStageByStep(step);
    if (!stage) return;
    const lang = this.state.lang;
    const loc = getStageLocalized(stage, lang);

    const html = `
      <div class="modal-header-row">
        <span class="pill-badge pill-gold">#${stage.step} · ${loc.stageTitle}</span>
        <button type="button" class="icon-close-btn" data-close-modal aria-label="${t(lang, 'inventoryClose')}">✕</button>
      </div>
      <h2 class="modal-title">${loc.artifactName}</h2>

      <div id="modalInspectorMount" class="modal-inspector-box"></div>
      <p class="inspector-hint">${t(lang, 'artifactModalDragHint')}</p>

      <div class="story-block is-role">
        <h3>${t(lang, 'artifactModalRole')}</h3>
        <p>${loc.mechanismRole}</p>
      </div>

      <div class="story-block">
        <h3>${t(lang, 'artifactModalContext')}</h3>
        <p>${loc.historicalContext}</p>
      </div>

      <p class="artifact-location-line">
        <strong>${t(lang, 'artifactModalLocation')}:</strong> ${loc.location}
      </p>

      <div class="modal-actions-row">
        <button type="button" class="btn btn-secondary" id="backToInventoryBtn">
          ← ${t(lang, 'inventoryTitle')}
        </button>
        <button type="button" class="btn btn-primary" data-close-modal>
          ${t(lang, 'inventoryClose')}
        </button>
      </div>
    `;

    this._openModalHtml(html, { tone: 'gold', inspectStep: step });

    document.getElementById('backToInventoryBtn')?.addEventListener('click', () => {
      this.openInventoryModal();
    });
  }

  openResetConfirmModal() {
    const lang = this.state.lang;
    const html = `
      <div class="modal-header-row">
        <span class="pill-badge pill-amber">${t(lang, 'hashtag')}</span>
        <button type="button" class="icon-close-btn" data-close-modal aria-label="${t(lang, 'inventoryClose')}">✕</button>
      </div>
      <h2 class="modal-title">${t(lang, 'resetConfirmTitle')}</h2>
      <p class="modal-lead">${t(lang, 'resetConfirmBody')}</p>
      <div class="modal-actions-stack">
        <button type="button" class="btn btn-danger btn-block" id="confirmResetBtn">
          ${t(lang, 'resetConfirmYes')}
        </button>
        <button type="button" class="btn btn-secondary btn-block" data-close-modal>
          ${t(lang, 'resetConfirmNo')}
        </button>
      </div>
    `;
    this._openModalHtml(html, { tone: 'amber' });

    document.getElementById('confirmResetBtn')?.addEventListener('click', () => {
      this.closeModal();
      this._performReset();
    });
  }

  _performReset() {
    this.state = resetQuestProgress(this.state);
    this.questCloud?.update(0, this.state.lang);
    this.finaleScene?.stopFinaleTimers();
    this._renderAllText();
    this.showScreen('start');
    if (this.isDev) this._renderDevPanel();
  }

  /* ===================== DEV PANEL (?dev=1) ===================== */

  _toggleDevPanel(expanded) {
    this.devExpanded = expanded;
    this.el.devPanel.hidden = !expanded;
    this.el.devToggleFab.hidden = expanded;
    document.body.classList.toggle('has-dev-open', this.isDev && expanded);
  }

  _renderDevPanel() {
    if (!this.isDev || !this.el.devButtonsGrid) return;
    const count = this.state.currentStep;

    this.el.devButtonsGrid.innerHTML = QUEST_STAGES.map((stage) => {
      const done = stage.step <= count;
      const next = stage.step === count + 1;
      const statusCls = done ? 'is-done' : next ? 'is-next' : '';
      return `
        <button type="button" class="dev-code-btn ${statusCls}" data-dev-code="${stage.code}">
          <span class="dev-code-step">${stage.step}</span>
          <span class="dev-code-slug">${stage.code}</span>
        </button>`;
    }).join('');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__narvaQuestApp = new QuestApp();
});
