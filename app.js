/* ==========================================================================
   Technology Solutions & Software — Interactive Engine, Configurator & Tech HUD
   ========================================================================== */

const BRAND_CONFIG = {
  studioName: 'Technology Solutions & Software',
  founder: 'Hugo Giovanni Guevara Rosales',
  whatsappNumber: '34604889057',
  email: 'info@technologysolutionssoftware.com',
};

const isEn = () => window.TSS_LANG === 'en';
const uiStr = () => (window.TSS_I18N && window.TSS_I18N.UI_STRINGS_EN) || {};
const getServiceCatalog = () => (isEn() && window.TSS_I18N && window.TSS_I18N.SERVICE_CATALOG_EN) || SERVICE_CATALOG;

const SERVICE_CATALOG = {
  web_saas: {
    label: 'Web, App Móvil / PWA o Cotizador a Medida',
    stack: ['Apps PWA / Móvil', 'Cotizadores QR', 'Backend SaaS', 'Generador PDF'],
    deliverables: [
      'Aplicación instalable (PWA/móvil) o web corporativa responsive de alto nivel',
      'Cotizador interactivo por sector o plataforma multi-cliente con panel admin',
      'Despliegue HTTPS, optimización de velocidad y código 100% de tu propiedad',
    ],
  },
  ar_3d: {
    label: 'Carta 3D en Realidad Aumentada & Menú 0% Comisiones',
    stack: ['WebXR 3D', 'Menú 0% Com.', 'QR Instantáneo', 'Pedidos WhatsApp/TG'],
    deliverables: [
      'Visor 3D en Realidad Aumentada sin instalar aplicaciones',
      'Menú Inteligente 0% comisiones con alertas directas a WhatsApp/Telegram',
      'Panel rápido para actualizar platos, precios y alérgenos al instante',
    ],
  },
  tiktok_factory: {
    label: 'Fábrica de Vídeo IA (TikTok / Instagram / Facebook Reels)',
    stack: ['TikTok · IG · FB', 'Python / FFmpeg', 'Voz Neural IA', 'Telegram Sync'],
    deliverables: [
      'Motor automatizado de render vertical 1080×1920 con tu marca y voz neural',
      'Publicación/distribución multicanal en TikTok, Instagram Reels, Facebook Reels y Shorts',
      'Copy SEO, reenvío a Telegram, horarios diarios e interruptor ON/OFF móvil',
    ],
  },
  ai_agents: {
    label: 'Agente IA Ejecutivo (Voz PTT, OCR, Grupos, ON/OFF y JARVIS)',
    stack: ['WhatsApp + Voz PTT', 'Visión OCR', 'Brazos ON/OFF & Grupos', 'Gmail · n8n · JARVIS'],
    deliverables: [
      'Agente multimodal 24/7: transcribe y responde notas de voz Opus y audita capturas/pagos OCR',
      'Brazos ejecutivos reales: activa/apaga sistemas, publica en grupos WA/TG con borrador y gestiona Gmail',
      'Memoria viva reprogramable por chat, lista negra, reservas Plug & Play, licencias y voz JARVIS',
    ],
  },
  quant_software: {
    label: 'Software Bursátil Multi-Activo (Aurum 2 · Kronos · Nexus · Ares)',
    stack: ['MQL5 Copiers / MT5', 'Python Signal Hubs', 'Reloj Cockpit HUD', 'Multi-Tenant VPS'],
    deliverables: [
      'Arquitectura a medida para Oro (XAUUSD), Cripto 24/7 (BTCUSD), Índices USA (NAS100/SPX500) o Forex',
      'Copiers nativos MQL5, Signal Hubs con Ledger auditable y backtesting sobre históricos reales',
      'Despliegue en VPS dedicado con Reloj Cockpit móvil, licencias VIP y control 100% del cliente',
    ],
  },
  cloud_vps: {
    label: 'Servidor VPS 24/7 & Red Privada VPN',
    stack: ['VPS Dedicado', 'Tailscale VPN', 'Watchdog 24/7', 'Backups Auto'],
    deliverables: [
      'Endurecimiento de servidor VPS, red cifrada y acceso seguro',
      'Panel web móvil «Torre de Control» con logs y botones ON/OFF',
      'Sistema automático de copias de seguridad y recuperación',
    ],
  },
  b2b_engine: {
    label: 'Máquina Perpetua B2B (LinkedIn, Embalse Export, Talento RRHH & Oído IA)',
    stack: ['LinkedIn B2B', 'Embalse Export', 'Talento / RRHH', 'Oído IA 24/7'],
    deliverables: [
      'Pipeline automatizado de prospección B2B en LinkedIn, Maps/GPS y Máquina de Talento/CVs',
      'Embalse filtrable por país, nicho y volumen con exportación automática por email',
      'Módulo «Oído IA 24/7», control de ritmo y baja inmediata (RGPD / LSSI-CE)',
    ],
  },
  doc_vault_ai: {
    label: 'Bóveda Documental IA (Facturas & Dossieres PDF)',
    stack: ['OCR + IA', 'Anonimización PDF', 'Motor Comparativo', 'Dossier Engine'],
    deliverables: [
      'Extracción automática de cifras y partidas de facturas o documentos',
      'Anonimización física a prueba de copia (sin texto oculto ni códigos QR)',
      'Generación instantánea de estudios y dossieres PDF con tu marca',
    ],
  },
  rpa_radar: {
    label: 'Extensiones LinkedIn/Edge, RPA & Radar de Portales',
    stack: ['Ext. LinkedIn/Edge', 'Portales Anuncios', 'Radar Freelance IA', 'RPA Web'],
    deliverables: [
      'Extensión privada Chrome/Edge (como LinkedIn B2B) o robot RPA para tareas repetitivas',
      'Monitorización 24/7 de portales de anuncios, clasificados y proyectos freelance con IA',
      'Borradores técnicos asistidos por IA y alertas filtradas a Telegram en vivo',
    ],
  },
  cyber_audit: {
    label: 'Ciberseguridad Defensiva (Radiografía WAF, OSINT, Wi-Fi/WPS y USB)',
    stack: ['Radiografía Web/WAF', 'OSINT Corporativo', 'Wi-Fi/WPS & USB', 'Kali Hardening'],
    deliverables: [
      'Radiografía de seguridad web/WAF en español y auditoría OSINT de huella digital corporativa',
      'Diagnóstico defensivo autorizado de puertos/servicios, redes Wi-Fi/WPS y periféricos USB',
      'Blindaje de firewall, cierre de accesos RDP/SSH, VPN Tailscale e informe bajo NDA',
    ],
  },
  saas_licenses: {
    label: 'Plataforma Multi-Cliente & Gestor de Licencias para Bots',
    stack: ['SaaS Multi-Tenant', 'License Engine', 'Consolas Cliente', 'API Suscripciones'],
    deliverables: [
      'Gestor propio de altas, caducidad, renovación y revocación de licencias',
      'Entornos aislados por cliente con consola privada móvil y escritorio',
      'Panel administrador maestro para controlar toda la base de usuarios',
    ],
  },
  control_tower: {
    label: 'Torre de Control, Sentinel HD, SSH Móvil & Comisiones',
    stack: ['Monitor Sentinel HD', 'Consola SSH Móvil', 'Espejo & Intercom', 'Billing Comisiones'],
    deliverables: [
      'Panel móvil unificado: interruptores ON/OFF, guardianes RAM con auto-resurrección y logs',
      'Monitor Sentinel HD (oficinas/equipos en vivo), Espejo Visual y Consola SSH desde el móvil',
      'Terminal remota de órdenes, contabilidad de comisiones y alertas sobre túnel HTTPS',
    ],
  },
};

