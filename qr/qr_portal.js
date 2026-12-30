(() => {
  'use strict';

  const I18N = {
    es: {
      statusInit: 'DECODIFICANDO ENLACE NEURAL...',
      statusDone: 'ACCESO VERIFICADO · BIENVENIDO',
      skip: 'Saltar ▸',
      pill: 'CONEXIÓN ACTIVA · 24/7',
      tagline: 'Ingeniería de Software, Inteligencia Artificial & Automatización 24/7',
      waTitle: 'Escribir por WhatsApp',
      waSub: 'Contacto directo · +34 604 889 057',
      waHref: 'https://wa.me/34604889057?text=Hola%2C%20acabo%20de%20escanear%20el%20c%C3%B3digo%20QR%20de%20Technology%20Solutions%20%26%20Software%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n.',
      webTitle: 'Entrar a la Página Web',
      webSub: 'www.technologysolutionssoftware.com',
      webHref: 'https://www.technologysolutionssoftware.com/',
      replay: 'Repetir efecto de código',
      langBtn: 'ES | EN'
    },
    en: {
      statusInit: 'DECODING NEURAL LINK...',
      statusDone: 'ACCESS GRANTED · WELCOME',
      skip: 'Skip ▸',
      pill: 'LIVE ACCESS · 24/7',
      tagline: 'Software Engineering, Artificial Intelligence & 24/7 Automation',
      waTitle: 'Message on WhatsApp',
      waSub: 'Direct line · +34 604 889 057',
      waHref: 'https://wa.me/34604889057?text=Hi%2C%20I%20just%20scanned%20the%20Technology%20Solutions%20%26%20Software%20QR%20code%20and%20would%20like%20more%20information.',
      webTitle: 'Open Official Website',
      webSub: 'www.technologysolutionssoftware.com',
      webHref: 'https://www.technologysolutionssoftware.com/?lang=en',
      replay: 'Replay code rain intro',
      langBtn: 'EN | ES'
    }
  };

  function detectLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (q === 'en' || q === 'es') return q;
    const nav = (navigator.language || 'es').toLowerCase();
    return nav.startsWith('es') ? 'es' : 'en';
  }

  let lang = detectLang();

  const el = {
    canvas: document.getElementById('codeRain'),
    intro: document.getElementById('introOverlay'),
    stage: document.getElementById('contactStage'),
    termStatus: document.getElementById('termStatus'),
    termBrand: document.getElementById('termBrand'),
    termHex: document.getElementById('termHex'),
    termPct: document.getElementById('termPct'),
    progressFill: document.getElementById('progressFill'),
    btnSkip: document.getElementById('btnSkip'),
    btnReplay: document.getElementById('btnReplay'),
    btnLang: document.getElementById('btnLang'),
    tPill: document.getElementById('tPill'),
    tTagline: document.getElementById('tTagline'),
    tWaTitle: document.getElementById('tWaTitle'),
    tWaSub: document.getElementById('tWaSub'),
    btnWhatsapp: document.getElementById('btnWhatsapp'),
    tWebTitle: document.getElementById('tWebTitle'),
    tWebSub: document.getElementById('tWebSub'),
    btnWebsite: document.getElementById('btnWebsite'),
    tReplay: document.getElementById('tReplay')
  };

  function applyLang() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    el.btnLang.textContent = t.langBtn;
    el.btnSkip.textContent = t.skip;
    el.tPill.textContent = t.pill;
    el.tTagline.textContent = t.tagline;
    el.tWaTitle.textContent = t.waTitle;
    el.tWaSub.textContent = t.waSub;
    el.btnWhatsapp.href = t.waHref;
    el.tWebTitle.textContent = t.webTitle;
    el.tWebSub.textContent = t.webSub;
    el.btnWebsite.href = t.webHref;
    el.tReplay.textContent = t.replay;
  }

  /* ==================== 60 FPS PROGRAMMING CODE RAIN ENGINE ==================== */
  const ctx = el.canvas.getContext('2d');
  const GLYPHS = '01011001ABCDEF0123456789{}[]<>/\\$#=>fn()AI';
  let width = 0;
  let height = 0;
  let fontSize = 15;
  let columns = 0;
  let drops = [];
  let speeds = [];
  let tints = [];
  let ambientMode = false;

  function stepRainFrame() {
    ctx.fillStyle = ambientMode ? 'rgba(2, 6, 18, 0.13)' : 'rgba(2, 6, 18, 0.10)';
    ctx.fillRect(0, 0, width, height);

    ctx.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

    for (let i = 0; i < columns; i++) {
      const ch = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      if (y > -fontSize && y < height + fontSize) {
        // Bright neon head character
        ctx.fillStyle = '#f0ffff';
        ctx.fillText(ch, x, y);

        // Luminous trailing glyphs in electric cyan / matrix emerald / plasma blue
        const trailCh = GLYPHS[(Math.random() * GLYPHS.length) | 0];
        const tIdx = tints[i];
        if (tIdx === 0) ctx.fillStyle = '#00ffbb';
        else if (tIdx === 1) ctx.fillStyle = '#00e5ff';
        else ctx.fillStyle = '#38bdf8';
        ctx.fillText(trailCh, x, y - fontSize);
      }

      drops[i] += ambientMode ? speeds[i] * 0.45 : speeds[i];
      if (y > height && Math.random() > 0.94) {
        drops[i] = -Math.random() * 6;
        speeds[i] = 0.65 + Math.random() * 1.25;
      }
    }
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    el.canvas.width = Math.floor(width * dpr);
    el.canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    fontSize = width < 480 ? 15 : 17;
    columns = Math.ceil(width / fontSize);
    const maxRows = Math.ceil(height / fontSize);
    drops = new Array(columns);
    speeds = new Array(columns);
    tints = new Array(columns);
    for (let i = 0; i < columns; i++) {
      // Pre-distribute across full viewport height so code rain is INSTANTLY lush on frame 0
      drops[i] = Math.random() * maxRows;
      speeds[i] = 0.65 + Math.random() * 1.25;
      tints[i] = i % 3;
    }
    ctx.fillStyle = '#020612';
    ctx.fillRect(0, 0, width, height);
    // Warm up 16 frames immediately so lush glowing trails are visible from millisecond 0!
    for (let w = 0; w < 16; w++) {
      stepRainFrame();
    }
  }

  let lastFrame = 0;
  function drawRain(ts) {
    requestAnimationFrame(drawRain);
    const interval = ambientMode ? 48 : 28;
    if (ts - lastFrame < interval) return;
    lastFrame = ts;
    stepRainFrame();
  }

  /* ==================== INTRO SEQUENCE (2.3s DECODER -> CARD REVEAL) ==================== */
  const TARGET_BRAND = 'TECHNOLOGY SOLUTIONS & SOFTWARE';
  const SCRAMBLE_SET = '01ABCDEF#$%<>[]{}/';
  let introInterval = null;
  let revealTimeout = null;

  function showCard(instant = false) {
    if (introInterval) {
      clearInterval(introInterval);
      introInterval = null;
    }
    if (revealTimeout) {
      clearTimeout(revealTimeout);
      revealTimeout = null;
    }
    ambientMode = true;
    document.body.classList.remove('phase-intro');
    document.body.classList.add('phase-ready');
    if (instant) document.body.classList.add('phase-ready-instant');
    el.stage.setAttribute('aria-hidden', 'false');
    el.intro.setAttribute('aria-hidden', 'true');
  }

  function runIntro() {
    if (introInterval) clearInterval(introInterval);
    if (revealTimeout) clearTimeout(revealTimeout);
    ambientMode = false;
    document.body.classList.remove('phase-ready', 'phase-ready-instant');
    document.body.classList.add('phase-intro');
    el.stage.setAttribute('aria-hidden', 'true');
    el.intro.setAttribute('aria-hidden', 'false');

    const durationMs = 2250;
    const startMs = Date.now();
    const hexCodes = ['0x4A · INIT_CORE', '0x7F · NEURAL_NET', '0xC2 · SSL_VERIFIED', '0xFF · LINK_READY'];

    function tick() {
      const elapsed = Date.now() - startMs;
      const pct = Math.min(1, elapsed / durationMs);
      const pctInt = Math.round(pct * 100);

      el.progressFill.style.width = `${pctInt}%`;
      el.termPct.textContent = `${pctInt}%`;
      el.termHex.textContent = hexCodes[Math.min(hexCodes.length - 1, Math.floor(pct * hexCodes.length))];

      const lockedCount = Math.floor(pct * TARGET_BRAND.length);
      let decoded = '';
      for (let i = 0; i < TARGET_BRAND.length; i++) {
        if (TARGET_BRAND[i] === ' ') {
          decoded += ' ';
        } else if (i < lockedCount) {
          decoded += TARGET_BRAND[i];
        } else {
          decoded += SCRAMBLE_SET[(Math.random() * SCRAMBLE_SET.length) | 0];
        }
      }
      el.termBrand.textContent = decoded;
      el.termStatus.textContent = pct >= 0.9 ? I18N[lang].statusDone : I18N[lang].statusInit;

      if (pct >= 1) {
        clearInterval(introInterval);
        introInterval = null;
        el.termBrand.textContent = TARGET_BRAND;
        revealTimeout = setTimeout(showCard, 220);
      }
    }

    tick();
    introInterval = setInterval(tick, 35);
    // Hard failsafe guarantee even under aggressive mobile battery throttling
    revealTimeout = setTimeout(showCard, durationMs + 350);
  }

  /* ==================== EVENTS & INIT ==================== */
  el.btnSkip.addEventListener('click', showCard);
  el.btnReplay.addEventListener('click', runIntro);
  el.btnLang.addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    applyLang();
  });

  window.addEventListener('resize', resizeCanvas, { passive: true });

  applyLang();
  resizeCanvas();
  requestAnimationFrame(drawRain);

  // Allow instant card test via ?phase=ready if needed; normal scans always run full rain intro
  const qs = new URLSearchParams(window.location.search);
  if (qs.get('phase') === 'ready') {
    showCard(true);
  } else {
    runIntro();
  }
})();
