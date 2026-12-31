/* ==========================================================================
   TSS-Bot — Autonomous Interactive Cyber-Mascot for Technology Solutions & Software
   100% Original Vanilla JS | Strict CSP Safe | Bilingual ES/EN | Mobile-Safe
   ========================================================================== */

(() => {
  'use strict';

  if (window.__TSS_BOT_INIT__) return;
  window.__TSS_BOT_INIT__ = true;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const STORAGE_KEY = 'tss_bot_minimized';

  const TRAIL_GLYPHS = ['01', '<>', 'AI', '=>', '{}', '24/7', 'fn()', 'API', '10'];

  const COPY = {
    es: {
      wave: ['¡Hola! Soy TSS-Bot 👋', 'Tócame si quieres un atajo ⚡', '¡Listo para automatizar 24/7!'],
      tightrope: ['Equilibrio sobre el titular…', '¡Caminando por la arquitectura!'],
      polish: ['¡Pulido y listo! Prueba este botón ✨', 'Dejando brillante este acceso…'],
      wordBorrow: (w) => `Me llevo «${w}» un segundo…`,
      wordReturn: (w) => `¡«${w}» de vuelta en su sitio!`,
      scan: ['Escaneando módulos 24/7…', 'Verificando rendimiento… ⚡'],
      sleep: ['Modo reposo… zzz', 'Recargando núcleo… zzz'],
      click: ['¡Atajo listo! ¿Por dónde empezamos? ⚡', '¡Voltereta cuántica! Elige tu acceso 🚀'],
      hideTitle: 'Ocultar a TSS-Bot',
      dockLabel: 'TSS-Bot',
      wakeMsg: '¡De vuelta en acción! ⚡',
      menuTitle: 'TSS-Bot · Guía 24/7',
      btnConfig: '⚡ Configurar mi proyecto',
      btnDemos: '🧊 Ver Demos 3D & Apps',
      btnWa: '💬 Hablar por WhatsApp 24/7',
      btnHide: 'Ocultar robot',
      waText: 'Hola, vengo desde TSS-Bot en technologysolutionssoftware.com y me gustaría consultar un proyecto.'
    },
    en: {
      wave: ['Hi! I am TSS-Bot 👋', 'Tap me for a quick shortcut ⚡', 'Online 24/7 for your project!'],
      tightrope: ['Tightrope on the heading…', 'Walking the architecture!'],
      polish: ['Polished & shiny! Try this button ✨', 'Buffing this button for you…'],
      wordBorrow: (w) => `Borrowing "${w}" for a sec…`,
      wordReturn: (w) => `"${w}" safely back in place!`,
      scan: ['Scanning 24/7 modules…', 'Checking live telemetry… ⚡'],
      sleep: ['Power saving… zzz', 'Recharging core… zzz'],
      click: ['Shortcut ready! Where shall we go? ⚡', 'Quantum flip! Pick an action 🚀'],
      hideTitle: 'Hide TSS-Bot',
      dockLabel: 'TSS-Bot',
      wakeMsg: 'Back in action! ⚡',
      menuTitle: 'TSS-Bot · 24/7 Guide',
      btnConfig: '⚡ Configure my project',
      btnDemos: '🧊 Live 3D & AI Demos',
      btnWa: '💬 Direct WhatsApp 24/7',
      btnHide: 'Hide robot',
      waText: 'Hi, I am reaching out from TSS-Bot on technologysolutionssoftware.com and would like to discuss a project.'
    }
  };

  const getLang = () => (window.TSS_LANG === 'en' || document.documentElement.lang === 'en') ? 'en' : 'es';
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  function elSvg(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    if (parent) parent.appendChild(node);
    return node;
  }

  function buildRobotSvg() {
    const svg = elSvg('svg', { viewBox: '0 0 52 60', class: 'tss-bot-svg', 'aria-hidden': 'true' });

    const defs = elSvg('defs', {}, svg);
    const grad = elSvg('linearGradient', { id: 'tssBotScanGrad', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
    elSvg('stop', { offset: '0%', 'stop-color': '#22d3ee', 'stop-opacity': '0.58' }, grad);
    elSvg('stop', { offset: '100%', 'stop-color': '#00ffbb', 'stop-opacity': '0' }, grad);

    // Holographic scan beam (hidden unless state-scan)
    elSvg('polygon', { points: '18,26 34,26 48,66 4,66', class: 'bot-scan-beam' }, svg);

    // Hover thruster flames (visible during parabolic jump)
    elSvg('path', { d: 'M16,52 L19,60 L22,52 Z', class: 'bot-jet' }, svg);
    elSvg('path', { d: 'M30,52 L33,60 L36,52 Z', class: 'bot-jet' }, svg);

    // Feet
    elSvg('rect', { x: 14, y: 47, width: 9, height: 6, rx: 3, class: 'bot-foot' }, svg);
    elSvg('rect', { x: 29, y: 47, width: 9, height: 6, rx: 3, class: 'bot-foot' }, svg);

    // Articulated arms
    elSvg('rect', { x: 4, y: 31, width: 7, height: 13, rx: 3.5, class: 'bot-arm bot-arm-l' }, svg);
    elSvg('rect', { x: 41, y: 31, width: 7, height: 13, rx: 3.5, class: 'bot-arm bot-arm-r' }, svg);

    // Torso
    elSvg('rect', { x: 12, y: 30, width: 28, height: 19, rx: 7, class: 'bot-shell' }, svg);
    elSvg('rect', { x: 16, y: 34, width: 20, height: 11, rx: 4, class: 'bot-shell-inner' }, svg);
    // Chest quantum core emblem
    elSvg('polygon', { points: '26,35.8 30.2,39.5 26,43.2 21.8,39.5', class: 'bot-accent' }, svg);

    // Antenna + glowing quantum orb
    elSvg('line', { x1: 26, y1: 11, x2: 26, y2: 5.5, stroke: '#38bdf8', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
    elSvg('ellipse', { cx: 26, cy: 5, rx: 7, ry: 2.3, fill: 'none', stroke: '#00ffbb', 'stroke-width': 1.1, opacity: '0.78' }, svg);
    elSvg('circle', { cx: 26, cy: 4.8, r: 2.9, class: 'bot-orb' }, svg);

    // Head shell + dark glass visor
    elSvg('rect', { x: 8, y: 10, width: 36, height: 22, rx: 10, class: 'bot-shell' }, svg);
    elSvg('rect', { x: 12, y: 14, width: 28, height: 14, rx: 6.5, class: 'bot-visor' }, svg);

    // Eyes: normal
    const gNorm = elSvg('g', { class: 'bot-eyes-normal' }, svg);
    elSvg('rect', { x: 17.2, y: 17.8, width: 5.2, height: 6.6, rx: 2.6, class: 'bot-eye' }, gNorm);
    elSvg('rect', { x: 29.6, y: 17.8, width: 5.2, height: 6.6, rx: 2.6, class: 'bot-eye' }, gNorm);
    elSvg('circle', { cx: 19, cy: 19.6, r: 1.1, fill: '#ffffff' }, gNorm);
    elSvg('circle', { cx: 31.4, cy: 19.6, r: 1.1, fill: '#ffffff' }, gNorm);

    // Eyes: happy (^ ^)
    const gHappy = elSvg('g', { class: 'bot-eyes-happy' }, svg);
    elSvg('path', { d: 'M16.5,22 Q19.8,17.2 23,22', class: 'bot-eye-stroke' }, gHappy);
    elSvg('path', { d: 'M29,22 Q32.2,17.2 35.5,22', class: 'bot-eye-stroke' }, gHappy);

    // Eyes: curious (big + focused)
    const gCur = elSvg('g', { class: 'bot-eyes-curious' }, svg);
    elSvg('circle', { cx: 19.8, cy: 21, r: 3.6, class: 'bot-eye' }, gCur);
    elSvg('circle', { cx: 32.2, cy: 21, r: 2.2, class: 'bot-eye' }, gCur);
    elSvg('circle', { cx: 19, cy: 19.8, r: 1.1, fill: '#ffffff' }, gCur);

    // Eyes: excited (emerald stars)
    const gExc = elSvg('g', { class: 'bot-eyes-excited' }, svg);
    elSvg('circle', { cx: 19.8, cy: 21, r: 3.4, fill: '#00ffbb' }, gExc);
    elSvg('circle', { cx: 32.2, cy: 21, r: 3.4, fill: '#00ffbb' }, gExc);
    elSvg('circle', { cx: 19.8, cy: 21, r: 1.2, fill: '#ffffff' }, gExc);
    elSvg('circle', { cx: 32.2, cy: 21, r: 1.2, fill: '#ffffff' }, gExc);

    // Eyes: sleep (- -)
    const gSleep = elSvg('g', { class: 'bot-eyes-sleep' }, svg);
    elSvg('line', { x1: 16.5, y1: 21.5, x2: 23, y2: 21.5, class: 'bot-eye-stroke' }, gSleep);
    elSvg('line', { x1: 29, y1: 21.5, x2: 35.5, y2: 21.5, class: 'bot-eye-stroke' }, gSleep);

    return svg;
  }

  function initBot() {
    if (!document.body) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stage = document.createElement('div');
    stage.id = 'tssBotStage';
    stage.className = 'tss-bot-stage';

    const actor = document.createElement('div');
    actor.id = 'tssBotActor';
    actor.className = 'tss-bot-actor state-idle';
    actor.setAttribute('role', 'button');
    actor.setAttribute('tabindex', '0');
    actor.setAttribute('aria-label', 'TSS-Bot');
    actor.dataset.mood = 'normal';

    const shadow = document.createElement('div');
    shadow.className = 'tss-bot-shadow';

    const bodyWrap = document.createElement('div');
    bodyWrap.className = 'tss-bot-body-wrap';
    bodyWrap.appendChild(buildRobotSvg());

    const zzz = document.createElement('span');
    zzz.className = 'tss-bot-zzz';
    zzz.textContent = 'zZz';

    const bubble = document.createElement('div');
    bubble.className = 'tss-bot-bubble';
    bubble.setAttribute('aria-live', 'polite');

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'tss-bot-close';
    closeBtn.textContent = '−';
    closeBtn.setAttribute('aria-label', COPY[getLang()].hideTitle);
    closeBtn.title = COPY[getLang()].hideTitle;

    // Quick-Guide Action Menu
    const menu = document.createElement('div');
    menu.id = 'tssBotMenu';
    menu.className = 'tss-bot-menu';
    menu.setAttribute('role', 'dialog');
    menu.setAttribute('aria-label', 'TSS-Bot Menu');

    const menuHead = document.createElement('div');
    menuHead.className = 'tss-bot-menu-head';
    const menuTitle = document.createElement('span');
    menuTitle.className = 'tss-bot-menu-title';
    const menuX = document.createElement('button');
    menuX.type = 'button';
    menuX.className = 'tss-bot-menu-x';
    menuX.textContent = '✕';
    menuX.setAttribute('aria-label', 'Close');
    menuHead.append(menuTitle, menuX);

    const menuList = document.createElement('div');
    menuList.className = 'tss-bot-menu-list';

    const btnConfig = document.createElement('button');
    btnConfig.type = 'button';
    btnConfig.className = 'tss-bot-menu-btn';

    const btnDemos = document.createElement('button');
    btnDemos.type = 'button';
    btnDemos.className = 'tss-bot-menu-btn';

    const btnWa = document.createElement('a');
    btnWa.className = 'tss-bot-menu-btn is-wa';
    btnWa.target = '_blank';
    btnWa.rel = 'noopener noreferrer';

    menuList.append(btnConfig, btnDemos, btnWa);

    const menuFoot = document.createElement('div');
    menuFoot.className = 'tss-bot-menu-foot';
    const btnHideMenu = document.createElement('button');
    btnHideMenu.type = 'button';
    btnHideMenu.className = 'tss-bot-menu-hide';
    menuFoot.appendChild(btnHideMenu);

    menu.append(menuHead, menuList, menuFoot);

    actor.append(shadow, bodyWrap, zzz, bubble, menu, closeBtn);
    stage.appendChild(actor);

    const dock = document.createElement('button');
    dock.type = 'button';
    dock.id = 'tssBotDock';
    dock.className = 'tss-bot-dock is-hidden';
    const dockDot = document.createElement('span');
    dockDot.className = 'tss-bot-dock-dot';
    const dockTxt = document.createElement('span');
    dockTxt.textContent = 'TSS-Bot';
    dock.append(dockDot, dockTxt);
    stage.appendChild(dock);

    document.body.appendChild(stage);

    // State
    const getDims = () => ({
      vw: window.innerWidth,
      vh: window.innerHeight,
      w: window.innerWidth <= 640 ? 44 : 52,
      h: window.innerWidth <= 640 ? 52 : 60,
      topSafe: 76,
      botSafe: 22
    });

    const d0 = getDims();
    let posX = clamp(d0.vw - d0.w - 28, 20, d0.vw - d0.w - 18);
    let posY = clamp(Math.round(d0.vh * 0.24), d0.topSafe, d0.vh - d0.h - d0.botSafe);
    let minimized = false;
    try { minimized = sessionStorage.getItem(STORAGE_KEY) === '1'; } catch (_) {}

    let busy = false;
    let menuOpen = false;
    let actionToken = 0;
    let activeGhostRestore = null;
    let bubbleTimer = null;
    let nextTimer = null;
    let lastInteraction = Date.now();
    let lastAction = '';
    let trailSeq = 0;

    function refreshMenuCopy() {
      const c = COPY[getLang()];
      menuTitle.textContent = c.menuTitle;
      btnConfig.textContent = c.btnConfig;
      btnDemos.textContent = c.btnDemos;
      btnWa.textContent = c.btnWa;
      btnWa.href = 'https://wa.me/34604889057?text=' + encodeURIComponent(c.waText);
      btnHideMenu.textContent = c.btnHide;
      closeBtn.setAttribute('aria-label', c.hideTitle);
      closeBtn.title = c.hideTitle;
    }
    refreshMenuCopy();

    function positionMenu() {
      const d = getDims();
      menu.classList.remove('align-left', 'align-right', 'place-below');
      if (posX < 130) menu.classList.add('align-left');
      else if (posX > d.vw - 185) menu.classList.add('align-right');
      if (posY < 260) menu.classList.add('place-below');
    }

    function openMenu() {
      refreshMenuCopy();
      positionMenu();
      hideBubble();
      menuOpen = true;
      menu.classList.add('is-open');
    }

    function closeMenu() {
      if (!menuOpen) return;
      menuOpen = false;
      menu.classList.remove('is-open');
    }

    function spawnTrailBit(cx, cy, dirX) {
      trailSeq++;
      const isGlyph = trailSeq % 2 === 0;
      const isEmerald = trailSeq % 3 === 0;
      const node = document.createElement('span');
      if (isGlyph) {
        node.className = 'tss-bot-trail-glyph' + (isEmerald ? ' is-emerald' : '');
        node.textContent = TRAIL_GLYPHS[trailSeq % TRAIL_GLYPHS.length];
      } else {
        node.className = 'tss-bot-trail-orb' + (isEmerald ? ' is-emerald' : '');
      }
      node.style.left = `${Math.round(cx + (Math.random() - 0.5) * 6)}px`;
      node.style.top = `${Math.round(cy + (Math.random() - 0.5) * 6)}px`;
      node.style.setProperty('--tx', `${Math.round(-dirX * (8 + Math.random() * 10))}px`);
      node.style.setProperty('--ty', `${Math.round(6 + Math.random() * 10)}px`);
      stage.appendChild(node);
      setTimeout(() => node.remove(), isGlyph ? 600 : 540);
    }

    function setPos(x, y, tiltDeg = 0, liftH = 0, scaleX = 1, scaleY = 1) {
      const d = getDims();
      posX = clamp(x, 12, d.vw - d.w - 12);
      posY = clamp(y, d.topSafe, d.vh - d.h - d.botSafe);
      actor.style.transform = `translate3d(${Math.round(posX)}px, ${Math.round(posY)}px, 0)`;
      if (liftH > 0 || tiltDeg !== 0 || scaleX !== 1 || scaleY !== 1) {
        bodyWrap.style.transform = `translate3d(0, ${-Math.round(liftH)}px, 0) rotate(${tiltDeg.toFixed(1)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      } else {
        bodyWrap.style.transform = '';
      }
      const sScale = clamp(1 - liftH / 160, 0.42, 1);
      const sOp = clamp(0.65 - liftH / 220, 0.16, 0.65);
      shadow.style.transform = `scale(${sScale.toFixed(2)})`;
      shadow.style.opacity = sOp.toFixed(2);
    }

    function setState(st, mood = 'normal') {
      actor.classList.remove('state-idle', 'state-walk', 'state-jump', 'state-wave', 'state-carry', 'state-polish', 'state-scan', 'state-flip', 'state-sleep');
      actor.classList.add(`state-${st}`);
      actor.dataset.mood = mood;
    }

    function showBubble(text, ms = 2700, forceBelow = false) {
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubble.textContent = text;
      const d = getDims();
      bubble.classList.remove('align-left', 'align-right', 'place-below');
      if (posX < 120) bubble.classList.add('align-left');
      else if (posX > d.vw - 170) bubble.classList.add('align-right');
      if (forceBelow || posY < 138) bubble.classList.add('place-below');
      bubble.classList.add('is-visible');
      bubbleTimer = setTimeout(() => bubble.classList.remove('is-visible'), ms);
    }

    function hideBubble() {
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubble.classList.remove('is-visible');
    }

    function spawnSparks(cx, cy, count = 6) {
      for (let i = 0; i < count; i++) {
        const sp = document.createElement('span');
        sp.className = 'tss-bot-spark' + (i % 2 === 0 ? '' : ' is-emerald');
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const dist = 16 + Math.random() * 24;
        sp.style.left = `${Math.round(cx)}px`;
        sp.style.top = `${Math.round(cy)}px`;
        sp.style.setProperty('--dx', `${Math.round(Math.cos(ang) * dist)}px`);
        sp.style.setProperty('--dy', `${Math.round(Math.sin(ang) * dist - 8)}px`);
        stage.appendChild(sp);
        setTimeout(() => sp.remove(), 620);
      }
    }

    function cleanupWordGhost() {
      if (activeGhostRestore) {
        const fn = activeGhostRestore;
        activeGhostRestore = null;
        fn(true);
      }
    }

    function isModalOpen() {
      const modals = document.querySelectorAll('.modal-backdrop, .img-lightbox');
      for (const m of modals) {
        if (!m.classList.contains('hidden')) return true;
      }
      return false;
    }

    function syncVisibility() {
      const paused = minimized || isModalOpen() || document.hidden;
      actor.classList.toggle('is-paused', paused);
      dock.classList.toggle('is-hidden', !minimized || isModalOpen());
      if (paused) {
        cleanupWordGhost();
        hideBubble();
        closeMenu();
      }
    }

    const wait = (ms, tok) => new Promise((res) => setTimeout(() => res(tok === actionToken && !minimized), ms));

    function jumpTo(tx, ty, tok, durationMs = 680) {
      return new Promise((resolve) => {
        const d = getDims();
        const startX = posX;
        const startY = posY;
        const endX = clamp(tx, 14, d.vw - d.w - 14);
        const endY = clamp(ty, d.topSafe, d.vh - d.h - d.botSafe);
        const dist = Math.hypot(endX - startX, endY - startY);
        const dur = clamp(Math.round(durationMs + dist * 0.45), 520, 1150);
        const arcH = clamp(34 + dist * 0.14, 34, 96);
        const dir = endX >= startX ? 1 : -1;

        setState('jump', 'excited');
        spawnSparks(startX + d.w / 2, startY + d.h - 4, 4);
        const t0 = performance.now();
        let lastTrail = t0;

        function step(now) {
          if (tok !== actionToken || minimized || isModalOpen() || menuOpen) {
            setPos(posX, posY, 0, 0, 1, 1);
            setState('idle', 'normal');
            resolve(false);
            return;
          }
          const p = Math.min(1, (now - t0) / dur);
          // Smooth ease-in-out horizontal/vertical trajectory
          const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          const curX = startX + (endX - startX) * ease;
          const curY = startY + (endY - startY) * ease;
          const lift = Math.sin(p * Math.PI) * arcH;
          const tilt = Math.sin(p * Math.PI) * 14 * dir;
          // Squash on takeoff/landing, slight stretch mid-air
          let sx = 1, sy = 1;
          if (p < 0.12) { sx = 1.12; sy = 0.88; }
          else if (p > 0.90) { sx = 1.15; sy = 0.86; }
          else { sx = 0.95; sy = 1.06; }

          setPos(curX, curY, tilt, lift, sx, sy);

          // Aerodynamic neon plasma + micro-code trail during flight!
          if (p > 0.08 && p < 0.92 && now - lastTrail >= 42) {
            lastTrail = now;
            spawnTrailBit(curX + d.w / 2, curY - lift + d.h - 10, dir);
          }

          if (p < 1) {
            requestAnimationFrame(step);
          } else {
            setPos(endX, endY, 0, 0, 1, 1);
            setState('idle', 'normal');
            spawnSparks(endX + d.w / 2, endY + d.h - 4, 5);
            resolve(true);
          }
        }
        requestAnimationFrame(step);
      });
    }

    function walkSegment(tx, ty, tok, durationMs = 1500) {
      return new Promise((resolve) => {
        const d = getDims();
        const startX = posX;
        const startY = posY;
        const endX = clamp(tx, 14, d.vw - d.w - 14);
        const endY = clamp(ty, d.topSafe, d.vh - d.h - d.botSafe);
        setState('walk', 'curious');
        const t0 = performance.now();

        function step(now) {
          if (tok !== actionToken || minimized || isModalOpen()) {
            setPos(posX, posY, 0, 0, 1, 1);
            setState('idle', 'normal');
            resolve(false);
            return;
          }
          const p = Math.min(1, (now - t0) / durationMs);
          setPos(startX + (endX - startX) * p, startY + (endY - startY) * p, 0, 0, 1, 1);
          if (p < 1) requestAnimationFrame(step);
          else {
            setState('idle', 'normal');
            resolve(true);
          }
        }
        requestAnimationFrame(step);
      });
    }

    function getVisibleTargets(selector) {
      const d = getDims();
      const out = [];
      const nodes = document.querySelectorAll(selector);
      for (const el of nodes) {
        if (el.closest('.hidden, .modal-backdrop, .img-lightbox, #tssBotStage')) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 40 || r.height < 16) continue;
        if (r.top < d.topSafe + 10 || r.bottom > d.vh - 30) continue;
        if (r.left < 0 || r.right > d.vw) continue;
        const cs = window.getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.3) continue;
        out.push({ el, r });
      }
      return out;
    }

    function findBorrowableWord() {
      const d = getDims();
      const roots = getVisibleTargets('.hero-lead, main p, h2, h3, .section-sub');
      if (!roots.length) return null;
      const picked = pick(roots).el;
      const walker = document.createTreeWalker(picked, NodeFilter.SHOW_TEXT);
      const candidates = [];
      let node;
      while ((node = walker.nextNode())) {
        if (!node.nodeValue || node.nodeValue.trim().length < 4) continue;
        const re = /[A-Za-zÁÉÍÓÚáéíóúÑñ0-9]{4,14}/g;
        let m;
        while ((m = re.exec(node.nodeValue)) !== null) {
          const range = document.createRange();
          try {
            range.setStart(node, m.index);
            range.setEnd(node, m.index + m[0].length);
          } catch (_) { continue; }
          const rect = range.getBoundingClientRect();
          if (rect.width > 18 && rect.height > 10 && rect.top > d.topSafe + 24 && rect.bottom < d.vh - 80 && rect.left > 16 && rect.right < d.vw - 16) {
            candidates.push({ node, start: m.index, end: m.index + m[0].length, word: m[0], rect, parentEl: picked });
          }
          if (candidates.length >= 16) break;
        }
        if (candidates.length >= 16) break;
      }
      return candidates.length ? pick(candidates) : null;
    }

    async function doTightrope(tok) {
      const targets = getVisibleTargets('h1, h2, h3');
      if (!targets.length) return doWave(tok);
      const { r } = pick(targets);
      const d = getDims();
      const startX = clamp(r.left + 8, 16, d.vw - d.w - 16);
      const endX = clamp(Math.min(r.right - d.w, startX + 180), 16, d.vw - d.w - 16);
      const y = clamp(r.top - d.h + 8, d.topSafe, d.vh - d.h - d.botSafe);

      if (!(await jumpTo(startX, y, tok))) return;
      showBubble(pick(COPY[getLang()].tightrope), 2300);
      await walkSegment(endX, y, tok, 1650);
    }

    async function doPolishButton(tok) {
      const btns = getVisibleTargets('main .btn, .hub-tab, .cta-btn');
      if (!btns.length) return doWave(tok);
      const { r } = pick(btns);
      const d = getDims();
      const tx = clamp(r.left + r.width / 2 - d.w / 2, 16, d.vw - d.w - 16);
      const ty = clamp(r.top - d.h + 6, d.topSafe, d.vh - d.h - d.botSafe);

      if (!(await jumpTo(tx, ty, tok))) return;
      setState('polish', 'happy');
      showBubble(pick(COPY[getLang()].polish), 2600);
      for (let i = 0; i < 3; i++) {
        spawnSparks(r.left + r.width * (0.25 + i * 0.25), r.top + 6, 4);
        if (!(await wait(520, tok))) return;
      }
      setState('idle', 'normal');
    }

    async function doWordBorrow(tok) {
      const item = findBorrowableWord();
      if (!item) return doScan(tok);
      const d = getDims();
      const tx = clamp(item.rect.left + item.rect.width / 2 - d.w / 2, 16, d.vw - d.w - 16);
      const ty = clamp(item.rect.top - d.h + 6, d.topSafe, d.vh - d.h - d.botSafe);

      if (!(await jumpTo(tx, ty, tok))) return;
      if (!item.node.isConnected) return;

      // Isolate word cleanly with guaranteed restore
      const range = document.createRange();
      const placeholder = document.createElement('span');
      placeholder.className = 'tss-bot-word-origin-hidden';
      try {
        range.setStart(item.node, item.start);
        range.setEnd(item.node, item.end);
        range.surroundContents(placeholder);
      } catch (_) {
        return;
      }

      const cs = window.getComputedStyle(item.parentEl);
      const ghost = document.createElement('span');
      ghost.className = 'tss-bot-word-ghost';
      ghost.setAttribute('aria-hidden', 'true');
      ghost.textContent = item.word;
      ghost.style.left = `${Math.round(item.rect.left)}px`;
      ghost.style.top = `${Math.round(item.rect.top)}px`;
      ghost.style.fontFamily = cs.fontFamily;
      ghost.style.fontSize = cs.fontSize;
      ghost.style.fontWeight = cs.fontWeight;
      ghost.style.color = getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim() || '#22d3ee';
      stage.appendChild(ghost);

      let restored = false;
      let finishTimer = null;
      const finish = () => {
        if (finishTimer) { clearTimeout(finishTimer); finishTimer = null; }
        ghost.remove();
        if (placeholder.parentNode) {
          const p = placeholder.parentNode;
          placeholder.replaceWith(document.createTextNode(item.word));
          p.normalize();
        }
        if (activeGhostRestore === restore) activeGhostRestore = null;
      };
      const restore = (immediate = false) => {
        if (immediate) {
          restored = true;
          finish();
          return;
        }
        if (restored) return;
        restored = true;
        const curR = placeholder.getBoundingClientRect();
        ghost.style.left = `${Math.round(curR.left)}px`;
        ghost.style.top = `${Math.round(curR.top)}px`;
        ghost.style.transform = 'rotate(0deg) scale(1)';
        finishTimer = setTimeout(finish, 460);
      };
      activeGhostRestore = restore;

      setState('carry', 'excited');
      showBubble(COPY[getLang()].wordBorrow(item.word), 2400, true);
      // Lift the borrowed word playfully above TSS-Bot's raised arms (bubble stays cleanly below!)
      requestAnimationFrame(() => {
        ghost.style.left = `${Math.round(posX + d.w / 2 - item.rect.width / 2)}px`;
        ghost.style.top = `${Math.round(posY - item.rect.height - 8)}px`;
        ghost.style.transform = 'rotate(-5deg) scale(1.12)';
      });

      if (!(await wait(1650, tok))) {
        cleanupWordGhost();
        return;
      }

      showBubble(COPY[getLang()].wordReturn(item.word), 1800, true);
      restore(false);
      await wait(520, tok);
      if (activeGhostRestore === restore) finish();
      setState('idle', 'happy');
    }

    async function doScan(tok) {
      const cards = getVisibleTargets('.card, .metric-card, .hero-visual-panel, .demo-stage, .brand-logo-img');
      const d = getDims();
      let tx, ty;
      if (cards.length) {
        const { r } = pick(cards);
        tx = clamp(r.left + r.width * 0.5 - d.w / 2, 16, d.vw - d.w - 16);
        ty = clamp(r.top - d.h * 0.35, d.topSafe, d.vh - d.h - d.botSafe);
      } else {
        tx = clamp(d.vw * (0.2 + Math.random() * 0.6), 20, d.vw - d.w - 20);
        ty = clamp(d.vh * (0.25 + Math.random() * 0.45), d.topSafe, d.vh - d.h - d.botSafe);
      }
      if (!(await jumpTo(tx, ty, tok))) return;
      setState('scan', 'curious');
      showBubble(pick(COPY[getLang()].scan), 2400);
      await wait(2200, tok);
      setState('idle', 'normal');
    }

    async function doWave(tok) {
      const d = getDims();
      const tx = posX > d.vw / 2 ? clamp(d.vw - d.w - 26, 16, d.vw - d.w - 16) : 24;
      const ty = clamp(d.vh * 0.28 + Math.random() * (d.vh * 0.28), d.topSafe, d.vh - d.h - d.botSafe);
      if (!(await jumpTo(tx, ty, tok))) return;
      setState('wave', 'happy');
      showBubble(pick(COPY[getLang()].wave), 2600);
      await wait(2100, tok);
      setState('idle', 'normal');
    }

    async function doSleep(tok) {
      setState('sleep', 'sleep');
      showBubble(pick(COPY[getLang()].sleep), 2600);
      await wait(3600, tok);
      setState('idle', 'normal');
    }

    async function runNextBehavior() {
      if (busy || menuOpen || minimized || isModalOpen() || document.hidden) {
        scheduleNext(3000);
        return;
      }
      if (reducedMotion) {
        setState('wave', 'happy');
        showBubble(pick(COPY[getLang()].wave), 2800);
        scheduleNext(14000);
        return;
      }
      busy = true;
      const tok = ++actionToken;
      try {
        const idleSec = (Date.now() - lastInteraction) / 1000;
        let pool = ['tightrope', 'polish', 'wordBorrow', 'scan', 'wave'];
        if (idleSec > 24) pool.push('sleep');
        pool = pool.filter((a) => a !== lastAction);
        const choice = pick(pool);
        lastAction = choice;

        if (choice === 'tightrope') await doTightrope(tok);
        else if (choice === 'polish') await doPolishButton(tok);
        else if (choice === 'wordBorrow') await doWordBorrow(tok);
        else if (choice === 'scan') await doScan(tok);
        else if (choice === 'sleep') await doSleep(tok);
        else await doWave(tok);
      } finally {
        cleanupWordGhost();
        busy = false;
        scheduleNext(3600 + Math.random() * 2800);
      }
    }

    function scheduleNext(ms) {
      if (nextTimer) clearTimeout(nextTimer);
      nextTimer = setTimeout(runNextBehavior, ms);
    }

    // Natural eye blink timer
    setInterval(() => {
      if (minimized || actor.dataset.mood !== 'normal') return;
      actor.classList.add('is-blinking');
      setTimeout(() => actor.classList.remove('is-blinking'), 130);
    }, 3400);

    // Click / Tap playful backflip + Quick-Guide Menu
    function onBotClick(e) {
      if (e.target === closeBtn || menu.contains(e.target)) return;
      e.stopPropagation();
      lastInteraction = Date.now();
      actionToken++;
      cleanupWordGhost();
      if (nextTimer) clearTimeout(nextTimer);

      if (menuOpen) {
        closeMenu();
        setState('idle', 'normal');
        busy = false;
        scheduleNext(2800);
        return;
      }

      busy = true;
      const d = getDims();
      setState('flip', 'happy');
      spawnSparks(posX + d.w / 2, posY + d.h / 2, 10);
      spawnTrailBit(posX + d.w / 2 - 14, posY + 12, -1);
      spawnTrailBit(posX + d.w / 2 + 14, posY + 12, 1);
      openMenu();

      setTimeout(() => {
        setState('idle', 'happy');
        busy = false;
      }, 720);
    }

    function jumpToHubTab(tabKey) {
      closeMenu();
      const trigger = document.querySelector(`[data-hub-link="${tabKey}"]`) || document.querySelector(`[data-tab="${tabKey}"]`);
      if (trigger) trigger.click();
      const hub = document.getElementById('commandHub');
      if (hub) hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
      scheduleNext(3500);
    }

    btnConfig.addEventListener('click', (e) => {
      e.stopPropagation();
      jumpToHubTab('configurador');
    });

    btnDemos.addEventListener('click', (e) => {
      e.stopPropagation();
      jumpToHubTab('demos');
    });

    btnWa.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMenu();
      scheduleNext(3500);
    });

    menuX.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMenu();
      scheduleNext(2800);
    });

    btnHideMenu.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMenu();
      minimized = true;
      actionToken++;
      cleanupWordGhost();
      try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (_) {}
      syncVisibility();
    });

    document.addEventListener('click', (e) => {
      if (menuOpen && !actor.contains(e.target)) {
        closeMenu();
        scheduleNext(2800);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuOpen) {
        closeMenu();
        scheduleNext(2800);
      }
    });

    actor.addEventListener('click', onBotClick);
    actor.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onBotClick(e);
      }
    });

    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      minimized = true;
      actionToken++;
      cleanupWordGhost();
      try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (_) {}
      syncVisibility();
    });

    dock.addEventListener('click', () => {
      minimized = false;
      lastInteraction = Date.now();
      try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) {}
      syncVisibility();
      setState('wave', 'happy');
      showBubble(COPY[getLang()].wakeMsg, 2200);
      scheduleNext(2600);
    });

    // Safe reaction to scroll / resize / modals / visibility
    window.addEventListener('scroll', () => {
      lastInteraction = Date.now();
      cleanupWordGhost();
    }, { passive: true });

    window.addEventListener('mousemove', () => { lastInteraction = Date.now(); }, { passive: true });
    window.addEventListener('resize', () => {
      cleanupWordGhost();
      setPos(posX, posY, 0, 0, 1, 1);
    }, { passive: true });

    document.addEventListener('visibilitychange', syncVisibility);

    // Observe modal open/close cleanly so TSS-Bot yields whenever a modal opens
    const modalObserver = new MutationObserver(syncVisibility);
    document.querySelectorAll('.modal-backdrop, .img-lightbox').forEach((m) => {
      modalObserver.observe(m, { attributes: true, attributeFilter: ['class'] });
    });

    // Initial placement & entrance greeting
    setPos(posX, posY, 0, 0, 1, 1);
    syncVisibility();

    if (!minimized) {
      setTimeout(() => {
        if (minimized || isModalOpen()) return;
        setState('wave', 'happy');
        showBubble(COPY[getLang()].wave[0], 2800);
        scheduleNext(3400);
      }, 1100);
    }

    // Clean test hook for headless verification (read-only trigger helper)
    window.__TSS_BOT__ = {
      trigger: async (action) => {
        if (nextTimer) clearTimeout(nextTimer);
        actionToken++;
        cleanupWordGhost();
        busy = true;
        const tok = actionToken;
        try {
          if (action === 'polish') return await doPolishButton(tok);
          if (action === 'word') return await doWordBorrow(tok);
          if (action === 'scan') return await doScan(tok);
          if (action === 'tightrope') return await doTightrope(tok);
          if (action === 'sleep') return await doSleep(tok);
          return await doWave(tok);
        } finally {
          cleanupWordGhost();
          busy = false;
        }
      },
      getPos: () => ({ x: posX, y: posY, minimized })
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBot);
  } else {
    initBot();
  }
})();