const COCKPIT_DATA = {
  web: {
    k1: 'ARQUITECTURA',
    v1: 'SaaS + WebXR 3D',
    k2: 'ENTREGABLE',
    v2: 'Llave en mano',
    steps: [
      { state: 'done', text: 'Web corporativa / Landing de alta conversión' },
      { state: 'done', text: 'Plataforma multi-cliente con gestor de licencias' },
      { state: 'active', text: 'Cartas 3D en Realidad Aumentada (sin app)' },
      { state: '', text: 'Generador automático de PDFs y presupuestos' },
    ],
    term: [
      '<span class="t-ok">[READY]</span> Stack: HTML5 · TypeScript · Python · WebXR',
      '<span class="t-info">[DEPLOY]</span> Listo para dominio propio, VPS o Netlify',
    ],
  },
  ai: {
    k1: 'PRODUCCIÓN & IA',
    v1: 'Reels + IA Ejecutiva',
    k2: 'OPERACIÓN',
    v2: 'Voz · OCR · ON/OFF',
    steps: [
      { state: 'done', text: 'Fábrica de vídeo Full HD para TikTok, Instagram y Facebook Reels' },
      { state: 'done', text: 'WhatsApp IA con notas de voz Opus, OCR de pagos y memoria viva' },
      { state: 'active', text: 'Brazos ejecutivos: ON/OFF sistemas, grupos WA/TG y gestión Gmail' },
      { state: '', text: 'Cierre de citas Plug & Play, licencias y voz JARVIS' },
    ],
    term: [
      '<span class="t-ok">[MULTICANAL]</span> TikTok · IG Reels · FB Reels · Telegram Sync',
      '<span class="t-info">[IA CORE]</span> Voz PTT + OCR + Brazos de control activos 24/7',
    ],
  },
  b2b: {
    k1: 'CAPTACIÓN B2B',
    v1: 'LinkedIn · Maps · Portales',
    k2: 'ESCUCHA ACTIVA',
    v2: 'Oído IA 24/7',
    steps: [
      { state: 'done', text: 'Prospección B2B en LinkedIn (extensión privada) y GPS/Maps' },
      { state: 'done', text: 'Monitorización de portales de anuncios, clasificados y freelance' },
      { state: 'active', text: 'Módulo «Oído IA» detectando respuestas calientes en vivo' },
      { state: '', text: 'Bóveda PDF generando estudio personalizado al instante' },
    ],
    term: [
      '<span class="t-ok">[PIPELINE]</span> LinkedIn + Portales + Maps + Escucha IA 24/7',
      '<span class="t-warn">[LEGAL ES]</span> Opt-out integrado · LOPDGDD Art. 19 / RGPD',
    ],
  },
  cyber: {
    k1: 'SEGURIDAD DEFENSIVA',
    v1: 'WAF · OSINT · Wi-Fi',
    k2: 'COBERTURA',
    v2: 'Autorizada + NDA',
    steps: [
      { state: 'done', text: 'Autorización escrita de activos y acuerdo NDA firmados' },
      { state: 'done', text: 'Radiografía Web/WAF + Auditoría OSINT de huella digital' },
      { state: 'active', text: 'Revisión de puertos, redes Wi-Fi/WPS corporativas y USB' },
      { state: '', text: 'Hardening de firewall, VPN Tailscale e informe ejecutivo' },
    ],
    term: [
      '<span class="t-ok">[DEFENSE]</span> Radiografía WAF · OSINT · Wi-Fi/WPS · USB',
      '<span class="t-warn">[LEGAL ES]</span> Cumplimiento estricto arts. 197 bis / 264 CP',
    ],
  },
  tower: {
    k1: 'ORQUESTACIÓN SAAS',
    v1: 'Torre · Licencias · SSH',
    k2: 'FLOTA EN VIVO',
    v2: '4 Mercados + DAC',
    steps: [
      { state: 'done', text: 'Hub de Licencias VIP (HWID, caducidad y revocación 1-clic)' },
      { state: 'done', text: 'Flota aislada: Aurum 2, Kronos BTC, Nexus USA y Ares Pro' },
      { state: 'active', text: 'Monitor Sentinel HD + Espejo Visual + Consola SSH móvil' },
      { state: '', text: 'Contabilidad de comisiones + vigilancia RAM Zero-Zombie' },
    ],
    term: [
      '<span class="t-ok">[TOWER]</span> Aurum · Kronos · Nexus · Ares · Sentinel HD · SSH',
      '<span class="t-info">[LICENSES]</span> Motor multi-tenant listo para escalar',
    ],
  },
  quant: {
    k1: 'FLOTA MULTI-ACTIVO',
    v1: 'Aurum · Kronos · Nexus · Ares',
    k2: 'CONTROL',
    v2: '100% del Cliente',
    steps: [
      { state: 'done', text: 'Aurum 2 (Oro XAUUSD) · Reloj Cockpit + Copier MT5' },
      { state: 'done', text: 'Kronos (BTCUSD 24/7) & Nexus USA (NAS100 · SPX500)' },
      { state: 'active', text: 'Ares Bionic Pro (Forex Multi-Par · Terminal SaaS v2)' },
      { state: '', text: 'Signal Hubs, Ledger auditable y licencias HWID aisladas' },
    ],
    term: [
      '<span class="t-ok">[ENGINE]</span> Ingeniería técnica a medida · Sin divulgar estrategia',
      '<span class="t-warn">[COMPLIANCE]</span> Aviso CNMV / MiFID II / ESMA integrado',
    ],
  },
  cloud: {
    k1: 'INFRAESTRUCTURA',
    v1: 'VPS + RPA + Bóveda',
    k2: 'DISPONIBILIDAD',
    v2: 'Watchdog 24/7',
    steps: [
      { state: 'done', text: 'Servidor VPS endurecido + Red privada Tailscale VPN' },
      { state: 'done', text: 'Extensiones Chrome/Edge, RPA y Radar de oportunidades' },
      { state: 'active', text: 'Torre de Control móvil (ON/OFF y logs en vivo)' },
      { state: '', text: 'Bóveda documental IA + backups diarios anti-zombis' },
    ],
    term: [
      '<span class="t-ok">[HEALTH]</span> Procesos verificados en RAM · 0 zombis',
      '<span class="t-info">[SECURE]</span> Túnel cifrado E2E + auditoría en vivo',
    ],
  },
};

