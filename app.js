(() => {
  'use strict';

  const DECK = window.MERAKIA_DECK;
  const GAMES = window.MERAKIA_GAMES;
  const STORAGE_KEYS = {
    favorites: 'merakia_cartas_favs_v1',
    players: 'merakia_cartas_players_v1',
    custom: 'merakia_cartas_custom_v1',
    sound: 'merakia_cartas_sound_v1',
    prefs: 'merakia_cartas_prefs_v1'
  };

  const ICONS = {
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  const prefs = loadJSON(STORAGE_KEYS.prefs, { scenario: 'cita', level: 'tranqui' });
  const state = {
    view: 'hub', // 'hub' | 'charlamos-home' | 'charlamos-play' | 'party'
    scenario: prefs.scenario || 'cita',
    level: prefs.level || 'tranqui',
    filter: 'all',
    deck: [],
    index: 0,
    flipped: false,
    favorites: loadJSON(STORAGE_KEYS.favorites, []),
    players: loadJSON(STORAGE_KEYS.players, []),
    customCards: loadJSON(STORAGE_KEYS.custom, []),
    soundOn: loadJSON(STORAGE_KEYS.sound, true),
    audioCtx: null,
    // Party games state
    partyGame: null,
    partyCat: 'mix',
    partyDeck: [],
    partyIndex: 0,
    partyStarted: false,
    partyScores: [0, 0],
    activeTeam: 0,
    partySeconds: 60,
    partyDuration: 60,
    partyRunning: false,
    partyTimerId: null,
    partyHidden: false,
    drawColor: '#eef6f7',
    drawOpen: false,
    gyroOn: false,
    gyroLock: false
  };

  const el = {
    body: document.body,
    brandSub: document.getElementById('brand-sub'),
    screenHub: document.getElementById('screen-hub'),
    screenHome: document.getElementById('screen-home'),
    screenPlay: document.getElementById('screen-play'),
    screenParty: document.getElementById('screen-party'),
    scenarioGrid: document.getElementById('scenario-grid'),
    homeLevelGrid: document.getElementById('home-level-grid'),
    playLevelSwitch: document.getElementById('play-level-switch'),
    playScenarioName: document.getElementById('play-scenario-name'),
    turnChip: document.getElementById('turn-chip'),
    turnPlayerName: document.getElementById('turn-player-name'),
    cardCounter: document.getElementById('card-counter'),
    progressFill: document.getElementById('progress-fill'),
    typeFilters: document.getElementById('type-filters'),
    cardScene: document.getElementById('card-scene'),
    card3d: document.getElementById('card-3d'),
    backScenarioTag: document.getElementById('back-scenario-tag'),
    backLevelTag: document.getElementById('back-level-tag'),
    frontTypePill: document.getElementById('front-type-pill'),
    frontText: document.getElementById('front-text'),
    frontHint: document.getElementById('front-hint'),
    frontMeta: document.getElementById('front-meta'),
    btnCardFav: document.getElementById('btn-card-fav'),
    btnCardShare: document.getElementById('btn-card-share'),
    btnPrev: document.getElementById('btn-prev'),
    btnShuffle: document.getElementById('btn-shuffle'),
    btnNext: document.getElementById('btn-next'),
    btnNextLabel: document.getElementById('btn-next-label'),
    favCount: document.getElementById('fav-count'),
    soundIconOn: document.getElementById('sound-icon-on'),
    soundIconOff: document.getElementById('sound-icon-off'),
    playerForm: document.getElementById('player-form'),
    playerInput: document.getElementById('player-input'),
    playerList: document.getElementById('player-list'),
    favList: document.getElementById('fav-list'),
    customForm: document.getElementById('custom-form'),
    toast: document.getElementById('toast'),
    // Party DOM
    partyTitle: document.getElementById('party-title'),
    partyTimer: document.getElementById('party-timer'),
    btnTimerToggle: document.getElementById('btn-timer-toggle'),
    partyTimerBar: document.getElementById('party-timer-bar'),
    scoreA: document.getElementById('score-a'),
    scoreB: document.getElementById('score-b'),
    partyScoreboard: document.getElementById('party-scoreboard'),
    partyCats: document.getElementById('party-cats'),
    partyCard: document.getElementById('party-card'),
    partyCatBadge: document.getElementById('party-cat-badge'),
    partyWord: document.getElementById('party-word'),
    partyInstruction: document.getElementById('party-instruction'),
    partyRoundMeta: document.getElementById('party-round-meta'),
    btnPartyHide: document.getElementById('btn-party-hide'),
    btnPartyGyro: document.getElementById('btn-party-gyro'),
    gyroBtnText: document.getElementById('gyro-btn-text'),
    btnPartyCanvasToggle: document.getElementById('btn-party-canvas-toggle'),
    drawPadWrap: document.getElementById('draw-pad-wrap'),
    drawCanvas: document.getElementById('draw-canvas'),
    btnPartySkip: document.getElementById('btn-party-skip'),
    btnPartyHit: document.getElementById('btn-party-hit'),
    btnPartyHitLabel: document.getElementById('btn-party-hit-label')
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2200);
  }

  function playTone(freq = 520, duration = 0.055, type = 'sine') {
    if (!state.soundOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!state.audioCtx) state.audioCtx = new AudioCtx();
      if (state.audioCtx.state === 'suspended') state.audioCtx.resume();
      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.05, state.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, state.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(state.audioCtx.destination);
      osc.start();
      osc.stop(state.audioCtx.currentTime + duration);
    } catch {
      // Ignore audio errors
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }

  // ===== VIEW NAVIGATION =====
  function setView(view) {
    if (view !== 'party') stopPartyTimer();
    state.view = view;
    el.screenHub.hidden = view !== 'hub';
    el.screenHome.hidden = view !== 'charlamos-home';
    el.screenPlay.hidden = view !== 'charlamos-play';
    el.screenParty.hidden = view !== 'party';

    if (view === 'hub') {
      el.body.removeAttribute('data-game');
      el.body.setAttribute('data-level', 'tranqui');
      el.brandSub.textContent = 'Juegos';
    } else if (view === 'charlamos-home' || view === 'charlamos-play') {
      el.body.removeAttribute('data-game');
      el.body.setAttribute('data-level', state.level);
      el.brandSub.textContent = '¿Charlamos?';
    } else if (view === 'party' && state.partyGame) {
      el.body.setAttribute('data-game', state.partyGame);
      el.brandSub.textContent = GAMES[state.partyGame].name;
    }
  }

  // ===== CHARLAMOS =====
  function getScenario(id) {
    return DECK.scenarios.find((s) => s.id === id) || DECK.scenarios[0];
  }

  function getLevel(id) {
    return DECK.levels.find((l) => l.id === id) || DECK.levels[0];
  }

  function cardId(card) {
    return `${card.scenario}|${card.level}|${card.type}|${card.text}`;
  }

  function isFavorite(card) {
    const id = cardId(card);
    return state.favorites.some((f) => cardId(f) === id);
  }

  function updateFavBadge() {
    const count = state.favorites.length;
    el.favCount.textContent = String(count);
    el.favCount.hidden = count === 0;
  }

  function updateSoundIcon() {
    el.soundIconOn.hidden = !state.soundOn;
    el.soundIconOff.hidden = state.soundOn;
  }

  function syncTheme() {
    if (state.view === 'charlamos-home' || state.view === 'charlamos-play') {
      el.body.setAttribute('data-level', state.level);
    }
    saveJSON(STORAGE_KEYS.prefs, { scenario: state.scenario, level: state.level });
  }

  function renderHomeSelectors() {
    el.scenarioGrid.innerHTML = DECK.scenarios.map((s) => `
      <button class="scenario-card ${s.id === state.scenario ? 'selected' : ''}" data-scenario="${s.id}" type="button">
        <span class="scenario-icon">${ICONS[s.icon] || ICONS.sparkles}</span>
        <span class="scenario-info">
          <span class="scenario-title-row">
            <span class="scenario-title">${s.name}</span>
            <span class="scenario-players">${s.playersHint}</span>
          </span>
          <span class="scenario-sub">${s.subtitle}</span>
        </span>
      </button>
    `).join('');

    el.homeLevelGrid.innerHTML = DECK.levels.map((l) => `
      <button class="level-card ${l.id === state.level ? 'selected' : ''}" data-level="${l.id}" type="button">
        <span class="level-dots">
          ${[1, 2, 3].map((n) => `<span class="level-dot ${n <= l.intensity ? 'filled' : ''}"></span>`).join('')}
        </span>
        <span class="level-name">${l.name}</span>
        <span class="level-tagline">${l.tagline}</span>
      </button>
    `).join('');

    el.playLevelSwitch.innerHTML = DECK.levels.map((l) => `
      <button class="level-tab ${l.id === state.level ? 'active' : ''}" data-level="${l.id}" type="button" role="tab" aria-selected="${l.id === state.level}">
        ${l.name}
      </button>
    `).join('');
  }

  function buildDeck() {
    const base = (DECK.cards[state.scenario]?.[state.level] || []).map((c) => ({
      ...c,
      scenario: state.scenario,
      level: state.level
    }));
    const extras = state.customCards.filter(
      (c) => c.scenario === state.scenario && c.level === state.level
    );
    let combined = base.concat(extras);
    if (state.filter !== 'all') {
      combined = combined.filter((c) => c.type === state.filter);
    }
    state.deck = shuffleArray(combined);
    state.index = 0;
    state.flipped = false;
  }

  function renderCard() {
    const scenario = getScenario(state.scenario);
    const level = getLevel(state.level);
    el.playScenarioName.textContent = scenario.name;
    el.backScenarioTag.textContent = scenario.shortName.toUpperCase();
    el.backLevelTag.textContent = level.name.toUpperCase();

    if (state.players.length > 0) {
      el.turnPlayerName.textContent = state.players[state.index % state.players.length];
      el.turnChip.hidden = false;
    } else {
      el.turnChip.hidden = true;
    }

    const total = state.deck.length;
    if (total === 0) {
      el.cardCounter.textContent = '0 / 0';
      el.progressFill.style.width = '0%';
      el.frontTypePill.textContent = 'Vacío';
      el.frontText.textContent = 'No hay cartas con este filtro en este nivel. Probá con “Todas”.';
      el.frontHint.hidden = true;
      el.frontMeta.textContent = `${scenario.name} · ${level.name}`;
      el.card3d.classList.add('is-flipped');
      el.btnNextLabel.textContent = 'Ver todas';
      return;
    }

    const card = state.deck[state.index];
    const typeInfo = DECK.types[card.type] || { label: 'Carta' };
    el.cardCounter.textContent = `${state.index + 1} / ${total}`;
    el.progressFill.style.width = `${((state.index + 1) / total) * 100}%`;

    el.frontTypePill.textContent = card.custom ? `${typeInfo.label} · Propia` : typeInfo.label;
    el.frontText.textContent = card.text;
    if (card.hint) {
      el.frontHint.textContent = card.hint;
      el.frontHint.hidden = false;
    } else {
      el.frontHint.hidden = true;
    }
    el.frontMeta.textContent = `${scenario.name} · ${level.name}`;

    const favActive = isFavorite(card);
    el.btnCardFav.classList.toggle('active', favActive);
    el.btnCardFav.setAttribute('aria-label', favActive ? 'Quitar de favoritas' : 'Guardar en favoritas');

    el.card3d.classList.toggle('is-flipped', state.flipped);
    el.btnNextLabel.textContent = state.flipped
      ? (state.index < total - 1 ? 'Siguiente carta' : 'Mezclar de nuevo')
      : 'Revelar carta';
  }

  function startCharlamos() {
    syncTheme();
    renderHomeSelectors();
    buildDeck();
    setView('charlamos-play');
    renderCard();
    playTone(580, 0.06);
  }

  function flipCard() {
    if (state.deck.length === 0) return;
    state.flipped = !state.flipped;
    renderCard();
    playTone(state.flipped ? 640 : 480, 0.05);
  }

  function nextCard() {
    if (state.deck.length === 0) {
      state.filter = 'all';
      updateFilterChips();
      buildDeck();
      renderCard();
      return;
    }
    if (!state.flipped) {
      flipCard();
      return;
    }
    if (state.index < state.deck.length - 1) {
      state.index += 1;
      state.flipped = false;
      renderCard();
      setTimeout(() => {
        state.flipped = true;
        renderCard();
      }, 170);
      playTone(560, 0.05);
    } else {
      buildDeck();
      renderCard();
      showToast('Mazo mezclado de nuevo');
      playTone(720, 0.08);
    }
  }

  function prevCard() {
    if (state.deck.length === 0) return;
    if (state.index > 0) {
      state.index -= 1;
      state.flipped = true;
      renderCard();
      playTone(440, 0.05);
    } else {
      showToast('Estás en la primera carta');
    }
  }

  function shuffleDeck() {
    buildDeck();
    renderCard();
    showToast('Mazo mezclado');
    playTone(680, 0.07);
  }

  function updateFilterChips() {
    el.typeFilters.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.filter === state.filter);
    });
  }

  function toggleFavoriteCurrent() {
    const card = state.deck[state.index];
    if (!card) return;
    const id = cardId(card);
    const idx = state.favorites.findIndex((f) => cardId(f) === id);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast('Quitada de favoritas');
    } else {
      state.favorites.unshift(card);
      showToast('Guardada en favoritas');
      playTone(760, 0.06);
    }
    saveJSON(STORAGE_KEYS.favorites, state.favorites);
    updateFavBadge();
    renderCard();
  }

  async function shareCurrentCard() {
    const card = state.deck[state.index];
    if (!card) return;
    const scenario = getScenario(card.scenario);
    const level = getLevel(card.level);
    const text = `“${card.text}”\n— Merak.IA Juegos · ${scenario.name} (${level.name})`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Merak.IA · ¿Charlamos?', text });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        showToast('Carta copiada para compartir');
      }
    } catch {
      // Cancelled
    }
  }

  // ===== PARTY GAMES (DIBUJO / MIMICA / FRENTE) =====
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updatePartyTimerUI() {
    el.partyTimer.textContent = formatTime(state.partySeconds);
    el.btnTimerToggle.classList.toggle('running', state.partyRunning);
    el.btnTimerToggle.classList.toggle('urgent', state.partySeconds <= 10 && state.partyStarted);
    const pct = state.partyDuration > 0 ? (state.partySeconds / state.partyDuration) * 100 : 0;
    el.partyTimerBar.style.width = `${pct}%`;
  }

  function stopPartyTimer() {
    if (state.partyTimerId) {
      clearInterval(state.partyTimerId);
      state.partyTimerId = null;
    }
    state.partyRunning = false;
    updatePartyTimerUI();
  }

  function togglePartyTimer() {
    if (state.partyRunning) {
      stopPartyTimer();
      playTone(400, 0.05);
      return;
    }
    if (state.partySeconds <= 0) {
      state.partySeconds = state.partyDuration;
    }
    state.partyRunning = true;
    updatePartyTimerUI();
    state.partyTimerId = setInterval(() => {
      state.partySeconds -= 1;
      if (state.partySeconds <= 5 && state.partySeconds > 0) {
        playTone(880, 0.05);
      }
      if (state.partySeconds <= 0) {
        state.partySeconds = 0;
        stopPartyTimer();
        playTone(260, 0.25, 'sawtooth');
        showToast('¡Tiempo! Turno del otro equipo');
        state.activeTeam = state.activeTeam === 0 ? 1 : 0;
        renderPartyScores();
      }
      updatePartyTimerUI();
    }, 1000);
  }

  function renderPartyScores() {
    el.scoreA.textContent = String(state.partyScores[0]);
    el.scoreB.textContent = String(state.partyScores[1]);
    el.partyScoreboard.querySelectorAll('.score-team').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.team) === state.activeTeam);
    });
  }

  function buildPartyDeck() {
    const g = GAMES[state.partyGame];
    if (!g) return;
    const pool = state.partyCat === 'mix'
      ? g.items
      : g.items.filter((i) => i.cat === state.partyCat);
    state.partyDeck = shuffleArray(pool);
    state.partyIndex = 0;
  }

  function openPartyGame(gameId) {
    const g = GAMES[gameId];
    if (!g) return;
    state.partyGame = gameId;
    state.partyCat = 'mix';
    state.partyDuration = g.duration;
    state.partySeconds = g.duration;
    state.partyStarted = false;
    state.partyHidden = false;
    state.drawOpen = false;
    stopPartyTimer();
    buildPartyDeck();

    el.partyTitle.textContent = g.name;
    el.partyCard.classList.toggle('is-frente', gameId === 'frente');
    el.partyCard.classList.remove('is-hidden');
    el.btnPartyCanvasToggle.hidden = gameId !== 'dibujo';
    el.btnPartyGyro.hidden = gameId !== 'frente';
    el.btnPartyGyro.classList.toggle('gyro-on', state.gyroOn && gameId === 'frente');
    if (el.gyroBtnText) el.gyroBtnText.textContent = state.gyroOn ? 'Sensores ON' : 'Sensores';
    el.drawPadWrap.hidden = true;

    el.partyCats.innerHTML = Object.entries(g.categories).map(([key, label]) => `
      <button class="filter-chip ${key === state.partyCat ? 'active' : ''}" data-pcat="${key}" type="button">${label}</button>
    `).join('');

    renderPartyScores();
    renderPartyCard();
    updatePartyTimerUI();
    setView('party');
    playTone(580, 0.06);
  }

  function renderPartyCard() {
    const g = GAMES[state.partyGame];
    if (!g) return;
    el.partyCard.classList.toggle('is-hidden', state.partyHidden);

    if (!state.partyStarted) {
      el.partyCatBadge.textContent = g.badge;
      el.partyWord.textContent = 'Listos para jugar';
      el.partyInstruction.textContent =
        state.partyGame === 'dibujo'
          ? 'El celu te da la palabra secreta (dibujá en papel o tocá el lápiz para usar la pizarra).'
          : state.partyGame === 'mimica'
            ? 'Representá la palabra sin hablar ni señalar objetos. ¡60 segundos!'
            : 'Poné el celu en la frente: tu equipo te da pistas sin decir la palabra.';
      el.partyRoundMeta.textContent = `Equipo ${state.activeTeam === 0 ? 'A' : 'B'} · 01:00`;
      el.btnPartyHitLabel.textContent = 'Empezar ronda';
      return;
    }

    const item = state.partyDeck[state.partyIndex];
    const catLabel = g.categories[item.cat] || g.badge;
    el.partyCatBadge.textContent = catLabel;
    el.partyWord.textContent = item.text;
    el.partyInstruction.textContent =
      state.partyGame === 'dibujo'
        ? 'Dibujá en papel (tocá el ojito si querés ocultar la palabra).'
        : state.partyGame === 'mimica'
          ? '¡Sin hablar! Solo gestos y mímica.'
          : (state.gyroOn
              ? 'Sensores activos: incliná ↓ ¡Acerté! · incliná ↑ Pasar.'
              : 'Tocá “Sensores” o “Empezar ronda” para activar la inclinación.');
    el.partyRoundMeta.textContent = `${state.partyIndex + 1} / ${state.partyDeck.length} · Equipo ${state.activeTeam === 0 ? 'A' : 'B'}`;
    el.btnPartyHitLabel.textContent = '¡Acerté! +1';
  }

  function flashPartyCard(kind) {
    const cls = kind === 'hit' ? 'flash-hit' : 'flash-skip';
    el.partyCard.classList.add(cls);
    setTimeout(() => el.partyCard.classList.remove(cls), 280);
  }

  function nextPartyItem(scored) {
    if (!state.partyStarted) {
      if (state.partyGame === 'frente' && !state.gyroOn) {
        enableGyro(true);
      }
      state.partyStarted = true;
      state.partySeconds = state.partyDuration;
      renderPartyCard();
      togglePartyTimer();
      return;
    }
    flashPartyCard(scored ? 'hit' : 'skip');
    if (scored) {
      state.partyScores[state.activeTeam] += 1;
      renderPartyScores();
      playTone(820, 0.09);
      setTimeout(() => playTone(1040, 0.1), 85);
    } else {
      playTone(320, 0.11, 'triangle');
    }
    state.partyHidden = false;
    state.partyIndex += 1;
    if (state.partyIndex >= state.partyDeck.length) {
      buildPartyDeck();
      showToast('Lista mezclada de nuevo');
    }
    renderPartyCard();
    if (state.drawOpen) clearCanvas();
  }

  // Gravity-based tilt detection (DeviceMotionEvent) — works in LANDSCAPE & PORTRAIT on iPhone/Android!
  // With phone vertical on forehead (back against forehead, screen facing out):
  //   gravity.z ≈ 0   (neutral upright)
  //   Tilt DOWN (screen looks at floor): gravity.z < -5.8  -> ¡Acerté! +1
  //   Tilt UP   (screen looks at ceiling): gravity.z > +5.8 -> Pasar
  // iOS Safari reports inverted accelerationIncludingGravity relative to W3C spec.
  let smoothZ = 0;
  let gyroReadyAt = 0;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function handleMotion(e) {
    if (state.view !== 'party' || state.partyGame !== 'frente' || !state.gyroOn || !state.partyStarted || !state.partyRunning) return;
    const acc = e.accelerationIncludingGravity;
    if (!acc || typeof acc.z !== 'number') return;

    // Normalize sign: on Android gravity.z < 0 when screen faces down; on iOS flip sign so screen-down is ALWAYS negative.
    const zRaw = isIOS ? -acc.z : acc.z;
    smoothZ = smoothZ * 0.72 + zRaw * 0.28;

    const now = Date.now();
    if (now < gyroReadyAt) return;

    // Require returning near vertical (neutral) before triggering next card
    if (state.gyroLock) {
      if (Math.abs(smoothZ) < 3.0) {
        state.gyroLock = false;
      }
      return;
    }

    if (smoothZ < -5.8) {
      state.gyroLock = true;
      gyroReadyAt = now + 700;
      nextPartyItem(true);
    } else if (smoothZ > 5.8) {
      state.gyroLock = true;
      gyroReadyAt = now + 700;
      nextPartyItem(false);
    }
  }

  async function enableGyro(silent = false) {
    try {
      // Request iOS 13+ permission for DeviceMotionEvent directly inside user tap
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        const res = await DeviceMotionEvent.requestPermission();
        if (res !== 'granted') {
          if (!silent) showToast('Permiso denegado. En iPhone probá abrirlo en Safari.');
          return;
        }
      } else if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') {
          if (!silent) showToast('Permiso denegado. En iPhone probá abrirlo en Safari.');
          return;
        }
      }

      if (typeof DeviceMotionEvent === 'undefined') {
        if (!silent) showToast('Este navegador no expone sensores de movimiento.');
        return;
      }

      smoothZ = 0;
      state.gyroOn = true;
      state.gyroLock = false;
      gyroReadyAt = Date.now() + 900; // Wait 0.9s to place phone on forehead
      window.removeEventListener('devicemotion', handleMotion);
      window.addEventListener('devicemotion', handleMotion);
      el.btnPartyGyro.classList.add('gyro-on');
      if (el.gyroBtnText) el.gyroBtnText.textContent = 'Sensores ON';
      renderPartyCard();
      showToast('Sensores ON: ↓ Acierto · ↑ Pasar');
    } catch {
      if (!silent) showToast('Abrilo en Safari para habilitar los sensores en iPhone.');
    }
  }

  async function toggleGyro() {
    if (state.gyroOn) {
      state.gyroOn = false;
      window.removeEventListener('devicemotion', handleMotion);
      el.btnPartyGyro.classList.remove('gyro-on');
      if (el.gyroBtnText) el.gyroBtnText.textContent = 'Sensores';
      renderPartyCard();
      showToast('Sensores desactivados');
      return;
    }
    await enableGyro(false);
  }

  // Drawing Canvas (optional for Pictionary)
  let isDrawing = false;
  let lastX = 0;
  let lastY = 0;

  function resizeCanvas() {
    const canvas = el.drawCanvas;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    canvas.width = rect.width;
    canvas.height = rect.height;
  }

  function clearCanvas() {
    const ctx = el.drawCanvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, el.drawCanvas.width, el.drawCanvas.height);
  }

  function getCanvasPos(e) {
    const rect = el.drawCanvas.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;
    return { x: point.clientX - rect.left, y: point.clientY - rect.top };
  }

  function startDraw(e) {
    isDrawing = true;
    const p = getCanvasPos(e);
    lastX = p.x;
    lastY = p.y;
  }

  function moveDraw(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const ctx = el.drawCanvas.getContext('2d');
    if (!ctx) return;
    const p = getCanvasPos(e);
    ctx.strokeStyle = state.drawColor;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastX = p.x;
    lastY = p.y;
  }

  function endDraw() { isDrawing = false; }

  // ===== MODALS =====
  function renderPlayers() {
    if (state.players.length === 0) {
      el.playerList.innerHTML = `<li class="fav-empty" style="width:100%;padding:8px 0;">Sin jugadores cargados (modo libre).</li>`;
      return;
    }
    el.playerList.innerHTML = state.players.map((p, i) => `
      <li class="player-pill">
        <span>${escapeHTML(p)}</span>
        <button type="button" data-remove-player="${i}" aria-label="Quitar a ${escapeHTML(p)}">×</button>
      </li>
    `).join('');
  }

  function renderFavoritesModal() {
    if (state.favorites.length === 0) {
      el.favList.innerHTML = `<p class="fav-empty">Todavía no guardaste ninguna carta. Tocá el corazón en ¿Charlamos? para tenerla a mano.</p>`;
      return;
    }
    el.favList.innerHTML = state.favorites.map((c, i) => {
      const s = getScenario(c.scenario);
      const l = getLevel(c.level);
      return `
        <div class="fav-item">
          <div class="fav-item-meta">
            <span>${s.name} · ${l.name}</span>
            <button type="button" class="text-btn danger" style="padding:0;font-size:0.74rem;" data-remove-fav="${i}">Quitar</button>
          </div>
          <p class="fav-item-text">${escapeHTML(c.text)}</p>
        </div>
      `;
    }).join('');
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (id === 'modal-players') renderPlayers();
    if (id === 'modal-favorites') renderFavoritesModal();
    if (id === 'modal-custom') {
      document.getElementById('custom-scenario').value = state.scenario;
      document.getElementById('custom-level').value = state.level;
    }
    modal.hidden = false;
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
  }

  // ===== MESH BACKGROUND =====
  function initMeshCanvas() {
    const canvas = document.getElementById('bg-mesh');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0, pts = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(34, Math.max(16, Math.floor((w * h) / 28000)));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28
      }));
    }

    function getRGB() {
      if (state.view === 'party') {
        if (state.partyGame === 'dibujo') return '56, 189, 248';
        if (state.partyGame === 'mimica') return '167, 139, 250';
        if (state.partyGame === 'frente') return '52, 211, 153';
      }
      return state.level === 'hot'
        ? '244, 63, 94'
        : state.level === 'subido'
          ? '245, 158, 11'
          : '91, 182, 190';
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const color = getRGB();
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 150) {
            ctx.strokeStyle = `rgba(${color}, ${(1 - dist / 150) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${color}, 0.35)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  // ===== EVENTS =====
  document.querySelectorAll('[data-open-game]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const game = btn.dataset.openGame;
      if (game === 'charlamos') {
        renderHomeSelectors();
        setView('charlamos-home');
        playTone(540, 0.05);
      } else {
        openPartyGame(game);
      }
    });
  });

  document.querySelectorAll('[data-go-hub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setView('hub');
      playTone(420, 0.05);
    });
  });

  document.getElementById('btn-home').addEventListener('click', () => {
    setView('hub');
    playTone(420, 0.05);
  });

  el.scenarioGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-scenario]');
    if (!btn) return;
    state.scenario = btn.dataset.scenario;
    syncTheme();
    renderHomeSelectors();
    playTone(500, 0.04);
  });

  el.homeLevelGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-level]');
    if (!btn) return;
    state.level = btn.dataset.level;
    syncTheme();
    renderHomeSelectors();
    playTone(540, 0.04);
  });

  el.playLevelSwitch.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-level]');
    if (!btn || btn.dataset.level === state.level) return;
    state.level = btn.dataset.level;
    syncTheme();
    renderHomeSelectors();
    buildDeck();
    renderCard();
    showToast(`Nivel: ${getLevel(state.level).name}`);
    playTone(state.level === 'hot' ? 680 : state.level === 'subido' ? 580 : 480, 0.06);
  });

  el.typeFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    updateFilterChips();
    buildDeck();
    renderCard();
    playTone(490, 0.04);
  });

  document.getElementById('btn-start').addEventListener('click', startCharlamos);
  document.getElementById('btn-back-home').addEventListener('click', () => {
    setView('charlamos-home');
    renderHomeSelectors();
    playTone(420, 0.05);
  });

  document.getElementById('btn-favorites').addEventListener('click', () => openModal('modal-favorites'));
  document.getElementById('btn-players').addEventListener('click', () => openModal('modal-players'));
  document.getElementById('btn-custom-open').addEventListener('click', () => openModal('modal-custom'));
  document.getElementById('btn-install-open').addEventListener('click', () => openModal('modal-install'));

  document.getElementById('btn-sound').addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    saveJSON(STORAGE_KEYS.sound, state.soundOn);
    updateSoundIcon();
    if (state.soundOn) playTone(600, 0.06);
    showToast(state.soundOn ? 'Sonido activado' : 'Sonido silenciado');
  });

  el.cardScene.addEventListener('click', (e) => {
    if (e.target.closest('.card-mini-btn')) return;
    flipCard();
  });
  el.btnCardFav.addEventListener('click', (e) => { e.stopPropagation(); toggleFavoriteCurrent(); });
  el.btnCardShare.addEventListener('click', (e) => { e.stopPropagation(); shareCurrentCard(); });
  el.btnPrev.addEventListener('click', prevCard);
  el.btnShuffle.addEventListener('click', shuffleDeck);
  el.btnNext.addEventListener('click', nextCard);

  // Party events
  el.btnTimerToggle.addEventListener('click', togglePartyTimer);
  el.btnPartyHit.addEventListener('click', () => nextPartyItem(true));
  el.btnPartySkip.addEventListener('click', () => {
    if (!state.partyStarted) {
      nextPartyItem(false);
      return;
    }
    nextPartyItem(false);
  });

  el.partyScoreboard.addEventListener('click', (e) => {
    const teamBtn = e.target.closest('[data-team]');
    if (!teamBtn) return;
    state.activeTeam = Number(teamBtn.dataset.team);
    renderPartyScores();
    renderPartyCard();
    playTone(500, 0.04);
  });

  document.getElementById('btn-score-reset').addEventListener('click', () => {
    state.partyScores = [0, 0];
    state.partySeconds = state.partyDuration;
    stopPartyTimer();
    renderPartyScores();
    showToast('Puntajes en 0');
  });

  el.partyCats.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pcat]');
    if (!btn) return;
    state.partyCat = btn.dataset.pcat;
    el.partyCats.querySelectorAll('.filter-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.pcat === state.partyCat);
    });
    buildPartyDeck();
    renderPartyCard();
    playTone(500, 0.04);
  });

  el.btnPartyHide.addEventListener('click', () => {
    state.partyHidden = !state.partyHidden;
    el.partyCard.classList.toggle('is-hidden', state.partyHidden);
  });

  el.btnPartyGyro.addEventListener('click', toggleGyro);

  el.btnPartyCanvasToggle.addEventListener('click', () => {
    state.drawOpen = !state.drawOpen;
    el.drawPadWrap.hidden = !state.drawOpen;
    if (state.drawOpen) setTimeout(resizeCanvas, 20);
  });

  document.getElementById('btn-draw-clear').addEventListener('click', clearCanvas);
  document.querySelectorAll('.color-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      state.drawColor = dot.dataset.color;
    });
  });

  el.drawCanvas.addEventListener('mousedown', startDraw);
  el.drawCanvas.addEventListener('mousemove', moveDraw);
  window.addEventListener('mouseup', endDraw);
  el.drawCanvas.addEventListener('touchstart', startDraw, { passive: true });
  el.drawCanvas.addEventListener('touchmove', moveDraw, { passive: false });
  window.addEventListener('touchend', endDraw);

  // Touch swipe for ¿Charlamos?
  let touchStartX = 0;
  let touchStartY = 0;
  el.cardScene.addEventListener('touchstart', (e) => {
    const t = e.changedTouches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
  }, { passive: true });
  el.cardScene.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) nextCard();
      else prevCard();
    }
  }, { passive: true });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (state.view !== 'charlamos-play') return;
    if (document.querySelector('.modal-backdrop:not([hidden])')) return;
    if (e.key === 'ArrowRight') nextCard();
    else if (e.key === 'ArrowLeft') prevCard();
    else if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement.tagName !== 'BUTTON') {
        e.preventDefault();
        flipCard();
      }
    } else if (e.key.toLowerCase() === 'f') {
      toggleFavoriteCurrent();
    }
  });

  // Modals
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  el.playerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = el.playerInput.value.trim();
    if (!raw) return;
    state.players.push(...raw.split(',').map((n) => n.trim()).filter(Boolean));
    el.playerInput.value = '';
    saveJSON(STORAGE_KEYS.players, state.players);
    renderPlayers();
    if (state.view === 'charlamos-play') renderCard();
  });

  el.playerList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-player]');
    if (!btn) return;
    state.players.splice(Number(btn.dataset.removePlayer), 1);
    saveJSON(STORAGE_KEYS.players, state.players);
    renderPlayers();
    if (state.view === 'charlamos-play') renderCard();
  });

  document.getElementById('btn-clear-players').addEventListener('click', () => {
    state.players = [];
    saveJSON(STORAGE_KEYS.players, state.players);
    renderPlayers();
    if (state.view === 'charlamos-play') renderCard();
  });

  el.favList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-fav]');
    if (!btn) return;
    state.favorites.splice(Number(btn.dataset.removeFav), 1);
    saveJSON(STORAGE_KEYS.favorites, state.favorites);
    updateFavBadge();
    renderFavoritesModal();
    if (state.view === 'charlamos-play') renderCard();
  });

  el.customForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const scenario = document.getElementById('custom-scenario').value;
    const level = document.getElementById('custom-level').value;
    const type = document.getElementById('custom-type').value;
    const text = document.getElementById('custom-text').value.trim();
    if (!text) return;
    state.customCards.push({ scenario, level, type, text, custom: true });
    saveJSON(STORAGE_KEYS.custom, state.customCards);
    document.getElementById('custom-text').value = '';
    closeModal('modal-custom');
    showToast('Carta propia guardada');
    if (state.view === 'charlamos-play' && state.scenario === scenario && state.level === level) {
      buildDeck();
      renderCard();
    }
  });

  // Service worker
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Init
  updateFavBadge();
  updateSoundIcon();
  renderHomeSelectors();
  initMeshCanvas();
  setView('hub');
})();