/* ================= THEME TOGGLE ================= */
function initTheme() {
  const saved = localStorage.getItem('tss_theme_v2') || 'dark';
  applyTheme(saved);
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = cur === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('tss_theme_v2', next);
    });
  }
  document.addEventListener('tss:langchange', () => {
    applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');
  if (icon && label) {
    const en = isEn();
    if (theme === 'dark') {
      icon.textContent = '☀';
      label.textContent = en ? (uiStr().themeLight || 'Light') : 'Claro';
    } else {
      icon.textContent = '☾';
      label.textContent = en ? (uiStr().themeDark || 'Dark') : 'Oscuro';
    }
  }
}

/* ================= MOBILE NAV ================= */
function initNav() {
  const burger = document.getElementById('navBurger');
  const links = document.getElementById('navLinks');
  if (!burger || !links) return;
  burger.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ================= GLOBAL ANIMATED CYBER DATA RAIN (LLUVIA DE DATOS) ================= */
function initTechBackdrop() {
  const canvas = document.getElementById('bgTechCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const HEX = '0123456789ABCDEF01';
  let w = 0;
  let h = 0;
  let drops = [];
  let tick = 0;

  function buildDrops(force = false) {
    const nw = window.innerWidth;
    const nh = window.innerHeight;
    // Ignore minor mobile address-bar height changes during scroll
    if (!force && nw === w && Math.abs(nh - h) < 150) return;
    w = canvas.width = nw;
    h = canvas.height = nh;
    const colSpacing = w < 768 ? 24 : 26;
    const cols = Math.max(14, Math.floor(w / colSpacing));
    drops = [];
    for (let i = 0; i < cols; i++) {
      drops.push({
        x: i * colSpacing + 10,
        y: Math.random() * (h + 260) - 220,
        speed: 0.75 + Math.random() * 1.35,
        len: 7 + Math.floor(Math.random() * 10),
        gold: i % 6 === 0,
        seed: Math.floor(Math.random() * 999),
      });
    }
  }

  function draw() {
    tick += 0.04;
    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const stepY = 17;
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.textBaseline = 'top';

    for (const d of drops) {
      d.y += d.speed;
      if (d.y - d.len * stepY > h + 20) {
        d.y = -Math.random() * 180 - 20;
        d.speed = 0.75 + Math.random() * 1.35;
      }

      for (let k = 0; k < d.len; k++) {
        const yy = d.y - k * stepY;
        if (yy < -stepY || yy > h + stepY) continue;
        const idx = (Math.floor(tick * 2.2) + d.seed + k * 5) % HEX.length;
        const ch = HEX[idx];
        const fade = Math.max(0.04, 1 - k / d.len);

        if (k === 0) {
          ctx.fillStyle = d.gold
            ? (isLight ? `rgba(217, 119, 6, ${0.42 * fade})` : `rgba(253, 230, 138, ${0.86 * fade})`)
            : (isLight ? `rgba(2, 132, 199, ${0.44 * fade})` : `rgba(167, 243, 208, ${0.88 * fade})`);
        } else {
          ctx.fillStyle = d.gold
            ? (isLight ? `rgba(217, 119, 6, ${0.18 * fade})` : `rgba(245, 158, 11, ${0.34 * fade})`)
            : (isLight ? `rgba(2, 132, 199, ${0.2 * fade})` : `rgba(6, 182, 212, ${0.42 * fade})`);
        }
        ctx.fillText(ch, d.x, yy);
      }
    }
    requestAnimationFrame(draw);
  }

  buildDrops(true);
  window.addEventListener('resize', () => buildDrops(false));
  draw();
}

/* ================= HERO AMBIENT NETWORK CANVAS ================= */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let particles = [];

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    const count = Math.min(60, Math.max(28, Math.floor(w / 24)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 2.1 + 1.0,
      gold: Math.random() < 0.25,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const cyanDot = isLight ? 'rgba(2, 132, 199, 0.55)' : 'rgba(6, 182, 212, 0.58)';
    const goldDot = isLight ? 'rgba(217, 119, 6, 0.55)' : 'rgba(245, 158, 11, 0.6)';
    const lineBase = isLight ? '2, 132, 199' : '56, 189, 248';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? goldDot : cyanDot;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 155) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 155) * (isLight ? 0.26 : 0.22)})`;
          ctx.lineWidth = 1.05;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  frame();
}

/* ================= LIVE HERO COCKPIT TABS ================= */
function initCockpit() {
  const tabs = document.querySelectorAll('.ctab');
  const body = document.getElementById('cockpitBody');
  if (!tabs.length || !body) return;
  let activeKey = 'web';

  function render(key) {
    activeKey = key;
    const src = (isEn() && window.TSS_I18N && window.TSS_I18N.COCKPIT_DATA_EN) || COCKPIT_DATA;
    const d = src[key] || COCKPIT_DATA[key];
    if (!d) return;
    body.innerHTML = `
      <div class="cockpit-metric-row">
        <div class="c-metric">
          <span class="c-metric-k mono">${d.k1}</span>
          <strong class="c-metric-v">${d.v1}</strong>
        </div>
        <div class="c-metric">
          <span class="c-metric-k mono">${d.k2}</span>
          <strong class="c-metric-v accent-cyan">${d.v2}</strong>
        </div>
      </div>
      <div class="cockpit-pipeline">
        ${d.steps.map((s) => `<div class="pipe-step ${s.state}"><span class="pipe-dot"></span>${s.text}</div>`).join('')}
      </div>
      <div class="cockpit-terminal mono">
        ${d.term.map((line) => `<div>${line}</div>`).join('')}
      </div>
    `;
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      render(btn.dataset.ctab);
    });
  });

  document.addEventListener('tss:langchange', () => render(activeKey));
}

/* ================= SOLUTIONS FILTER & SYNC ================= */
function initSolutionFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.sol-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      cards.forEach((card) => {
        const show = f === 'all' || card.dataset.category === f;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

/* ================= INTERACTIVE CONFIGURATOR ================= */
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window.__hgToastTimer);
  window.__hgToastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

function initConfigurator() {
  const checkboxes = Array.from(document.querySelectorAll('input[name="services"]'));
  const addButtons = Array.from(document.querySelectorAll('[data-add-service]'));
  const jumpButtons = Array.from(document.querySelectorAll('[data-jump-config]'));
  const bizProfile = document.getElementById('bizProfile');
  const timeline = document.getElementById('timeline');
  const clientName = document.getElementById('clientName');
  const clientCompany = document.getElementById('clientCompany');
  const clientNotes = document.getElementById('clientNotes');
  const quantConsentBox = document.getElementById('quantConsentBox');
  const quantAck = document.getElementById('quantAck');
  const b2bConsentBox = document.getElementById('b2bConsentBox');
  const b2bAck = document.getElementById('b2bAck');
  const cyberConsentBox = document.getElementById('cyberConsentBox');
  const cyberAck = document.getElementById('cyberAck');
  const rgpdConsent = document.getElementById('rgpdConsent');
  const formAlert = document.getElementById('formAlert');

  const selectedCount = document.getElementById('selectedCount');
  const summaryHeadline = document.getElementById('summaryHeadline');
  const summaryDesc = document.getElementById('summaryDesc');
  const summaryStack = document.getElementById('summaryStack');
  const summaryDeliverables = document.getElementById('summaryDeliverables');
  const briefPreview = document.getElementById('briefPreview');

  function getSelectedIds() {
    return checkboxes.filter((cb) => cb.checked).map((cb) => cb.value);
  }

  function buildBriefText() {
    const cat = getServiceCatalog();
    const en = isEn();
    const s = uiStr();
    const ids = getSelectedIds();
    const names = ids.map((id) => `- ${cat[id]?.label || id}`);
    const nm = (clientName.value || '').trim() || (en ? s.briefNameFallback : '[Tu nombre]');
    const co = (clientCompany.value || '').trim();
    const notes = (clientNotes.value || '').trim();

    const lines = [
      en ? s.briefHello(BRAND_CONFIG.studioName) : `Hola Hugo (${BRAND_CONFIG.studioName}), solicito diagnóstico técnico:`,
      '',
      `• ${en ? s.briefName : 'Nombre'}: ${nm}`,
      ...(co ? [`• ${en ? s.briefCompany : 'Empresa / Proyecto'}: ${co}`] : []),
      `• ${en ? s.briefProfile : 'Perfil'}: ${bizProfile.value}`,
      `• ${en ? s.briefTimeline : 'Horizonte'}: ${timeline.value}`,
      '',
      en ? s.briefModules : 'Módulos seleccionados:',
      ...(names.length ? names : [en ? s.briefPending : '- (Pendiente de seleccionar)']),
      ...(notes ? ['', `${en ? s.briefNotes : 'Objetivo / notas'}: ${notes}`] : []),
    ];
    return lines.join('\n');
  }

  function syncUI() {
    const cat = getServiceCatalog();
    const en = isEn();
    const s = uiStr();
    const ids = getSelectedIds();
    const n = ids.length;
    selectedCount.textContent = en
      ? `${n} ${n === 1 ? s.moduleSing : s.modulePlur}`
      : `${n} ${n === 1 ? 'módulo' : 'módulos'}`;
    const hubBadge = document.getElementById('hubConfigBadge');
    if (hubBadge) hubBadge.textContent = `${n} ${en ? s.selShort : 'sel.'}`;

    // Sync solution cards & buttons
    addButtons.forEach((btn) => {
      const id = btn.dataset.addService;
      const isAdded = ids.includes(id);
      btn.classList.toggle('added', isAdded);
      btn.querySelector('.add-lbl').textContent = isAdded
        ? (en ? s.addedBtn : '✓ Añadido')
        : (en ? s.addBtn : '+ Añadir');
      const card = btn.closest('.sol-card');
      if (card) card.classList.toggle('selected', isAdded);
    });

    // Show/hide CNMV/MiFID II acknowledgment when quant software is selected
    const hasQuant = ids.includes('quant_software');
    quantConsentBox.classList.toggle('hidden', !hasQuant);
    if (!hasQuant) quantAck.checked = false;

    // Show/hide B2B RGPD/LOPDGDD art. 19 acknowledgment when b2b_engine is selected
    const hasB2b = ids.includes('b2b_engine');
    if (b2bConsentBox && b2bAck) {
      b2bConsentBox.classList.toggle('hidden', !hasB2b);
      if (!hasB2b) b2bAck.checked = false;
    }

    // Show/hide Cybersecurity written authorization & NDA notice when cyber_audit is selected
    const hasCyber = ids.includes('cyber_audit');
    if (cyberConsentBox && cyberAck) {
      cyberConsentBox.classList.toggle('hidden', !hasCyber);
      if (!hasCyber) cyberAck.checked = false;
    }

    if (n === 0) {
      summaryHeadline.textContent = en ? s.cfgEmptyTitle : 'Selecciona uno o más módulos';
      summaryDesc.textContent = en
        ? s.cfgEmptyDesc
        : 'Al marcar las áreas que te interesan, te mostraremos el stack recomendado, los entregables incluidos y el brief listo para arrancar.';
      summaryStack.innerHTML = `<span>${en ? s.cfgPendingStack : 'Pendiente de selección'}</span>`;
      const emptyDelivs = en ? s.cfgEmptyDeliv : [
        'Sesión inicial de auditoría técnica sin compromiso',
        'Arquitectura modular documentada y propiedad del código',
        'Pruebas reales de punta a punta antes de pasar a producción',
      ];
      summaryDeliverables.innerHTML = emptyDelivs.map((d) => `<li>${d}</li>`).join('');
    } else {
      summaryHeadline.textContent = n === 1
        ? (cat[ids[0]]?.label || ids[0])
        : (en ? s.cfgMultiTitle(n) : `Ecosistema Integrado (${n} módulos)`);
      summaryDesc.textContent = en
        ? s.cfgReadyDesc(bizProfile.value, timeline.value)
        : `Arquitectura preparada para ${bizProfile.value} con horizonte ${timeline.value.toLowerCase()}.`;

      const stacks = new Set();
      const delivs = [];
      ids.forEach((id) => {
        const item = cat[id];
        if (!item) return;
        item.stack.forEach((st) => stacks.add(st));
        item.deliverables.slice(0, n > 2 ? 1 : 2).forEach((d) => delivs.push(d));
      });
      summaryStack.innerHTML = Array.from(stacks).slice(0, 8).map((st) => `<span>${st}</span>`).join('');
      summaryDeliverables.innerHTML = delivs.slice(0, 6).map((d) => `<li>${d}</li>`).join('');
    }

    briefPreview.textContent = buildBriefText();
    formAlert.classList.add('hidden');
  }

  function validateForm() {
    const en = isEn();
    const s = uiStr();
    const ids = getSelectedIds();
    if (ids.length === 0) {
      showAlert(en ? s.alertNoMods : 'Selecciona al menos un módulo o servicio para armar tu diagnóstico.');
      return false;
    }
    if (!(clientName.value || '').trim()) {
      showAlert(en ? s.alertNoName : 'Indícanos tu nombre para personalizar la propuesta.');
      clientName.focus();
      return false;
    }
    if (ids.includes('quant_software') && !quantAck.checked) {
      showAlert(en ? s.alertQuant : 'Confirma el aviso técnico-financiero (software a medida sin asesoramiento CNMV/MiFID II) antes de continuar.');
      return false;
    }
    if (ids.includes('b2b_engine') && b2bAck && !b2bAck.checked) {
      showAlert(en ? s.alertB2b : 'Confirma la cláusula de uso responsable B2B (RGPD / LOPDGDD art. 19 / LSSI-CE) antes de continuar.');
      return false;
    }
    if (ids.includes('cyber_audit') && cyberAck && !cyberAck.checked) {
      showAlert(en ? s.alertCyber : 'Confirma que la auditoría defensiva se solicitará únicamente sobre activos de tu titularidad con autorización escrita y NDA.');
      return false;
    }
    if (!rgpdConsent.checked) {
      showAlert(en ? s.alertRgpd : 'Debes aceptar expresamente la Política de Privacidad (RGPD) para enviarnos tu consulta.');
      return false;
    }
    formAlert.classList.add('hidden');
    return true;
  }

  function showAlert(msg) {
    formAlert.textContent = msg;
    formAlert.classList.remove('hidden');
  }

  checkboxes.forEach((cb) => cb.addEventListener('change', syncUI));
  [bizProfile, timeline, clientName, clientCompany, clientNotes].forEach((el) => {
    el.addEventListener('input', syncUI);
    el.addEventListener('change', syncUI);
  });

  addButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.addService;
      const targetCb = checkboxes.find((cb) => cb.value === id);
      if (targetCb) {
        targetCb.checked = !targetCb.checked;
        syncUI();
        const lbl = getServiceCatalog()[id]?.label || id;
        showToast(targetCb.checked
          ? (isEn() ? uiStr().toastAdded(lbl) : `Añadido: ${lbl}`)
          : (isEn() ? uiStr().toastRemoved : 'Módulo retirado de tu selección'));
      }
    });
  });

  jumpButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.jumpConfig;
      const targetCb = checkboxes.find((cb) => cb.value === id);
      if (targetCb) {
        targetCb.checked = true;
        syncUI();
      }
      if (typeof window.switchHubTab === 'function') {
        window.switchHubTab('configurador', true);
      } else {
        document.getElementById('configurador')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Expose helper so Deep-Dive Modal can add service & jump cleanly
  window.selectServiceAndConfigure = (serviceId) => {
    const targetCb = checkboxes.find((cb) => cb.value === serviceId);
    if (targetCb) {
      targetCb.checked = true;
      syncUI();
      const lbl = getServiceCatalog()[serviceId]?.label || serviceId;
      showToast(isEn() ? uiStr().toastAddedCfg(lbl) : `Añadido al proyecto: ${lbl}`);
    }
    if (typeof window.switchHubTab === 'function') {
      window.switchHubTab('configurador', true);
    }
  };

  document.getElementById('sendWhatsappBtn')?.addEventListener('click', () => {
    if (!validateForm()) return;
    const text = buildBriefText();
    const url = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast(isEn() ? uiStr().toastWa : 'Abriendo WhatsApp con tu brief técnico listo...');
  });

  document.getElementById('sendEmailBtn')?.addEventListener('click', () => {
    if (!validateForm()) return;
    const nm = (clientName.value || '').trim();
    const subject = isEn()
      ? uiStr().emailSubject(BRAND_CONFIG.studioName, nm)
      : `Diagnóstico Técnico — ${BRAND_CONFIG.studioName} (${nm})`;
    const body = buildBriefText();
    window.location.href = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast(isEn() ? uiStr().toastEmail : 'Preparando tu correo con el resumen del proyecto...');
  });

  document.getElementById('copyBriefBtn')?.addEventListener('click', async () => {
    const text = buildBriefText();
    try {
      await navigator.clipboard.writeText(text);
      showToast(isEn() ? uiStr().toastCopied : 'Resumen técnico copiado al portapapeles');
    } catch (_) {
      showToast(isEn() ? uiStr().toastCopyFallback : 'Selecciona y copia el texto desde la vista previa');
    }
  });

  document.addEventListener('tss:langchange', syncUI);
  syncUI();
}

/* ================= LEGAL MODAL ================= */
function initLegalModal() {
  const modal = document.getElementById('legalModal');
  const closeBtn = document.getElementById('closeLegalModal');
  const acceptBtn = document.getElementById('acceptLegalModal');
  const tabs = document.querySelectorAll('.mtab');
  const panels = document.querySelectorAll('.lpanel');

  if (!modal) return;

  function switchTab(tabKey) {
    tabs.forEach((t) => t.classList.toggle('active', t.dataset.ltab === tabKey));
    panels.forEach((p) => p.classList.toggle('hidden', p.id !== `lpanel-${tabKey}`));
  }

  function openModal(tabKey = 'legal') {
    switchTab(tabKey);
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  window.openLegalModalTab = openModal;

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-legal]').forEach((el) => {
    el.addEventListener('click', () => openModal(el.dataset.openLegal));
  });

  tabs.forEach((t) => t.addEventListener('click', () => switchTab(t.dataset.ltab)));
  closeBtn?.addEventListener('click', closeModal);
  acceptBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
}

/* ================= INTERACTIVE HOLOGRAPHIC TECH CARDS ================= */
function initTechCards() {
  const selector = [
    '.sol-card',
    '.eco-card',
    '.app-card',
    '.proc-card',
    '.vis-card',
    '.cockpit-card',
    '.config-form',
    '.summary-card',
    '.cta-banner',
    '.channel-card',
    '.faq-item',
    '.hero-trust',
    '.mini-kpis > div',
  ].join(', ');

  const cards = document.querySelectorAll(selector);
  cards.forEach((card, idx) => {
    card.style.setProperty('--pulse-delay', `${-((idx * 1.17) % 7).toFixed(2)}s`);
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
    });
  });
}

/* ================= CYBER-DECODE KINETIC TYPOGRAPHY ================= */
function initCyberDecode() {
  const el = document.getElementById('heroDecodeText');
  if (!el) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const phrasesEs = [
    'máquina digital automatizada',
    'fábrica perpetua de clientes',
    'arquitectura IA operando 24/7',
    'ecosistema cloud a tu medida',
  ];
  const getPhrases = () => (isEn() && window.TSS_I18N && window.TSS_I18N.DECODE_PHRASES_EN) || phrasesEs;
  const glyphs = '01abcdef23456789';
  let phraseIdx = 0;
  let activeTimer = null;

  function scrambleTo(target) {
    if (activeTimer) clearInterval(activeTimer);
    if (reduced) {
      el.textContent = target;
      return;
    }
    let frame = 0;
    const totalFrames = Math.max(24, target.length + 10);
    activeTimer = setInterval(() => {
      const reveal = Math.floor((frame / totalFrames) * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (ch === ' ') {
          out += ' ';
        } else if (i < reveal) {
          out += ch;
        } else {
          out += glyphs[Math.floor(Math.random() * glyphs.length)];
        }
      }
      el.textContent = out;
      frame++;
      if (frame > totalFrames) {
        clearInterval(activeTimer);
        activeTimer = null;
        el.textContent = target;
      }
    }, 28);
  }

  document.addEventListener('tss:langchange', () => {
    const list = getPhrases();
    const target = list[phraseIdx % list.length];
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    el.textContent = target;
  });

  // Subtle initial decode on load, then calm rotation every 5.4s
  if (!reduced) {
    setTimeout(() => scrambleTo(getPhrases()[phraseIdx]), 220);
    setInterval(() => {
      const list = getPhrases();
      phraseIdx = (phraseIdx + 1) % list.length;
      scrambleTo(list[phraseIdx]);
    }, 5400);
  }
}

/* ================= LIVE SCENE & IMAGE FULLSCREEN LIGHTBOX ================= */
function initImageLightbox() {
  const box = document.getElementById('imgLightbox');
  const stageEl = document.getElementById('lightboxStage');
  const imgEl = document.getElementById('lightboxImg');
  const capEl = document.getElementById('lightboxCap');
  const closeBtn = document.getElementById('closeLightbox');
  if (!box || !stageEl || !imgEl) return;

  let activeScene = null;
  let placeholder = null;

  function openImage(src, alt) {
    restoreScene();
    stageEl.classList.add('hidden');
    imgEl.src = src;
    imgEl.alt = alt || '';
    imgEl.classList.remove('hidden');
    if (capEl) capEl.textContent = alt || '';
    box.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function openLiveScene(sceneEl) {
    if (activeScene === sceneEl) return;
    restoreScene();
    placeholder = document.createElement('div');
    placeholder.className = sceneEl.className;
    placeholder.style.visibility = 'hidden';
    sceneEl.parentNode.insertBefore(placeholder, sceneEl);

    activeScene = sceneEl;
    sceneEl.classList.remove('is-interacting');
    sceneEl.classList.add('is-zoomed');
    sceneEl.style.transform = '';

    imgEl.classList.add('hidden');
    stageEl.innerHTML = '';
    stageEl.appendChild(sceneEl);
    stageEl.classList.remove('hidden');
    if (capEl) capEl.textContent = sceneEl.getAttribute('aria-label') || 'Vista ampliada interactiva';
    box.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function restoreScene() {
    if (activeScene && placeholder && placeholder.parentNode) {
      activeScene.classList.remove('is-zoomed');
      placeholder.parentNode.insertBefore(activeScene, placeholder);
      placeholder.remove();
    }
    activeScene = null;
    placeholder = null;
  }

  function close() {
    restoreScene();
    stageEl.classList.add('hidden');
    imgEl.classList.add('hidden');
    box.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // Legacy static images & dynamic zoom images
  document.querySelectorAll('[data-zoom-img]').forEach((img) => {
    img.addEventListener('click', () => openImage(img.src, img.alt));
  });
  window.openLightboxImage = openImage;

  // All 8 Live Animated & Interactive Scenes
  document.querySelectorAll('.live-scene').forEach((scene) => {
    const zoomBtn = document.createElement('button');
    zoomBtn.type = 'button';
    zoomBtn.className = 'scene-zoom-btn';
    zoomBtn.setAttribute('aria-label', 'Ampliar escena a pantalla completa');
    zoomBtn.textContent = '⤢ Ampliar';
    zoomBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openLiveScene(scene);
    });
    scene.appendChild(zoomBtn);

    scene.addEventListener('click', (e) => {
      if (scene.classList.contains('is-zoomed')) return;
      // Preserve switch clicks in Torre Móvil & 3D drag inside Mesa Viva AR (button or double-click zooms AR)
      if (e.target.closest('[data-tower-switch]')) return;
      if (scene.classList.contains('live-scene--ar3d') && !e.target.closest('.scene-zoom-btn')) return;
      openLiveScene(scene);
    });

    if (scene.classList.contains('live-scene--ar3d')) {
      scene.addEventListener('dblclick', () => {
        if (!scene.classList.contains('is-zoomed')) openLiveScene(scene);
      });
    }
  });

  closeBtn?.addEventListener('click', close);
  box.addEventListener('click', (e) => {
    if (e.target === box) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !box.classList.contains('hidden')) close();
  });
}

/* ================= LIVE 60FPS QUANT CANVAS + INTERACTIVE CONTROL TOWER ================= */
function initLiveQuantScene() {
  const canvas = document.getElementById('quantLiveCanvas');
  const priceEl = document.getElementById('qlLivePrice');
  const switches = Array.from(document.querySelectorAll('[data-tower-switch]'));
  const logEl = document.getElementById('qpLiveLog');

  // Interactive ON/OFF switches right inside Spotlight 2!
  if (switches.length && logEl) {
    switches.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('on');
        const activeCount = switches.filter((b) => b.classList.contains('on')).length;
        const name = btn.dataset.towerSwitch;
        const st = btn.classList.contains('on') ? 'ON' : 'PAUSA';
        logEl.textContent = isEn()
          ? uiStr().swLog(st, name, activeCount, switches.length)
          : `[${st}] ${name} · ${activeCount}/${switches.length} activos`;
      });
    });
  }

  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const candles = [];
  let base = 2642.0;
  for (let i = 0; i < 18; i++) {
    const delta = (Math.sin(i * 0.65) * 2.1) + ((i % 3 === 0 ? -1.4 : 1.7));
    const open = base;
    const close = open + delta;
    const high = Math.max(open, close) + 1.4 + (i % 2) * 0.9;
    const low = Math.min(open, close) - 1.3 - ((i + 1) % 2) * 0.8;
    candles.push({ open, close, high, low });
    base = close;
  }

  let tick = 0;
  function drawQuant() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(160, Math.floor(rect.width));
    const h = Math.max(90, Math.floor(rect.height));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    tick += 0.035;
    // Animate live last candle smoothly
    const last = candles[candles.length - 1];
    const wave = Math.sin(tick) * 2.2 + Math.cos(tick * 0.45) * 1.4;
    const liveClose = last.open + 1.8 + wave;
    last.close = liveClose;
    last.high = Math.max(last.open, liveClose) + 1.6;
    last.low = Math.min(last.open, liveClose) - 1.3;
    if (priceEl && Math.floor(tick * 10) % 4 === 0) {
      priceEl.textContent = `XAU ${liveClose.toFixed(2)}`;
    }

    ctx.clearRect(0, 0, w, h);
    let minP = Infinity;
    let maxP = -Infinity;
    for (const c of candles) {
      if (c.low < minP) minP = c.low;
      if (c.high > maxP) maxP = c.high;
    }
    const pad = 12;
    const span = Math.max(1, maxP - minP);
    const toY = (p) => h - pad - ((p - minP) / span) * (h - pad * 2);

    // Subtle horizontal grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
    ctx.lineWidth = 1;
    for (let g = 1; g <= 3; g++) {
      const gy = (h / 4) * g;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    const stepX = (w - 16) / candles.length;
    // Glowing area under moving curve
    ctx.beginPath();
    candles.forEach((c, idx) => {
      const cx = 8 + idx * stepX + stepX * 0.5;
      const cy = toY(c.close);
      if (idx === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    });
    const lastX = 8 + (candles.length - 1) * stepX + stepX * 0.5;
    ctx.lineTo(lastX, h);
    ctx.lineTo(8 + stepX * 0.5, h);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(6, 182, 212, 0.28)');
    grad.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Smooth glowing cyan telemetry curve
    ctx.beginPath();
    candles.forEach((c, idx) => {
      const cx = 8 + idx * stepX + stepX * 0.5;
      const cy = toY(c.close);
      if (idx === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    });
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Crisp Japanese candlesticks
    const bw = Math.max(4, stepX * 0.48);
    candles.forEach((c, idx) => {
      const cx = 8 + idx * stepX + stepX * 0.5;
      const bull = c.close >= c.open;
      const col = bull ? '#10b981' : '#f59e0b';
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, toY(c.high));
      ctx.lineTo(cx, toY(c.low));
      ctx.stroke();

      const y1 = toY(Math.max(c.open, c.close));
      const y2 = toY(Math.min(c.open, c.close));
      ctx.fillStyle = col;
      ctx.fillRect(cx - bw / 2, y1, bw, Math.max(2.5, y2 - y1));
    });

    // Pulsing live beacon at tip
    const ly = toY(liveClose);
    const pulse = 3.5 + Math.sin(tick * 2.4) * 2.2;
    ctx.beginPath();
    ctx.arc(lastX, ly, pulse + 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.28)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(lastX, ly, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();

    requestAnimationFrame(drawQuant);
  }

  requestAnimationFrame(drawQuant);
}

/* ================= INTERACTIVE FLUID 3D PARALLAX MEDIA ================= */
function initInteractiveMedia() {
  const frames = document.querySelectorAll('.vis-media:not(.live-scene--quant), .eco-media:not(.live-scene--ar3d)');
  if (!frames.length) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  frames.forEach((frame, idx) => {
    frame.style.setProperty('--media-delay', `${-((idx * 1.45) % 6.8).toFixed(2)}s`);
    if (reduced) return;

    frame.addEventListener('pointerenter', () => {
      frame.classList.add('is-interacting');
    });

    frame.addEventListener('pointermove', (e) => {
      const rect = frame.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;   // -1 .. 1
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;   // -1 .. 1
      const rx = (-ny * 4.5).toFixed(2);
      const ry = (nx * 5.5).toFixed(2);
      const px = (-nx * 10).toFixed(1);
      const py = (-ny * 7).toFixed(1);
      frame.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      frame.style.setProperty('--pan-x', `${px}px`);
      frame.style.setProperty('--pan-y', `${py}px`);
    });

    frame.addEventListener('pointerleave', () => {
      frame.classList.remove('is-interacting');
      frame.style.transform = '';
      frame.style.setProperty('--pan-x', '0px');
      frame.style.setProperty('--pan-y', '0px');
    });
  });
}

/* ================= INTERACTIVE COMMAND HUB (DYNAMIC TABBED OS) ================= */
function initCommandHub() {
  const tabs = Array.from(document.querySelectorAll('[data-hub-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-hub-panel]'));
  const navLinks = Array.from(document.querySelectorAll('[data-hub-link]'));
  const dock = document.getElementById('commandHub');
  if (!tabs.length || !panels.length) return;

  function switchHubTab(tabId, shouldScroll = false) {
    const valid = tabs.some((t) => t.dataset.hubTab === tabId);
    const target = valid ? tabId : 'demos';

    tabs.forEach((t) => {
      const active = t.dataset.hubTab === target;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });

    panels.forEach((p) => {
      const active = p.dataset.hubPanel === target;
      p.classList.toggle('active', active);
    });

    navLinks.forEach((a) => {
      a.classList.toggle('is-hub-active', a.dataset.hubLink === target);
    });

    if (target !== 'demos' && typeof window.stopCerebroAudio === 'function') {
      window.stopCerebroAudio();
    }

    if (shouldScroll && dock) {
      dock.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  tabs.forEach((t) => {
    t.addEventListener('click', () => switchHubTab(t.dataset.hubTab, true));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchHubTab(link.dataset.hubLink, true);
    });
  });

  window.switchHubTab = switchHubTab;

  // Demo sub-filter inside "Demos en Vivo"
  const demoBtns = Array.from(document.querySelectorAll('[data-demo-filter]'));
  const demoGroups = Array.from(document.querySelectorAll('[data-demo-group]'));
  demoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.demoFilter;
      demoBtns.forEach((b) => b.classList.toggle('active', b === btn));
      demoGroups.forEach((g) => {
        const match = f === 'all' || g.dataset.demoGroup === f;
        g.style.display = match ? '' : 'none';
      });
    });
  });

  switchHubTab('demos', false);
}

/* ================= CEREBRO HACKER LIVE BRAINWAVE SIMULATOR & GALLERY ================= */
function initCerebroShowcase() {
  const mainImg = document.getElementById('chMainImg');
  const mainCap = document.getElementById('chMainCap');
  const thumbs = Array.from(document.querySelectorAll('#chThumbs .ch-thumb'));

  thumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      thumbs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (mainImg && btn.dataset.src) {
        mainImg.src = btn.dataset.src;
        mainImg.alt = btn.dataset.cap || 'Captura real de Cerebro Hacker';
      }
      if (mainCap && btn.dataset.cap) {
        mainCap.textContent = btn.dataset.cap;
      }
    });
  });

  const BANDS = {
    delta: {
      hzLabel: 'DELTA · 2.5 Hz (180 / 182.5 Hz)',
      carrierL: 180,
      carrierR: 182.5,
      pulseHz: 2.5,
      harmonicHz: 0,
      colorA: '#38bdf8',
      colorB: '#818cf8',
      freqA: 1.5,
      freqB: 1.72,
      speed: 0.025,
      desc: '<strong>DELTA (0.5–4 Hz · Descanso profundo y recuperación):</strong> frecuencias lentas empleadas en sesiones nocturnas de relajación y regeneración.',
    },
    theta: {
      hzLabel: 'THETA · 6.0 Hz (240 / 246 Hz)',
      carrierL: 240,
      carrierR: 246,
      pulseHz: 6.0,
      harmonicHz: 0,
      colorA: '#a78bfa',
      colorB: '#38bdf8',
      freqA: 2.3,
      freqB: 2.65,
      speed: 0.036,
      desc: '<strong>THETA (4–8 Hz · Meditación profunda y creatividad):</strong> ideal para visualización guiada, calma mental profunda y desbloqueo creativo.',
    },
    alpha: {
      hzLabel: 'ALPHA · 10.0 Hz (300 / 310 Hz)',
      carrierL: 300,
      carrierR: 310,
      pulseHz: 10.0,
      harmonicHz: 0,
      colorA: '#34d399',
      colorB: '#38bdf8',
      freqA: 3.1,
      freqB: 3.55,
      speed: 0.048,
      desc: '<strong>ALPHA (8–14 Hz · Relajación consciente y Flow):</strong> estado óptimo para estudiar, absorber información y trabajar con mente despejada.',
    },
    beta: {
      hzLabel: 'BETA · 18.0 Hz + 741 Hz (Enfoque Láser)',
      carrierL: 320,
      carrierR: 338,
      pulseHz: 14.0,
      harmonicHz: 741,
      colorA: '#fbbf24',
      colorB: '#38bdf8',
      freqA: 4.5,
      freqB: 5.15,
      speed: 0.068,
      desc: '<strong>BETA (14–30 Hz + 741 Hz · Enfoque Láser):</strong> nuestro protocolo de concentración de alto cálculo, anula distracciones y sostiene el foco.',
    },
    gamma: {
      hzLabel: 'GAMMA · 40.0 Hz (Sincronía Cognitiva)',
      carrierL: 360,
      carrierR: 400,
      pulseHz: 20.0,
      harmonicHz: 0,
      colorA: '#f472b6',
      colorB: '#fbbf24',
      freqA: 6.4,
      freqB: 7.2,
      speed: 0.09,
      desc: '<strong>GAMMA (40 Hz · Alto rendimiento cognitivo):</strong> estimulación de máxima velocidad combinable con entrainment visual 40 Hz y coherencia cardíaca.',
    },
  };

  let curBandKey = 'alpha';
  let curBand = BANDS.alpha;
  const getBandText = (key) => {
    const base = BANDS[key] || BANDS.alpha;
    const ov = isEn() && window.TSS_I18N && window.TSS_I18N.CEREBRO_BANDS_EN && window.TSS_I18N.CEREBRO_BANDS_EN[key];
    return ov ? { ...base, ...ov } : base;
  };
  const bandBtns = Array.from(document.querySelectorAll('#chBandPills .ch-band-btn'));
  const hzEl = document.getElementById('chSimHz');
  const descEl = document.getElementById('chSimDesc');
  const audioBtn = document.getElementById('chAudioToggle');
  const audioIcon = document.getElementById('chAudioIcon');
  const audioLbl = document.getElementById('chAudioLbl');
  const audioStateEl = document.getElementById('chAudioState');
  const volInput = document.getElementById('chAudioVol');
  const volValEl = document.getElementById('chVolVal');

  /* --- REAL WEB AUDIO API ENGINE (STEREO BINAURAL + GENTLE ISOCHRONIC PULSE) --- */
  let audioCtx = null;
  let oscL = null;
  let oscR = null;
  let oscHarm = null;
  let harmGain = null;
  let lfoOsc = null;
  let lfoDepth = null;
  let pulseGain = null;
  let masterGain = null;
  let isAudioPlaying = false;

  function getVol() {
    const raw = Number(volInput ? volInput.value : 24);
    return Math.min(0.45, Math.max(0.03, (raw / 100) * 0.55));
  }

  function applyBandAudio() {
    if (!audioCtx || !isAudioPlaying) return;
    const now = audioCtx.currentTime;
    oscL?.frequency.setTargetAtTime(curBand.carrierL, now, 0.08);
    oscR?.frequency.setTargetAtTime(curBand.carrierR, now, 0.08);
    lfoOsc?.frequency.setTargetAtTime(curBand.pulseHz, now, 0.08);
    if (oscHarm && harmGain) {
      if (curBand.harmonicHz > 0) {
        oscHarm.frequency.setTargetAtTime(curBand.harmonicHz, now, 0.08);
        harmGain.gain.setTargetAtTime(0.14, now, 0.12);
      } else {
        harmGain.gain.setTargetAtTime(0.0001, now, 0.12);
      }
    }
    if (audioStateEl) {
      const prefix = isEn() ? (uiStr().audioPlayingPrefix || 'PLAYING LIVE') : 'SONANDO EN VIVO';
      audioStateEl.textContent = `${prefix} · ${curBand.carrierL} Hz / ${curBand.carrierR} Hz`;
    }
  }

  function startAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) {
        if (audioStateEl) audioStateEl.textContent = 'Tu navegador no soporta Web Audio API';
        return;
      }
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.linearRampToValueAtTime(getVol(), now + 0.25);

      pulseGain = audioCtx.createGain();
      pulseGain.gain.setValueAtTime(0.84, now);

      // Gentle isochronic amplitude modulation so the pulse is audible even on phone speakers
      lfoOsc = audioCtx.createOscillator();
      lfoOsc.type = 'sine';
      lfoOsc.frequency.setValueAtTime(curBand.pulseHz, now);
      lfoDepth = audioCtx.createGain();
      lfoDepth.gain.setValueAtTime(0.16, now);
      lfoOsc.connect(lfoDepth);
      lfoDepth.connect(pulseGain.gain);

      pulseGain.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      oscL = audioCtx.createOscillator();
      oscR = audioCtx.createOscillator();
      oscL.type = 'sine';
      oscR.type = 'sine';
      oscL.frequency.setValueAtTime(curBand.carrierL, now);
      oscR.frequency.setValueAtTime(curBand.carrierR, now);

      if (typeof audioCtx.createStereoPanner === 'function') {
        const panL = audioCtx.createStereoPanner();
        const panR = audioCtx.createStereoPanner();
        panL.pan.setValueAtTime(-1, now);
        panR.pan.setValueAtTime(1, now);
        oscL.connect(panL);
        panL.connect(pulseGain);
        oscR.connect(panR);
        panR.connect(pulseGain);
      } else {
        oscL.connect(pulseGain);
        oscR.connect(pulseGain);
      }

      oscHarm = audioCtx.createOscillator();
      oscHarm.type = 'sine';
      oscHarm.frequency.setValueAtTime(curBand.harmonicHz || 741, now);
      harmGain = audioCtx.createGain();
      harmGain.gain.setValueAtTime(curBand.harmonicHz > 0 ? 0.14 : 0.0001, now);
      oscHarm.connect(harmGain);
      harmGain.connect(pulseGain);

      oscL.start(now);
      oscR.start(now);
      oscHarm.start(now);
      lfoOsc.start(now);

      isAudioPlaying = true;
      window._cerebroAudioPlaying = true;
      audioBtn?.classList.add('playing');
      audioBtn?.setAttribute('aria-pressed', 'true');
      if (audioIcon) audioIcon.textContent = '🔇';
      if (audioLbl) audioLbl.textContent = isEn() ? (uiStr().audioMute || 'Mute sound') : 'Silenciar sonido';
      if (audioStateEl) {
        const prefix = isEn() ? (uiStr().audioPlayingPrefix || 'PLAYING LIVE') : 'SONANDO EN VIVO';
        audioStateEl.textContent = `${prefix} · ${curBand.carrierL} Hz / ${curBand.carrierR} Hz`;
      }
    } catch (err) {
      if (audioStateEl) audioStateEl.textContent = 'No se pudo iniciar audio en este dispositivo';
    }
  }

  function stopAudio() {
    if (!isAudioPlaying) return;
    isAudioPlaying = false;
    window._cerebroAudioPlaying = false;
    try {
      if (audioCtx && masterGain) {
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(masterGain.gain.value, now);
        masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.15);
      }
      const oldNodes = [oscL, oscR, oscHarm, lfoOsc];
      setTimeout(() => {
        oldNodes.forEach((n) => {
          try { n?.stop(); n?.disconnect(); } catch (_) {}
        });
      }, 180);
    } catch (_) {}
    oscL = oscR = oscHarm = lfoOsc = null;
    audioBtn?.classList.remove('playing');
    audioBtn?.setAttribute('aria-pressed', 'false');
    if (audioIcon) audioIcon.textContent = '🔊';
    if (audioLbl) audioLbl.textContent = isEn() ? (uiStr().audioPlay || 'Listen live sound') : 'Escuchar sonido real';
    if (audioStateEl) audioStateEl.textContent = isEn() ? (uiStr().audioPaused || 'Paused · Stereo + audible speaker pulse') : 'En pausa · Estéreo + pulso audible en altavoz';
  }

  window.stopCerebroAudio = stopAudio;

  audioBtn?.addEventListener('click', () => {
    if (isAudioPlaying) stopAudio();
    else startAudio();
  });

  volInput?.addEventListener('input', () => {
    if (volValEl) volValEl.textContent = `${volInput.value}%`;
    if (audioCtx && masterGain && isAudioPlaying) {
      masterGain.gain.setTargetAtTime(getVol(), audioCtx.currentTime, 0.05);
    }
  });

  function syncCerebroLang() {
    const bTxt = getBandText(curBandKey);
    if (hzEl) hzEl.textContent = bTxt.hzLabel;
    if (descEl) descEl.innerHTML = bTxt.desc;
    if (audioLbl) {
      audioLbl.textContent = isAudioPlaying
        ? (isEn() ? (uiStr().audioMute || 'Mute sound') : 'Silenciar sonido')
        : (isEn() ? (uiStr().audioPlay || 'Listen live sound') : 'Escuchar sonido real');
    }
    if (audioStateEl) {
      if (isAudioPlaying) {
        const prefix = isEn() ? (uiStr().audioPlayingPrefix || 'PLAYING LIVE') : 'SONANDO EN VIVO';
        audioStateEl.textContent = `${prefix} · ${curBand.carrierL} Hz / ${curBand.carrierR} Hz`;
      } else {
        audioStateEl.textContent = isEn()
          ? (uiStr().audioPaused || 'Paused · Stereo + audible speaker pulse')
          : 'En pausa · Estéreo + pulso audible en altavoz';
      }
    }
  }
  document.addEventListener('tss:langchange', syncCerebroLang);

  bandBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.band;
      if (!BANDS[key]) return;
      curBandKey = key;
      curBand = BANDS[key];
      bandBtns.forEach((b) => b.classList.toggle('active', b === btn));
      const bTxt = getBandText(key);
      if (hzEl) hzEl.textContent = bTxt.hzLabel;
      if (descEl) descEl.innerHTML = bTxt.desc;
      applyBandAudio();
    });
  });

  const canvas = document.getElementById('neuroWaveCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let phase = 0;
  function drawNeuro() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width || 460));
    const h = Math.max(96, Math.floor(rect.height || 118));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    ctx.clearRect(0, 0, w, h);
    // Subtle oscilloscope grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.09)';
    ctx.lineWidth = 1;
    for (let y = h / 4; y < h; y += h / 4) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const mid = h / 2;
    const amp = h * (isAudioPlaying ? 0.36 : 0.25);
    phase += curBand.speed * (isAudioPlaying ? 1.35 : 1);

    // Left ear carrier wave
    ctx.beginPath();
    for (let x = 0; x <= w; x += 3) {
      const t = (x / w) * Math.PI * 2 * curBand.freqA;
      const env = Math.sin((x / w) * Math.PI);
      const y = mid + Math.sin(t + phase) * amp * env;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = curBand.colorA;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Right ear offset wave (binaural beat)
    ctx.beginPath();
    for (let x = 0; x <= w; x += 3) {
      const t = (x / w) * Math.PI * 2 * curBand.freqB;
      const env = Math.sin((x / w) * Math.PI);
      const y = mid + Math.sin(t - phase * 0.85) * amp * 0.85 * env;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = curBand.colorB;
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = 0.78;
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Stereo ear labels + live audio indicator
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillStyle = curBand.colorA;
    ctx.fillText(`L ${curBand.carrierL}Hz`, 10, 16);
    if (isAudioPlaying) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#34d399';
      ctx.fillText(isEn() ? (uiStr().audioCanvasLive || '🔊 AUDIO LIVE') : '🔊 AUDIO ACTIVO', w / 2, 16);
      ctx.textAlign = 'left';
    }
    ctx.fillStyle = curBand.colorB;
    ctx.fillText(`R ${curBand.carrierR}Hz`, w - 62, 16);

    requestAnimationFrame(drawNeuro);
  }
  requestAnimationFrame(drawNeuro);
}

/* ================= DEEP-DIVE SYSTEM INSPECTOR MODAL (22 MODULES) ================= */
function initDeepDiveModal() {
  const modal = document.getElementById('deepDiveModal');
  const getItems = () => (isEn() && Array.isArray(window.DEEP_DIVE_ITEMS_EN) && window.DEEP_DIVE_ITEMS_EN.length
    ? window.DEEP_DIVE_ITEMS_EN
    : (window.DEEP_DIVE_ITEMS || []));
  if (!modal || !getItems().length) return;

  const closeBtn = document.getElementById('closeDeepDive');
  const metaEl = document.getElementById('ddMeta');
  const titleEl = document.getElementById('ddTitle');
  const mainImg = document.getElementById('ddMainImg');
  const imgCap = document.getElementById('ddImgCap');
  const thumbsWrap = document.getElementById('ddThumbs');
  const zoomBtn = document.getElementById('ddZoomImgBtn');
  const taglineEl = document.getElementById('ddTagline');
  const howList = document.getElementById('ddHowList');
  const modList = document.getElementById('ddModulesList');
  const stackTags = document.getElementById('ddStackTags');
  const deliverList = document.getElementById('ddDeliverList');
  const legalBox = document.getElementById('ddLegalBox');
  const counterEl = document.getElementById('ddCounter');
  const prevBtn = document.getElementById('ddPrevBtn');
  const nextBtn = document.getElementById('ddNextBtn');
  const addConfigBtn = document.getElementById('ddAddConfigBtn');
  const tabBtns = Array.from(document.querySelectorAll('[data-dd-tab]'));
  const tabPanels = {
    how: document.getElementById('ddTabHow'),
    modules: document.getElementById('ddTabModules'),
    stack: document.getElementById('ddTabStack'),
  };

  let currentIdx = 0;

  function setInnerTab(key) {
    tabBtns.forEach((b) => b.classList.toggle('active', b.dataset.ddTab === key));
    Object.entries(tabPanels).forEach(([k, el]) => {
      if (el) el.classList.toggle('hidden', k !== key);
    });
  }

  function renderGallery(item, photoIdx = 0) {
    const pics = item.gallery || [];
    const cur = pics[photoIdx] || pics[0];
    if (cur && mainImg) {
      mainImg.src = cur.src;
      mainImg.alt = cur.caption || item.title;
      if (imgCap) imgCap.textContent = cur.caption || '';
    }
    if (thumbsWrap) {
      if (pics.length > 1) {
        thumbsWrap.innerHTML = pics.map((pic, i) => `
          <button type="button" class="dd-thumb-btn ${i === photoIdx ? 'active' : ''}" data-dd-pic="${i}">
            <img src="${pic.src}" alt="${pic.caption || ''}">
          </button>
        `).join('');
        thumbsWrap.querySelectorAll('[data-dd-pic]').forEach((b) => {
          b.addEventListener('click', () => renderGallery(item, Number(b.dataset.ddPic)));
        });
      } else {
        thumbsWrap.innerHTML = '';
      }
    }
  }

  function openByIndex(idx) {
    const items = getItems();
    currentIdx = (idx + items.length) % items.length;
    const item = items[currentIdx];
    if (!item) return;

    metaEl.textContent = `${item.code} · ${item.group}`;
    titleEl.textContent = item.title;
    taglineEl.textContent = item.tagline;
    howList.innerHTML = (item.howItWorks || []).map((li) => `<li>${li}</li>`).join('');
    modList.innerHTML = (item.modules || []).map((li) => `<li>${li}</li>`).join('');
    stackTags.innerHTML = (item.stack || []).map((s) => `<span>${s}</span>`).join('');
    deliverList.innerHTML = (item.deliverables || []).map((d) => `<li>${d}</li>`).join('');

    if (item.legalNote) {
      legalBox.textContent = item.legalNote;
      legalBox.classList.remove('hidden');
    } else {
      legalBox.classList.add('hidden');
    }

    counterEl.textContent = `${currentIdx + 1} / ${getItems().length}`;
    renderGallery(item, 0);
    setInnerTab('how');

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-deep-dive]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = trigger.dataset.deepDive;
      const idx = getItems().findIndex((it) => it.id === targetId);
      if (idx >= 0) openByIndex(idx);
    });
  });

  tabBtns.forEach((b) => b.addEventListener('click', () => setInnerTab(b.dataset.ddTab)));
  prevBtn?.addEventListener('click', () => openByIndex(currentIdx - 1));
  nextBtn?.addEventListener('click', () => openByIndex(currentIdx + 1));
  closeBtn?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  function zoomCurrent() {
    if (mainImg && mainImg.src && typeof window.openLightboxImage === 'function') {
      window.openLightboxImage(mainImg.src, imgCap?.textContent || titleEl.textContent);
    }
  }
  mainImg?.addEventListener('click', zoomCurrent);
  zoomBtn?.addEventListener('click', zoomCurrent);

  addConfigBtn?.addEventListener('click', () => {
    const item = getItems()[currentIdx];
    close();
    if (item && typeof window.selectServiceAndConfigure === 'function') {
      window.selectServiceAndConfigure(item.serviceKey);
    }
  });

  document.addEventListener('tss:langchange', () => {
    if (!modal.classList.contains('hidden')) {
      openByIndex(currentIdx);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    const lb = document.getElementById('imgLightbox');
    if (lb && !lb.classList.contains('hidden')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') openByIndex(currentIdx + 1);
    if (e.key === 'ArrowLeft') openByIndex(currentIdx - 1);
  });
}

/* ================= BOTS DE TRADING LIVE RELOJ COCKPIT SHOWCASE ================= */
function initBotsTradingShowcase() {
  const canvas = document.getElementById('botCockpitCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const badgeEl = document.getElementById('botHudBadge');
  const metricsEl = document.getElementById('botHudMetrics');
  const descEl = document.getElementById('botHudDesc');
  const ddBtn = document.getElementById('botHudOpenDeepDive');
  const triggers = Array.from(document.querySelectorAll('[data-bot-key]'));

  const BOTS = {
    aurum: {
      badge: 'AURUM 2 · XAUUSD (ORO MT5)',
      symbol: 'XAUUSD',
      sub: 'ORO · METALES',
      colorA: '#fbbf24',
      colorB: '#38bdf8',
      deepId: 'bot_aurum2',
      metrics: '<span>ACTIVO: <strong>XAUUSD / GOLD</strong></span><span>MOTOR: <strong>Python + MQL5 Copier</strong></span><span>LATENCIA: <strong>14 ms · 0 ZOMBIS</strong></span>',
      desc: '<strong>Aurum 2 (Oro · XAUUSD):</strong> motor Python conectado a MetaTrader 5 con contexto multi-activo (metales/divisas y calendario macro), Reloj Cockpit HUD en vivo, Copier nativo <code>Aurum2_Copier.mq5</code> y auto-resolución de símbolo por bróker.',
      speed: 0.028,
      amp: 0.24,
    },
    kronos: {
      badge: 'KRONOS · BTCUSD (CRIPTO 24/7)',
      symbol: 'BTCUSD',
      sub: 'BITCOIN · 24/7',
      colorA: '#a78bfa',
      colorB: '#fbbf24',
      deepId: 'bot_kronos',
      metrics: '<span>ACTIVO: <strong>BTCUSD / BTCUSDT</strong></span><span>MOTOR: <strong>Dual-Engine + Ledger</strong></span><span>UPTIME: <strong>24/7 · 365 DÍAS</strong></span>',
      desc: '<strong>Kronos BTC (Bitcoin 24/7 · BTCUSD/BTCUSDT):</strong> arquitectura Dual-Engine ininterrumpida los 365 días, caché persistente de velas, Signal Hub con Ledger auditable de eventos, cifrado dedicado y workers headless aislados.',
      speed: 0.036,
      amp: 0.29,
    },
    nexus: {
      badge: 'NEXUS USA · NAS100 & SPX500',
      symbol: 'NAS100',
      sub: 'SPX500 · WALL ST.',
      colorA: '#38bdf8',
      colorB: '#34d399',
      deepId: 'bot_nexus',
      metrics: '<span>ACTIVOS: <strong>NAS100 · SPX500</strong></span><span>MOTOR: <strong>NexusUSA_Copier.mq5</strong></span><span>MAPEO: <strong>USTEC / US100 / US500</strong></span>',
      desc: '<strong>Nexus USA (Índices EE. UU. · NAS100 y SPX500):</strong> motor cuantitativo para Nasdaq 100 y S&amp;P 500 con Copier nativo MQL5, traducción automática de sufijos por bróker, Signal Hub, Ledger y telemetría móvil.',
      speed: 0.032,
      amp: 0.26,
    },
    ares: {
      badge: 'ARES BIONIC PRO · FOREX MULTI-PAR',
      symbol: 'EURUSD',
      sub: '9 PARES · HWID v2',
      colorA: '#34d399',
      colorB: '#38bdf8',
      deepId: 'bot_ares',
      metrics: '<span>ACTIVOS: <strong>EURUSD · GBPUSD · USDJPY +6</strong></span><span>SEGURIDAD: <strong>HWID · 1-CLIC</strong></span><span>TERMINAL: <strong>SAAS v2 AISLADA</strong></span>',
      desc: '<strong>Ares Bionic Pro (Forex Multi-Par):</strong> terminal SaaS v2 sobre divisas principales y cruces (EURUSD, GBPUSD, USDJPY, GBPJPY, AUDUSD, AUDCAD, USDCAD, USDCHF, EURJPY) con feed propio, Gateway móvil y licencias HWID.',
      speed: 0.03,
      amp: 0.22,
    },
  };

  let curKey = 'aurum';
  let cur = BOTS.aurum;
  const getBotView = (key) => {
    const base = BOTS[key] || BOTS.aurum;
    const ov = isEn() && window.TSS_I18N && window.TSS_I18N.BOTS_HUD_EN && window.TSS_I18N.BOTS_HUD_EN[key];
    return ov ? { ...base, ...ov } : base;
  };

  function selectBot(key) {
    if (!BOTS[key]) return;
    curKey = key;
    cur = BOTS[key];
    const view = getBotView(key);
    triggers.forEach((el) => el.classList.toggle('active', el.dataset.botKey === key));
    if (badgeEl) badgeEl.textContent = view.badge;
    if (metricsEl) metricsEl.innerHTML = view.metrics;
    if (descEl) descEl.innerHTML = view.desc;
    if (ddBtn) ddBtn.dataset.deepDive = cur.deepId;
  }

  triggers.forEach((el) => {
    el.addEventListener('click', () => selectBot(el.dataset.botKey));
  });
  document.addEventListener('tss:langchange', () => selectBot(curKey));

  let t = 0;
  function drawHud() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width || 520));
    const h = Math.max(130, Math.floor(rect.height || 152));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    t += cur.speed;
    ctx.clearRect(0, 0, w, h);

    // Subtle telemetry grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let y = h / 4; y < h; y += h / 4) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Left Radial Reloj Cockpit Gauge
    const cx = Math.min(76, w * 0.22);
    const cy = h * 0.5;
    const r = Math.min(52, h * 0.36);

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 6;
    ctx.stroke();

    const startA = -Math.PI * 0.75 + Math.sin(t * 0.6) * 0.18;
    const endA = startA + Math.PI * 1.45;
    ctx.beginPath();
    ctx.arc(cx, cy, r, startA, endA);
    ctx.strokeStyle = cur.colorA;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Inner counter-rotating orbit
    ctx.beginPath();
    ctx.arc(cx, cy, r - 11, -t * 1.4, -t * 1.4 + Math.PI * 0.9);
    ctx.strokeStyle = cur.colorB;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 12px "Orbitron", sans-serif';
    ctx.fillText(cur.symbol, cx, cy + 2);
    ctx.fillStyle = cur.colorA;
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillText('SYNC OK', cx, cy + 16);

    // Right live multi-wave telemetry stream
    const gx = cx + r + 24;
    const gw = Math.max(100, w - gx - 16);
    const mid = h * 0.54;
    const amp = h * cur.amp;

    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const px = gx + (i / 48) * gw;
      const py = mid - (i / 48) * 18 + Math.sin(i * 0.28 + t * 2.2) * (amp * 0.55) + Math.cos(i * 0.14 - t) * (amp * 0.35);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = cur.colorA;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Secondary reference channel
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const px = gx + (i / 48) * gw;
      const py = mid + 10 - (i / 48) * 12 + Math.cos(i * 0.22 + t * 1.6) * (amp * 0.38);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = cur.colorB;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.72;
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Header label on stream
    const streamView = getBotView(curKey);
    const streamPrefix = isEn() ? (uiStr().hudStreamPrefix || 'TECHNICAL TELEMETRY') : 'TELEMETRÍA TÉCNICA';
    ctx.textAlign = 'left';
    ctx.fillStyle = cur.colorB;
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.fillText(`${streamPrefix} · ${streamView.sub}`, gx, 20);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#34d399';
    ctx.fillText('● DEMO LIVE', w - 14, 20);

    requestAnimationFrame(drawHud);
  }
  requestAnimationFrame(drawHud);
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNav();
  initCommandHub();
  initTechBackdrop();
  initHeroCanvas();
  initTechCards();
  initInteractiveMedia();
  initLiveQuantScene();
  initBotsTradingShowcase();
  initCerebroShowcase();
  initCyberDecode();
  initCockpit();
  initSolutionFilters();
  initConfigurator();
  initLegalModal();
  initImageLightbox();
  initDeepDiveModal();

  // Bilingual ES / EN toggle + automatic browser language detection
  const langBtn = document.getElementById('langToggle');
  if (langBtn && typeof window.applyLanguage === 'function') {
    langBtn.addEventListener('click', () => {
      const next = window.TSS_LANG === 'en' ? 'es' : 'en';
      window.applyLanguage(next, true);
    });
  }
  if (typeof window.applyLanguage === 'function' && typeof window.detectInitialLang === 'function') {
    window.applyLanguage(window.detectInitialLang(), false);
  }
});
