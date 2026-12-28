/* ==========================================================================
   Technology Solutions & Software — Deep-Dive Inspector Catalog (EN, 22 Items)
   Full executive English parity with deep_dive_data.js
   ========================================================================== */

window.DEEP_DIVE_ITEMS_EN = [
  /* ===================== 4 TRADING BOTS (SAAS TOWER FLEET) ===================== */
  {
    id: 'bot_aurum2',
    group: 'TRADING BOT · PRECIOUS METALS',
    code: 'BOT.01 · AURUM 2 (GOLD)',
    title: 'Aurum 2 — Gold Algorithmic Engine (XAUUSD) & Cockpit Clock HUD',
    serviceKey: 'quant_software',
    accent: 'gold',
    tagline: 'Multi-tenant SaaS infrastructure operating on spot Gold (XAUUSD / GOLD) on MetaTrader 5 with a real-time Cockpit Clock HUD, native MQL5 Copier, broker symbol auto-resolution and isolated per-client Signal Hub.',
    gallery: [
      { src: 'assets/bots/bot_aurum2_hud.png', caption: 'Aurum 2 technical overview: Cockpit Clock HUD, XAUUSD telemetry, MQL5 Copier and multi-tenant Signal Hub.' },
      { src: 'assets/spot_quant_tower.png', caption: 'Remote supervision from the Mobile Control Tower with ON/OFF switches and Zero-Zombie RAM watchdogs.' }
    ],
    howItWorks: [
      '<strong>Supported market &amp; assets:</strong> engineered for <strong>Gold (<code>XAUUSD</code> / <code>GOLD</code>)</strong> with multi-asset reference context (<code>USDX</code>, <code>XAGUSD</code>) and integrated macro calendar.',
      '<strong>Real-time Cockpit Clock HUD:</strong> dedicated visual interface showing live engine state, MetaTrader 5 bridge synchronization and process health.',
      '<strong>Native <code>Aurum2_Copier.mq5</code> + Broker Auto-Resolver:</strong> automatically adapts symbol suffixes and naming across different brokers with zero manual friction.',
      '<strong>Isolated SaaS architecture (zero strategy disclosure):</strong> each account runs in its own headless worker under a verified VIP license; internal proprietary logic is never exposed and we build equivalent architectures tailored to each client’s own rules.'
    ],
    modules: [
      'Low-latency Python engine connected to MetaTrader 5 for Gold (XAUUSD / GOLD)',
      'Native Aurum2_Copier.mq5 with multi-broker symbol auto-resolution',
      'Live web Cockpit Clock HUD and instant Telegram status alerts',
      'Multi-tenant Signal Hub, isolated headless workers and VIP license manager'
    ],
    stack: ['Python + MT5 API', 'MQL5 Native Copier', 'Cockpit Clock HUD', 'Signal Hub SaaS', 'Zero-Zombie VPS'],
    deliverables: [
      'Custom engineering of MT5/Python engines, MQL5 Copiers or Cockpit HUDs built to your technical rules',
      'Dedicated VPS deployment with account isolation and verifiable historical backtesting',
      '100% exclusive user control over broker, risk settings and licensing'
    ],
    legalNote: 'CNMV / MiFID II / ESMA Notice: We present software engineering architecture and supported technical assets without disclosing strategy or promising returns. We do not provide financial advice or discretionary capital management.'
  },
  {
    id: 'bot_kronos',
    group: 'TRADING BOT · 24/7 CRYPTO',
    code: 'BOT.02 · KRONOS BTC',
    title: 'Kronos BTC — 24/7 Bitcoin Dual-Engine Architecture & Auditable Ledger',
    serviceKey: 'quant_software',
    accent: 'purple',
    tagline: 'Quantitative technical infrastructure engineered for uninterrupted 365-day operation on Bitcoin (BTCUSD / BTCUSDT), equipped with a Signal Hub, auditable event Ledger, dedicated encryption layer and autonomous licensing.',
    gallery: [
      { src: 'assets/bots/bot_kronos_hud.png', caption: 'Kronos BTC architecture: 24/7 Dual-Engine, Signal Hub, auditable Ledger and dedicated encryption.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'Multi-tenant orchestration connected to the License Hub with expiration and instant revocation.' }
    ],
    howItWorks: [
      '<strong>Continuous 24/7 market:</strong> engineered specifically for <strong>Bitcoin (<code>BTCUSD</code> / <code>BTCUSDT</code>)</strong>, running nonstop through nights and weekends with persistent candle caching.',
      '<strong>Signal Hub + Auditable Ledger (<code>kronos_signal_ledger.py</code>):</strong> every technical event is timestamped in auditable format for complete traceability and fast diagnostics.',
      '<strong>Dedicated encryption &amp; headless workers:</strong> includes a custom cryptographic module (<code>kronos_crypto.py</code>), per-client data isolation and anti-collision process locks.',
      '<strong>Autonomous licensing:</strong> issue, renew and revoke VIP access straight from the Control Tower without affecting other accounts.'
    ],
    modules: [
      'Dual-Engine architecture for Bitcoin (BTCUSD / BTCUSDT) running 24/7/365',
      'Centralized Signal Hub + auditable JSONL event Ledger &amp; live telemetry',
      'Dedicated encryption layer, market cache and anti-collision process locking',
      'Isolated per-subscriber headless workers and independent license manager'
    ],
    stack: ['Python Dual-Engine', 'BTCUSD / BTCUSDT Feed', 'Auditable Signal Ledger', 'Dedicated Crypto Layer', 'Multi-Tenant SaaS'],
    deliverables: [
      'Custom 24/7 crypto software architecture coded to your own technical specifications',
      'Signal Hub with auditable event log, mobile telemetry and Telegram alerts',
      'Hardened VPS infrastructure with auto-recovery watchdog and exclusive client control'
    ],
    legalNote: 'CNMV / MiFID II / ESMA Notice: Crypto-assets involve high volatility and risk of loss. We exclusively provide custom technical software engineering under client control, without financial advice or fund management.'
  },
  {
    id: 'bot_nexus',
    group: 'TRADING BOT · US INDICES',
    code: 'BOT.03 · NEXUS USA',
    title: 'Nexus USA — Nasdaq 100 (NAS100) & S&P 500 (SPX500) Engines',
    serviceKey: 'quant_software',
    accent: 'cyan',
    tagline: 'Quantitative software platform focused on Wall Street’s two benchmark indices (NAS100 & SPX500), equipped with native MQL5 Copier, smart multi-broker symbol translation, Signal Hub Ledger and full client isolation.',
    gallery: [
      { src: 'assets/bots/bot_nexus_hud.png', caption: 'Nexus USA technical telemetry: dual NAS100 & SPX500 support with NexusUSA_Copier.mq5 and suffix mapping.' },
      { src: 'assets/spot_quant_tower.png', caption: 'Centralized mobile Control Tower supervision with ON/OFF switches and memory checks.' }
    ],
    howItWorks: [
      '<strong>Core US equity indices:</strong> engineered for <strong>Nasdaq 100 (<code>NAS100</code>)</strong> and <strong>S&amp;P 500 (<code>SPX500</code>)</strong> with per-instrument telemetry.',
      '<strong>Native <code>NexusUSA_Copier.mq5</code> with broker mapping:</strong> automatically resolves symbol variants across brokers (<code>NAS100</code>, <code>USTEC</code>, <code>US100</code>, <code>NDX</code> and <code>SPX500</code>, <code>SP500</code>, <code>US500</code>).',
      '<strong>Signal Hub + Ledger + Encryption:</strong> decoupled multi-tenant architecture with auditable technical signal logs, historical caching and strict account isolation.',
      '<strong>Ownership &amp; control:</strong> clients retain 100% control over their broker account and risk; we replicate this architecture turnkey for your own trading rules.'
    ],
    modules: [
      'Dual engine for US indices: Nasdaq 100 (NAS100) and S&amp;P 500 (SPX500)',
      'Native NexusUSA_Copier.mq5 with automatic multi-broker symbol translation',
      'Centralized Signal Hub, auditable Ledger and dedicated encryption layer',
      'Isolated workers, independent VIP licenses and Mobile Control Tower telemetry'
    ],
    stack: ['Python + MT5', 'NexusUSA_Copier.mq5', 'Auto-Symbol Mapper', 'Signal Hub & Ledger', '24/7 Cloud VPS'],
    deliverables: [
      'Custom technical software &amp; MQL5 Copiers for indices, commodities or currencies',
      'Multi-broker symbol mapper, live web telemetry and dedicated license engine',
      'Delivery under exclusive client ownership with full technical documentation'
    ],
    legalNote: 'CNMV / MiFID II / ESMA Notice: Exclusively technical software and cloud infrastructure engineering under user control. No investment services or recommendations.'
  },
  {
    id: 'bot_ares',
    group: 'TRADING BOT · FOREX CURRENCIES',
    code: 'BOT.04 · ARES BIONIC PRO',
    title: 'Ares Bionic Pro — Multi-Pair Forex SaaS Terminal & HWID v2 Licenses',
    serviceKey: 'quant_software',
    accent: 'emerald',
    tagline: 'Multi-tenant SaaS Terminal (v2) covering major and cross Forex currency pairs (EURUSD, GBPUSD, USDJPY, GBPJPY, AUDUSD, AUDCAD, USDCAD, USDCHF, EURJPY) with custom real-time market feed, mobile Gateway and HWID license security.',
    gallery: [
      { src: 'assets/bots/bot_ares_hud.png', caption: 'Ares Bionic Pro SaaS Terminal v2: multi-pair Forex matrix, mobile Gateway and HWID license shield.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'License console with live metrics (active, expiring in 24h, expired) and 1-click remote revocation.' }
    ],
    howItWorks: [
      '<strong>Multi-pair Forex coverage:</strong> engineered to support major and cross currency pairs (<code>EURUSD</code>, <code>GBPUSD</code>, <code>USDJPY</code>, <code>GBPJPY</code>, <code>AUDUSD</code>, <code>AUDCAD</code>, <code>USDCAD</code>, <code>USDCHF</code>, <code>EURJPY</code>) with a dedicated live market feed.',
      '<strong>SaaS Terminal v2 + Mobile Gateway:</strong> every subscriber accesses their private mobile/desktop dashboard with full session isolation and user-owned broker credentials.',
      '<strong>HWID binding &amp; instant revocation:</strong> each license binds to a unique client HWID with automated expiration and 1-click remote revocation from the Control Tower.',
      '<strong>Replicable SaaS foundation:</strong> ideal for academies, trading desks or tech companies packaging proprietary FX tools into a professional subscription SaaS.'
    ],
    modules: [
      'Real-time multi-pair market feed for major and cross Forex currencies',
      'Responsive SaaS Terminal v2 with mobile Gateway and full per-client isolation',
      'HWID license manager with 24h expiration alerts and 1-click revocation',
      '24/7 independent workers with RAM monitoring and automatic recovery'
    ],
    stack: ['Python SaaS v2', 'Forex Market Feed', 'HWID License Engine', 'Mobile Gateway PWA', 'Tailscale / HTTPS'],
    deliverables: [
      'Custom branded multi-tenant SaaS terminal tailored to your own technical rules',
      'Master HWID license manager with live alerts and mobile dashboard',
      'Isolated cloud infrastructure verified end-to-end'
    ],
    legalNote: 'CNMV / MiFID II / ESMA Notice: Pure software engineering and SaaS infrastructure under user control. No investment advice, no third-party fund management and no retail binary options marketed in the EU.'
  },

  /* ===================== 6 REAL APPS & OWN MODULES ===================== */
  {
    id: 'app_cerebro_hacker',
    group: 'OWN APP · NEURO-AUDIO & AI',
    code: 'APP.01 · NATIVE PWA',
    title: 'Cerebro Hacker — Neuro-Acoustic Lab & Cognitive Focus PWA',
    serviceKey: 'web_saas',
    accent: 'purple',
    tagline: 'Installable web/mobile app (5 master wings & 20+ native modules, 0 external dependencies) combining live stereo binaural synthesis, Classic Lab (11 submodules + Gregorian Chants), Quantum Module with 2nd AI, Code Directory, Hall of Masters and Vault of the Word.',
    gallery: [
      { src: 'assets/apps/app_cerebro_hacker_modules.png', caption: 'Full uncropped overview of all 5 master wings: Classic Lab, Quantum Module, Code Directory, Hall of Masters and Vault of the Word.' },
      { src: 'assets/apps/app_cerebro_hacker_main.png', caption: 'Main console: 5 brainwave band selector (Delta, Theta, Alpha, Beta, Gamma) with precision stereo synthesis.' },
      { src: 'assets/apps/app_cerebro_hacker_lab.png', caption: 'Complete Classic Neuro-Acoustic Lab (11 submodules): AI Protocol, Soundscapes, 9 Solfeggio, Affirmations, Isochronic, Schumann 432 Hz, EMDR, Subliminal, 40 Hz, Coherence & Gregorian Chants.' },
      { src: 'assets/apps/app_cerebro_hacker_cuantico.png', caption: 'Expanded Quantum Module: Quantum Brain (2nd AI), Energy Center Tuner, Pineal Breathing and visual Kaleidoscope.' },
      { src: 'assets/apps/app_cerebro_hacker_directorio.png', caption: 'Complete Frequency Code Directory with AI-assisted activation.' }
    ],
    howItWorks: [
      '<strong>Real-time native Web Audio engine:</strong> synthesizes pure stereo sine waves right inside the mobile or desktop browser (zero heavy MP3s or server lag), delivering true binaural beats on headphones and audible isochronic pulses on speakers.',
      '<strong>5 Mental State Presets:</strong> Delta (0.5–4 Hz deep rest), Theta (4–8 Hz meditation &amp; creativity), Alpha (8–14 Hz calm flow &amp; study), Beta (14–30 Hz + 741 Hz laser focus) and Gamma (40 Hz peak cognitive synchrony).',
      '<strong>Dual Integrated AI:</strong> users describe how they feel or their focus goal and the AI instantly composes a custom session combining frequencies, soundscapes and synchronized affirmations.',
      '<strong>Full Audiovisual Ecosystem:</strong> fullscreen visual Kaleidoscope, Heart Coherence breathing guide, 9 Solfeggio tones (174–963 Hz), Schumann 7.83 Hz, 432 Hz tuning, Gregorian Chants and shareable session links.',
      '<strong>What it proves for your business:</strong> live proof of our ability to build <strong>complex PWA apps for wellness, real-time audio, coaching, education or subscriptions</strong> ready for iOS/Android with 0% App Store commission.'
    ],
    modules: [
      '5 Live Brainwave Bands (Delta, Theta, Alpha, Beta 741 Hz, Gamma 40 Hz)',
      'Dual AI Symptom &amp; Intention Protocol Builder',
      '9 Solfeggio Frequencies (174–963 Hz) + Isochronic Tones + Schumann 7.83 Hz + 432 Hz',
      'Bilateral Audio EMDR, 40 Hz Visual Entrainment, Heart Coherence &amp; Gregorian Chants',
      'Quantum Module, Fullscreen Visual Kaleidoscope, Code Directory, Hall of Masters &amp; Vault of the Word',
      'Voice-linked with JARVIS and instant shareable session URLs'
    ],
    stack: ['Native Web Audio API', 'Installable PWA', 'Dual AI Protocols', '60fps Visual Canvas', 'Neural Voice TTS', 'Zero-Dependency Engine'],
    deliverables: [
      'Custom interactive mobile/PWA apps for wellness, audio, coaching, education or SaaS',
      'High-impact dark UI optimized for iPhone, Android and desktop',
      'Custom AI integration, subscription gateways and 100% source ownership'
    ],
    legalNote: 'EU / Spain Notice: Cerebro Hacker is a wellness, relaxation, neuro-audio and personal focus technology app. It is not a medical device and does not replace professional medical advice or treatment.'
  },
  {
    id: 'app_fumigaciones',
    group: 'SECTOR APP · QR QUOTER',
    code: 'APP.02 · LIVE QUOTER',
    title: 'Pest Control & Instant Sector-Specific Quoter Apps',
    serviceKey: 'web_saas',
    accent: 'emerald',
    tagline: 'Mobile visual diagnosis and instant WhatsApp/Telegram quoting app built for pest control companies — 100% replicable for remodeling, HVAC, cleaning, clinics, auto shops or moving companies.',
    gallery: [
      { src: 'assets/apps/app_fumigaciones.png', caption: 'Real mobile capture of D.E.C. Pest Control app: visual diagnosis by pest type, treatment cards and direct WhatsApp/Telegram actions.' }
    ],
    howItWorks: [
      '<strong>Zero-friction QR or link access:</strong> customers scan a QR code on a flyer, van, card or website and open the app instantly with no download required.',
      '<strong>Guided visual diagnosis:</strong> users tap their exact issue with clear treatment, safety and warranty explanations.',
      '<strong>Direct WhatsApp/Telegram lead capture:</strong> one tap sends a structured quote/visit summary straight to your sales team or 24/7 AI Agent.'
    ],
    modules: [
      'Interactive visual catalog with instant problem/service filters',
      'Treatment detail cards covering safety, turnaround and warranty',
      'Direct prefilled WhatsApp &amp; Telegram booking/quote buttons',
      'Rapidly customizable template for any local service business'
    ],
    stack: ['Mobile-First PWA', 'Interactive Catalog', 'Instant QR', 'WhatsApp & Telegram Bridge'],
    deliverables: [
      'Custom branded quoter app with your real services and pricing',
      'Print-ready vectorized QR code for vans, cards and storefronts',
      'Optional 24/7 AI Agent integration to answer quotes automatically'
    ]
  },
  {
    id: 'app_menus_reservas',
    group: 'HOSPITALITY & MOBILITY APPS',
    code: 'APP.03 · 0% COMMISSION',
    title: '0% Commission Smart Menus, Plug & Play Bookings & Vente Conmigo',
    serviceKey: 'ar_3d',
    accent: 'cyan',
    tagline: 'Production mobile solutions for hospitality, hotels, clinics and transport: luxury digital menus with zero middleman fees, automated WhatsApp bookings, AI Selfie and verified mobility apps.',
    gallery: [
      { src: 'assets/apps/app_menu_inteligente.png', caption: 'Real capture of Smart Menu (Pulpería Élite): editorial luxury aesthetic, category navigation and 0% commission cart.' },
      { src: 'assets/eco_mesaviva.png', caption: '3D Augmented Reality integration (Mesa Viva AR): diners project full-scale 3D dishes right onto their table.' }
    ],
    howItWorks: [
      '<strong>Eliminate 25%–35% delivery/platform commissions:</strong> guests order from table, hotel room or home via QR and orders reach kitchen/WhatsApp/Telegram in seconds.',
      '<strong>Plug &amp; Play WhatsApp Reservations:</strong> AI agent checks availability, confirms tables or appointments (restaurants, salons, dentists, clinics) and sends reminders.',
      '<strong>Vente Conmigo &amp; AI Selfie:</strong> mobile architecture ready for verified mobility/ride apps and viral AI Selfie engagement for venues and events.'
    ],
    modules: [
      'Mobile-first luxury digital menu with instant cart &amp; 0% order fees',
      'WebXR 3D Augmented Reality compatible directly in mobile browsers',
      'Automated 24/7 WhatsApp booking &amp; appointment engine',
      'Mobility/transfer apps (Vente Conmigo) + AI Selfie loyalty modules'
    ],
    stack: ['Web Apps / PWA', 'WebXR 3D', 'AI WhatsApp Booking', 'Telegram Kitchen Alerts'],
    deliverables: [
      'Custom digital menu or reservation app styled to your brand identity',
      'Fast admin panel to edit dishes, pricing, allergens &amp; availability',
      'Live WhatsApp/Telegram order &amp; booking notifications'
    ]
  },
  {
    id: 'app_jarvis_dgt',
    group: 'COGNITIVE VOICE & AI TRAINING',
    code: 'APP.04 · JARVIS & TUTORS',
    title: 'Cognitive JARVIS (Ray-Ban Meta / Mobile) & AI Voice Tutors',
    serviceKey: 'ai_agents',
    accent: 'gold',
    tagline: 'Hands-free executive voice assistant connected live to your systems, email and WhatsApp — alongside voice AI tutor apps for driving schools, academies and corporate training.',
    gallery: [
      { src: 'assets/spot_ai_funnel.png', caption: 'Bidirectional neural voice engine linked to live business channels, email and systems.' },
      { src: 'assets/eco_content_agents.png', caption: '24/7 conversational voice and messaging ecosystem responding in seconds.' }
    ],
    howItWorks: [
      '<strong>Hands-free on Ray-Ban Meta smart glasses or mobile:</strong> speak naturally and JARVIS executes real actions over low-latency WebSocket audio with a rich neural baritone voice.',
      '<strong>Real voice-driven executive arms:</strong> toggle bots ON/OFF, query live telemetry, read &amp; trash specific Gmail emails by voice, read/send WhatsApp messages, save Telegram notes and trigger Cerebro Hacker sessions.',
      '<strong>«News Briefing» &amp; «Client Demo» buttons:</strong> delivers a spoken daily operational briefing in one tap or switches to live sales demo mode in front of prospects.',
      '<strong>AI Voice Tutors (DGT model):</strong> replicable for academies, exam prep and corporate training where AI explains study guides, grades tests and answers spoken questions 24/7.'
    ],
    modules: [
      'Low-latency WebSocket voice streaming for Ray-Ban Meta, Bluetooth headsets &amp; mobile',
      'Spoken «News Briefing» + Live «Client Demo» mode',
      'Voice controls: bots ON/OFF, Gmail read/delete, WhatsApp &amp; Telegram actions',
      'Auto-resurrection Watchdog recovering services in milliseconds',
      'Knowledge-base AI voice tutors for schools, licensing exams and teams'
    ],
    stack: ['FastAPI WebSocket', 'Edge-TTS Neural Voice', 'DeepSeek + Gemini STT', 'Gmail IMAP/SMTP', 'Ray-Ban Meta Ready'],
    deliverables: [
      'Executive voice assistant linked to your company APIs, inbox or control panels',
      'Or custom AI voice tutor trained on your academy’s manuals and exams',
      'Secure 24/7 deployment with automated crash watchdog'
    ]
  },
  {
    id: 'app_sentinel_ssh',
    group: 'MOBILE DAC · TOTAL CONTROL',
    code: 'APP.05 · SENTINEL & SSH',
    title: 'Monitor Sentinel HD, Live Visual Mirror & Mobile SSH Console',
    serviceKey: 'control_tower',
    accent: 'cyan',
    tagline: 'Supervise your own offices, servers and workstations directly from your smartphone browser: HD video feed, live Visual Mirror, device controls, SSH console and remote terminal with zero third-party licensing fees.',
    gallery: [
      { src: 'assets/spot_quant_tower.png', caption: 'Unified Mobile Control Tower with ON/OFF switches, live telemetry and encrypted access.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'Secure HTTPS tunnel & encrypted VPN architecture to manage your entire stack from mobile.' }
    ],
    howItWorks: [
      '<strong>Monitor Sentinel HD:</strong> live visual feed from your own office/operations hardware with 1-tap start/stop from your mobile dashboard.',
      '<strong>Live Visual Mirror:</strong> view your PC or server screen live from mobile without paying for costly TeamViewer licenses or exposing public ports.',
      '<strong>Mobile SSH Console &amp; Hardware Control:</strong> execute server commands on the spot (CPU, disk, network, error logs), wake owned devices and restart bridges remotely.',
      '<strong>Remote Command Terminal (<code>INTERCOMT</code>):</strong> dispatch instructions straight from smartphone to workstation with real-time history.'
    ],
    modules: [
      'Monitor Sentinel HD live stream with start/stop/wake controls',
      'Live Visual Mirror of owned server and workstation screens',
      'Built-in mobile browser SSH console (CPU, disk, network, logs &amp; commands)',
      'Remote command terminal (<code>INTERCOMT</code>) &amp; physical RAM/PID verification',
      'Private access via encrypted HTTPS tunnel and Tailscale VPN'
    ],
    stack: ['Mobile DAC PWA', 'HD Stream / Visual Mirror', 'Encrypted Remote SSH', 'Tailscale VPN', 'Cloudflare Tunnel'],
    deliverables: [
      'Custom corporate mobile control panel for your servers, PCs and critical systems',
      'End-to-end encrypted access without opening router ports',
      'Zero-Zombie process watchdog with instant Telegram alerts'
    ]
  },
  {
    id: 'app_comisiones_embalse',
    group: 'MOBILE DAC · BILLING & B2B',
    code: 'APP.06 · COMMISSIONS & TALENT',
    title: 'Commission Billing, Exportable B2B Vault & Talent Engine',
    serviceKey: 'control_tower',
    accent: 'emerald',
    tagline: 'Financial and operational command module that computes commission settlements live, manages a segmented B2B account vault exportable via email, and runs dedicated HR/talent & partner acquisition pipelines.',
    gallery: [
      { src: 'assets/eco_b2b_engine.png', caption: 'B2B intelligence engine, segmented vault and active AI listening with live alerts.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'Direct link with active licenses, billing cycles and automated commission splits.' }
    ],
    howItWorks: [
      '<strong>Automated Commission Accounting:</strong> configurable percentage rates cross-check active clients, billing dates and metrics to calculate settlements automatically without manual spreadsheets.',
      '<strong>Exportable B2B Vault Planner:</strong> filter your corporate database by country, industry niche and exact volume, receiving a clean batch straight to your inbox in one click.',
      '<strong>HR Talent &amp; Niche Partner Engine:</strong> specialized workflows to source candidates/CVs, sales reps or partners backed by an «AI Ear» that flags interested replies.'
    ],
    modules: [
      'Live billing table with cycles, adjustable commission rate and settlement calculation',
      'Filterable B2B vault by country, niche &amp; volume with automatic email export',
      'HR Talent Engine (CVs), Niche B2B Recruiter and partner follow-up',
      'Connected alongside authorized NDA WAF/OSINT/Wi-Fi defensive checks'
    ],
    stack: ['Billing Engine', 'SQLite / CSV Vault', 'SMTP Auto-Export', 'HR/B2B AI Ear'],
    deliverables: [
      'Commission and metrics panel wired to your client or license database',
      'Exportable B2B vault and recruiting flows with GDPR/LSSI-CE compliance controls',
      'Automated email reports and instant mobile notifications'
    ],
    legalNote: 'EU / Spain Compliance: All B2B contact databases and HR workflows are configured with GDPR and LSSI-CE opt-out controls under the operating company’s responsibility.'
  },

  /* ===================== 12 CATALOG VERTICALS ===================== */
  {
    id: 'sys_web_saas',
    group: 'CATALOG · SYS.01',
    code: 'SYS.01 · WEB, APPS & SAAS',
    title: 'Mobile Apps (PWA), Websites & Custom SaaS Platforms',
    serviceKey: 'web_saas',
    accent: 'cyan',
    tagline: 'We engineer installable mobile apps (PWA), high-impact websites, sector quoters and multi-tenant SaaS platforms with 100% client-owned code and modern architecture.',
    gallery: [
      { src: 'assets/apps/app_cerebro_hacker_modules.png', caption: 'Real complex PWA example: Cerebro Hacker (5 wings & 20+ native audio/AI modules).' },
      { src: 'assets/apps/app_fumigaciones.png', caption: 'Real sector quoter app: D.E.C. Pest Control with direct WhatsApp & Telegram capture.' },
      { src: 'assets/apps/app_menu_inteligente.png', caption: 'Real commercial luxury web app: 0% commission Smart Menu.' }
    ],
    howItWorks: [
      '<strong>Custom engineering without bloated templates:</strong> fast architecture (HTML5, modern JS, Python/FastAPI, Node.js) built mobile-first from day one.',
      '<strong>Installable apps with 0% App Store fees:</strong> users pin it to their iOS or Android home screen with native fluidity and instant updates.',
      '<strong>Real business backends:</strong> authentication, admin dashboards, automated PDF generation, commission billing and WhatsApp/Telegram integrations.'
    ],
    modules: [
      'High-conversion corporate websites &amp; landings with high-tech visual identity',
      'Installable mobile PWAs for wellness, mobility, bookings, education &amp; services',
      'Interactive QR quoters sending structured requests to WhatsApp/Email',
      'Full-stack SaaS platforms with roles, databases and private APIs'
    ],
    stack: ['HTML5 / CSS3 / JS', 'Mobile PWA', 'Python FastAPI / Node.js', 'PDF Engine', 'Cloud HTTPS'],
    deliverables: [
      '100% client-owned source code deployed under your own custom domain',
      'SSL/HTTPS security, EU/global compliance notices and top loading speed',
      'Physical desktop &amp; mobile verification before launch'
    ]
  },
  {
    id: 'sys_ar_3d',
    group: 'CATALOG · SYS.02',
    code: 'SYS.02 · 3D & WEBXR',
    title: '3D Augmented Reality Digital Menus & 0% Commission Ordering',
    serviceKey: 'ar_3d',
    accent: 'gold',
    tagline: 'Turn your menu or product catalog into a viral experience: customers spin real 3D dishes or products right on their table through their phone camera and order with 0% middleman fees.',
    gallery: [
      { src: 'assets/eco_mesaviva.png', caption: 'Real 3D AR projection onto a restaurant table via QR with zero app downloads.' },
      { src: 'assets/apps/app_menu_inteligente.png', caption: 'Luxury 0% commission digital menu for dine-in, room service or delivery.' }
    ],
    howItWorks: [
      '<strong>Zero downloads:</strong> customers scan the table or catalog QR and inspect the 3D model right in Safari (iOS) or Chrome (Android).',
      '<strong>True Augmented Reality (WebXR / Quick Look):</strong> one tap projects the dish, furniture or product at real scale in their space.',
      '<strong>Direct 0% commission orders:</strong> wired straight to your kitchen/sales WhatsApp or Telegram, saving thousands per year in delivery app commissions.'
    ],
    modules: [
      'Interactive 360° WebGL 3D viewer + native iOS/Android AR mode',
      '0% commission Smart Menu with cart and instant kitchen alerts',
      'Fast management of pricing, allergens, languages and daily specials',
      'Built for restaurants, hotels, real estate, showrooms &amp; retail'
    ],
    stack: ['WebXR / Model-Viewer', 'GLB / USDZ 3D', 'Dynamic QR', 'WhatsApp/Telegram Orders'],
    deliverables: [
      'Published 3D AR menu or catalog ready to scan in-store or online',
      '4G/5G-optimized 3D assets for fast mobile loading',
      'Simple update guide &amp; print-ready QR codes'
    ]
  },
  {
    id: 'sys_tiktok_factory',
    group: 'CATALOG · SYS.03',
    code: 'SYS.03 · AI CONTENT',
    title: 'AI Vertical Video Factories & Multichannel Publishing (TikTok, IG, FB)',
    serviceKey: 'tiktok_factory',
    accent: 'purple',
    tagline: 'Your own 24/7 audiovisual assembly line: renders Full HD branded vertical videos with natural neural voiceovers and publishes automatically to TikTok, Instagram Reels, Facebook Reels, Shorts and Telegram.',
    gallery: [
      { src: 'assets/spot_ai_funnel.png', caption: 'End-to-end pipeline: rotating script + neural voice + 9:16 Full HD render + multichannel publishing.' },
      { src: 'assets/eco_content_agents.png', caption: 'Automatic Telegram sync and 24/7 WhatsApp & DM lead funnel.' }
    ],
    howItWorks: [
      '<strong>100% automated VPS rendering:</strong> rotates business scripts, generates natural neural voiceovers, syncs subtitles and outputs 1080×1920 Full HD video with your branding.',
      '<strong>Hands-free multichannel publishing:</strong> posts on scheduled slots to <strong>TikTok, Instagram Reels, Facebook Reels &amp; YouTube Shorts</strong> with optimized SEO captions.',
      '<strong>Instant Telegram copy + Mobile ON/OFF switch:</strong> every piece lands in your Telegram group automatically and you can pause or trigger videos from your phone.'
    ],
    modules: [
      'Automated 9:16 Full HD video renderer (FFmpeg + Python) with your logo &amp; CTA',
      'Isolated publishers for TikTok, Instagram Reels, Facebook Reels &amp; YouTube Shorts',
      'Anti-burst DM welcome engine funneling new followers to WhatsApp',
      'Auto-forwarding of video + SEO copy to Telegram &amp; mobile ON/OFF switch'
    ],
    stack: ['Python + FFmpeg', 'Neural TTS Voice', 'TikTok · IG · FB Bridges', 'Telegram Auto-Sync'],
    deliverables: [
      'Isolated video factory on your server with custom industry script bank',
      'Daily schedules with anti-block pacing and smartphone controls',
      'Direct Telegram group integration for easy oversight &amp; repurposing'
    ]
  },
  {
    id: 'sys_ai_agents',
    group: 'CATALOG · SYS.04',
    code: 'SYS.04 · 24/7 EXECUTIVE AI',
    title: '24/7 Executive AI Agents (WhatsApp, Telegram, PTT Voice, OCR & JARVIS)',
    serviceKey: 'ai_agents',
    accent: 'emerald',
    tagline: 'Not a rigid menu chatbot: a real multimodal agent with 9 executive arms that listens and replies with voice notes, reads screenshots & receipts via OCR, toggles your systems ON/OFF and operates groups with your approval.',
    gallery: [
      { src: 'assets/eco_content_agents.png', caption: 'Omnichannel WhatsApp, Telegram & DM support with instant sales alerts.' },
      { src: 'assets/spot_ai_funnel.png', caption: 'Full integration connecting video acquisition, multimodal AI and appointment closing.' }
    ],
    howItWorks: [
      '<strong>Real bidirectional audio + OCR Vision:</strong> transcribes customer voice notes, replies with <strong>Opus neural voice notes</strong> and analyzes photos/screenshots to troubleshoot or <strong>audit payment receipts</strong>.',
      '<strong>Real executive arms under safety locks:</strong> command it via chat or voice to toggle bots/systems ON/OFF, draft broadcasts for your <strong>WhatsApp or Telegram groups</strong> (always showing a draft before sending) or read/send/clean your <strong>Gmail</strong>.',
      '<strong>Live chat-editable memory:</strong> text <em>«From now on…»</em> in WhatsApp and it stores the new business rule instantly; includes instant <strong>Blacklist</strong> and manual override anytime.',
      '<strong>24/7 commercial closing:</strong> schedules Plug &amp; Play bookings, sends payment QRs, manages cloud licenses, schedules follow-ups and triggers <strong>[SALE ALERT]</strong> to Telegram.'
    ],
    modules: [
      'Dual DeepSeek + Gemini brain with live web search and automatic failover',
      'Lightweight native WhatsApp WebSocket (Baileys 2.0) + Telegram + n8n flows',
      'Voice STT transcription + real Opus PTT voice note replies',
      'OCR Vision for images, software screenshots &amp; payment receipts',
      'Bot ON/OFF controls, WA/TG group drafts, Gmail IMAP/SMTP &amp; Scheduler',
      'Chat-editable memory, smart Blacklist, Plug &amp; Play bookings &amp; JARVIS voice'
    ],
    stack: ['DeepSeek + Gemini Vision/STT', 'WhatsApp Baileys 2.0', 'Opus Edge-TTS', 'Gmail IMAP/SMTP', 'n8n & JARVIS'],
    deliverables: [
      'AI Agent trained on your exact catalog, pricing, FAQs and brand voice',
      'Wired to WhatsApp, Telegram, email and/or booking calendars as needed',
      'ON/OFF dashboard, private contact blacklist &amp; live end-to-end testing'
    ]
  },
  {
    id: 'sys_quant_software',
    group: 'CATALOG · SYS.05',
    code: 'SYS.05 · QUANT MT5 & SAAS',
    title: 'Multi-Asset Algorithmic Software (Aurum 2, Kronos, Nexus USA & Ares Pro)',
    serviceKey: 'quant_software',
    accent: 'gold',
    tagline: 'Proprietary Python & MetaTrader 5 (MQL5) architecture running in our SaaS Control Tower across 4 markets — Gold (XAUUSD), 24/7 Bitcoin (BTCUSD), US Indices (NAS100 & SPX500) and Multi-Pair Forex — replicable turnkey for your own rules.',
    gallery: [
      { src: 'assets/spot_quant_tower.png', caption: 'SaaS Control Tower and real-time Cockpit Clocks for multi-market Python & MQL5 engines.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'Multi-Tenant Hub with Signal Hubs, auditable Ledgers, native Copiers and isolated VIP licenses.' }
    ],
    howItWorks: [
      '<strong>Aurum 2 (Gold · <code>XAUUSD</code> / <code>GOLD</code>):</strong> Python quantitative engine linked to MT5 with multi-asset context (metals/FX &amp; macro calendar), <strong>live Cockpit Clock HUD</strong>, native Copier (<code>Aurum2_Copier.mq5</code>), broker symbol auto-resolution and multi-tenant Signal Hub.',
      '<strong>Kronos BTC (24/7 Bitcoin · <code>BTCUSD</code> / <code>BTCUSDT</code>):</strong> uninterrupted 365-day Dual-Engine crypto architecture with candle caching, <strong>Signal Hub + auditable event Ledger</strong>, custom encryption, isolated headless workers and dedicated licensing.',
      '<strong>Nexus USA (US Indices · <code>NAS100</code> &amp; <code>SPX500</code>):</strong> Nasdaq 100 &amp; S&amp;P 500 engine with <strong>native MQL5 Copier</strong>, automatic broker suffix translation (<code>NAS100</code>/<code>USTEC</code>/<code>US100</code> &amp; <code>SPX500</code>/<code>US500</code>), Signal Hub, Ledger and live telemetry.',
      '<strong>Ares Bionic Pro (Multi-Pair Forex · <code>EURUSD</code>, <code>GBPUSD</code>, <code>USDJPY</code>, <code>GBPJPY</code>, <code>AUDUSD</code>, <code>AUDCAD</code>, <code>USDCAD</code>, <code>USDCHF</code>, <code>EURJPY</code>):</strong> multi-tenant SaaS terminal with custom market feed, mobile Gateway, independent workers and HWID 1-click licensing.',
      '<strong>Zero strategy exposure &amp; 100% client control:</strong> internal proprietary strategy is never disclosed; we engineer your custom technical software, historical backtesting and SaaS infrastructure under your exclusive control.'
    ],
    modules: [
      'Aurum 2 (Gold · XAUUSD): Python engine + MQL5 Copier + Cockpit Clock HUD + broker auto-resolver',
      'Kronos BTC (24/7 Bitcoin · BTCUSD/BTCUSDT): Dual-Engine + Signal Hub + auditable Ledger + encryption',
      'Nexus USA (Indices · NAS100 &amp; SPX500): native MQL5 Copier + multi-broker mapper + telemetry',
      'Ares Bionic Pro (Multi-Pair Forex): SaaS Terminal v2 + mobile Gateway + HWID licenses',
      'Historical quantitative backtesting, account isolation and Zero-Zombie watchdogs'
    ],
    stack: ['MQL5 Copiers / MT5', 'Python Signal Hubs', 'Cockpit Clock HUD', 'Ledger & Encryption', 'Multi-Tenant VPS'],
    deliverables: [
      'Custom engineering of MQL5 Expert Advisors, Python engines, Copiers or Cockpit consoles',
      'Multi-tenant SaaS infrastructure with account isolation, backtesting and mobile telemetry',
      'Verified dedicated VPS deployment under 100% exclusive client control'
    ],
    legalNote: 'CNMV / MiFID II / ESMA Notice: We present software engineering architecture and supported assets without disclosing proprietary strategies. We provide strictly custom technical software under client control; no investment advice, no capital management and no retail binary options marketed in the EU.'
  },
  {
    id: 'sys_cloud_vps',
    group: 'CATALOG · SYS.06',
    code: 'SYS.06 · CLOUD VPS',
    title: '24/7 Cloud VPS Infrastructure & Encrypted Private VPN Networks',
    serviceKey: 'cloud_vps',
    accent: 'cyan',
    tagline: 'We deploy your apps, APIs, databases and bots on hardened 24/7 dedicated servers linked via end-to-end encrypted VPN mesh and protected with automated backups.',
    gallery: [
      { src: 'assets/spot_quant_tower.png', caption: 'Continuous monitoring of processes, RAM usage and 24/7 uptime.' },
      { src: 'assets/eco_cyber_kali.png', caption: 'Perimeter hardening, public port lockdown and encrypted Tailscale tunnels.' }
    ],
    howItWorks: [
      '<strong>Owned isolated server:</strong> custom hardened Windows or Linux VPS eliminating third-party lock-in for 365-day uptime.',
      '<strong>Encrypted private VPN mesh (Tailscale):</strong> connects your servers, office and phone securely without exposing RDP or databases to the public internet.',
      '<strong>Zero-Zombie Protocol:</strong> watchdogs verify physical RAM, ports and real PIDs, perform clean restarts on failure and keep scheduled backups.'
    ],
    modules: [
      'Hardened Windows Server / Linux VPS provisioning (Contabo, Hetzner, AWS…)',
      'Tailscale E2E encrypted VPN mesh + Cloudflare HTTPS tunnels without router port forwarding',
      'Auto-resurrection watchdogs, physical zombie cleanup &amp; Telegram alerts',
      'Automated backup routines and rapid recovery playbook'
    ],
    stack: ['Windows / Linux VPS', 'Tailscale E2E VPN', 'Cloudflare Tunnel', 'RAM/PID Watchdogs'],
    deliverables: [
      'Production-ready cloud infrastructure under your direct account ownership',
      'Configured firewall, closed critical ports and verified automated backups',
      'Quick access guide for secure desktop and mobile management'
    ]
  },
  {
    id: 'sys_b2b_engine',
    group: 'CATALOG · SYS.07',
    code: 'SYS.07 · B2B OUTREACH',
    title: 'Perpetual B2B Outreach Engine, LinkedIn, Talent & «24/7 AI Ear»',
    serviceKey: 'b2b_engine',
    accent: 'emerald',
    tagline: 'Continuous B2B pipeline for companies and sales teams: assisted LinkedIn B2B outreach, geo-targeted discovery (Google Maps / GPS Pin), exportable country/niche vault, HR Talent Engine and active AI inbox listening.',
    gallery: [
      { src: 'assets/eco_b2b_engine.png', caption: '360° B2B Radar, segmented vault and AI Ear detecting live opportunities.' },
      { src: 'assets/eco_cashenergy.png', caption: 'Production case: B2B hotel, workshop & industrial outreach wired to PDF dossiers.' }
    ],
    howItWorks: [
      '<strong>Multichannel B2B capture:</strong> organizes corporate prospects by industry and city (including assisted LinkedIn outreach and geo-search even by dropping a GPS Pin on WhatsApp).',
      '<strong>Exportable B2B Vault:</strong> filter by country, industry niche and quantity to receive clean batches directly by email in one click.',
      '<strong>«24/7 AI Ear» module:</strong> monitors corporate inboxes in real time, distinguishes warm replies from bounces/opt-outs, drafts concise answers and alerts you instantly.',
      '<strong>Sales, Partner &amp; HR Talent flows:</strong> adaptable for B2B sales, sales rep recruiting, distributors or technical hiring.'
    ],
    modules: [
      'Assisted LinkedIn B2B outreach + geo-targeted Google Maps / GPS Pin search',
      'Filterable corporate vault by country, sector &amp; volume with auto-export',
      'Controlled-pace multichannel sequences, scheduling &amp; instant opt-out handling',
      '«24/7 AI Ear» over IMAP SSL + HR Talent (CVs) and Niche Recruiter flows'
    ],
    stack: ['LinkedIn B2B Flow', 'Google Maps / GPS', 'IMAP SSL AI Ear', 'CSV/SQLite Vault', 'GDPR Opt-Out'],
    deliverables: [
      'Outreach and follow-up engine configured on your corporate accounts',
      'Exportable vault panel and instant Telegram/WhatsApp hot-reply alerts',
      'Built-in opt-out mechanisms and communication logging'
    ],
    legalNote: 'EU / Spain Compliance (GDPR / LSSI-CE): Delivered as technical B2B software with built-in opt-out. Contact legal basis and platform terms compliance remain the responsibility of the operating client.'
  },
  {
    id: 'sys_doc_vault',
    group: 'CATALOG · SYS.08',
    code: 'SYS.08 · AI VAULT',
    title: 'AI Document Vault: Invoices, GDPR Anonymization & PDF Dossiers',
    serviceKey: 'doc_vault_ai',
    accent: 'purple',
    tagline: 'Automate manual document workflows: extract figures from invoices and contracts via OCR + AI, irreversibly anonymize sensitive data and generate branded executive PDF reports in seconds.',
    gallery: [
      { src: 'assets/eco_cashenergy.png', caption: 'Production AES-256 Document Vault: invoice OCR, savings calculation and GDPR redaction.' }
    ],
    howItWorks: [
      '<strong>Automated OCR + AI parsing:</strong> upload a PDF or photo of an invoice, tariff or contract and extract totals, consumption, power tiers and key clauses instantly.',
      '<strong>Copy-proof physical anonymization:</strong> rasterizes and strips personal info, tax IDs, addresses and QR codes leaving zero hidden selectable text underneath.',
      '<strong>Corporate PDF Dossier Builder:</strong> runs comparative math automatically and generates a branded presentation-ready PDF proposal.'
    ],
    modules: [
      'Secure document ingestion with AES-256 encryption &amp; private API',
      'Smart OCR + AI extraction for utility bills, quotes and contracts',
      'Irreversible GDPR anonymization (zero hidden text, metadata or QR codes)',
      'Automated comparison calculations and branded PDF dossier engine'
    ],
    stack: ['Python OCR + Gemini AI', 'AES-256 Encryption', 'Physical PDF Redactor', 'ReportLab / WeasyPrint'],
    deliverables: [
      'Web document vault or API linked to your internal workflow or WhatsApp',
      'Branded executive PDF dossier template',
      'Verified tests on real business documents'
    ]
  },
  {
    id: 'sys_rpa_radar',
    group: 'CATALOG · SYS.09',
    code: 'SYS.09 · RPA & RADAR',
    title: 'Chrome/Edge Extensions, RPA Automation & AI Portal Radar',
    serviceKey: 'rpa_radar',
    accent: 'cyan',
    tagline: 'Save hours of repetitive tasks every week with private browser extensions (like our LinkedIn B2B assistant), custom RPA bots and 24/7 radars tracking classifieds, tenders and freelance projects.',
    gallery: [
      { src: 'assets/eco_b2b_engine.png', caption: '24/7 Opportunity Portal Radar + private Chrome/Edge extension + AI alerts.' }
    ],
    howItWorks: [
      '<strong>Private Chrome &amp; Edge extensions:</strong> installed in your team’s browser to assist LinkedIn B2B workflows, capture listing details or populate CRMs in one click.',
      '<strong>24/7 Classifieds &amp; Freelance Radar:</strong> continuously monitors new listings matching your filters, drops noise and drafts tailored proposals with AI.',
      '<strong>Back-office RPA automation:</strong> downloads invoices, syncs portals, monitors inboxes and sends clean Telegram summaries.'
    ],
    modules: [
      'Custom private Chrome/Edge extensions (e.g., LinkedIn B2B &amp; CRM helper)',
      'Smart monitoring of classifieds, tenders and freelance portals',
      'Automated budget/keyword scoring + AI proposal draft generation',
      'Form RPA automation and real-time inbox monitoring'
    ],
    stack: ['Chrome/Edge Manifest V3', 'Playwright / Web RPA', 'AI Scoring & Drafts', 'Telegram Alerts'],
    deliverables: [
      'Packaged private extension or RPA bot deployed on your PC/VPS',
      'Custom scoring rules to surface only high-margin opportunities',
      'Rate-limited configuration respecting each platform’s policies'
    ]
  },
  {
    id: 'sys_cyber_audit',
    group: 'CATALOG · SYS.10',
    code: 'SYS.10 · NDA CYBERSECURITY',
    title: 'Defensive Cybersecurity, Web/WAF X-Ray, OSINT & Hardening (Kali)',
    serviceKey: 'cyber_audit',
    accent: 'gold',
    tagline: 'Preventive security auditing on your own infrastructure with Kali Linux: Web & WAF security X-Ray, corporate OSINT footprint audit, ports, Wi-Fi/WPS networks and USB peripherals — strictly under NDA.',
    gallery: [
      { src: 'assets/eco_cyber_kali.png', caption: 'Kali Linux defensive environment: Web/WAF X-Ray, corporate OSINT, Wi-Fi/WPS, ports and VPN hardening.' }
    ],
    howItWorks: [
      '<strong>1. Mandatory written authorization &amp; NDA:</strong> we define exact owned domains, servers or networks in scope before running any check.',
      '<strong>2. Web/WAF X-Ray &amp; Corporate OSINT:</strong> evaluate exposed stacks, HTTPS headers, firewall/WAF rules and public corporate footprint exposure.',
      '<strong>3. Ports, Corporate Wi-Fi/WPS &amp; USB Audit:</strong> uncover unnecessary open ports (e.g. RDP 3389), vulnerable router WPS settings or physical peripheral risks.',
      '<strong>4. Hardening &amp; Plain-Language Report:</strong> close gaps, deploy firewall + encrypted Tailscale VPN and deliver a prioritized remediation roadmap.'
    ],
    modules: [
      'Web, API &amp; WAF Security X-Ray translated into clear executive priorities',
      'Corporate OSINT Digital Footprint audit on owned assets',
      'Authorized defensive audit of ports/services, office Wi-Fi/WPS &amp; USB/ADB',
      'VPS hardening, RDP/SSH external lockdown and encrypted VPN deployment'
    ],
    stack: ['Defensive Kali Linux', 'WAF & SSL Audit', 'Corporate OSINT', 'Firewall & Tailscale VPN'],
    deliverables: [
      'Upfront scope authorization (Rules of Engagement) &amp; NDA',
      'Prioritized executive report (Critical / High / Medium) without jargon',
      'Remediation session and post-hardening verification'
    ],
    legalNote: 'Strict Legal Framework: All security audits are performed EXCLUSIVELY on systems, domains or networks legally owned by the requesting client under prior written authorization and signed NDA.'
  },
  {
    id: 'sys_saas_licenses',
    group: 'CATALOG · SYS.11',
    code: 'SYS.11 · SAAS & LICENSES',
    title: 'Multi-Tenant Platform & Bot/Software License Manager',
    serviceKey: 'saas_licenses',
    accent: 'purple',
    tagline: 'Proven in our own live SaaS Tower (orchestrating Aurum 2, Kronos BTC, Nexus USA & Ares Bionic Pro): issue HWID/expiration licenses, isolate each subscriber in a private console and revoke access in 1 second.',
    gallery: [
      { src: 'assets/eco_tower_licenses.png', caption: 'Multi-Tenant License Hub with issuance, renewal, expiration & 1-click revocation for SaaS fleets.' }
    ],
    howItWorks: [
      '<strong>Monetize your software with full control:</strong> issue 7-day, 30-day or annual keys bound to client/HWID right from your phone or WhatsApp command, with instant renewal or revocation.',
      '<strong>Isolated workers &amp; per-product Signal Hubs:</strong> multi-tenant architecture proven live with <strong>Aurum 2 (Gold), Kronos (BTC), Nexus USA (Indices) &amp; Ares Pro (Forex)</strong>, each with auditable Ledgers, encryption and private consoles.',
      '<strong>Live metrics &amp; lockouts:</strong> monitor active licenses, expiring-in-24h and expired users, with unique per-client links and zero cross-tenant visibility.'
    ],
    modules: [
      'Cloud license generator &amp; verifier with HWID binding and auto-expiration',
      'Live metrics: active, expiring in 24h, expired &amp; instant client search',
      'Multi-Tenant architecture with isolated headless workers, Signal Hubs &amp; mobile VIP consoles',
      'Integrable with payment QRs/subscriptions, WhatsApp delivery &amp; commission billing'
    ],
    stack: ['License Cloud API', 'Multi-Tenant Workers', 'HWID Binding', 'Signal Hubs & Ledgers'],
    deliverables: [
      'License server + master admin panel on your own infrastructure',
      'Responsive private client console ready for end subscribers',
      'Validation SDK integrated into your desktop, web or bot software'
    ]
  },
  {
    id: 'sys_control_tower',
    group: 'CATALOG · SYS.12',
    code: 'SYS.12 · CONTROL TOWER',
    title: 'Mobile Control Tower, Monitor Sentinel HD, SSH & Commissions',
    serviceKey: 'control_tower',
    accent: 'cyan',
    tagline: 'Your enterprise command center in your pocket: supervise SaaS fleets (Aurum 2, Kronos, Nexus USA & Ares Pro), toggle bots ON/OFF in one tap, monitor offices in HD, open PC Visual Mirror, run SSH and track commissions.',
    gallery: [
      { src: 'assets/spot_quant_tower.png', caption: 'Interactive mobile console with ON/OFF switches, telemetry & physical RAM verification.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'Connected to multi-tenant fleet governance, licensing & encrypted HTTPS tunnel.' }
    ],
    howItWorks: [
      '<strong>Unified smartphone command:</strong> replaces 10 desktop windows and remote desktops with one secure mobile web app over an encrypted HTTPS tunnel governing your entire fleet.',
      '<strong>Physical Zero-Zombie verification:</strong> every switch validates live RAM/PID processes and real open sockets, with watchdogs reviving critical services in milliseconds.',
      '<strong>Vision, SSH &amp; Business in one cockpit:</strong> combines Monitor Sentinel HD, PC Visual Mirror, mobile SSH console, <code>INTERCOMT</code> terminal, license manager &amp; live commission ledger.'
    ],
    modules: [
      'Master ON/OFF switches + real-time logs + CPU &amp; RAM telemetry',
      'Monitor Sentinel HD (office/station feed) &amp; live Visual Mirror',
      'Mobile browser SSH console &amp; <code>INTERCOMT</code> remote order terminal',
      'Commission accounting panel, license controls &amp; instant Telegram alerts'
    ],
    stack: ['Flask / FastAPI Control', 'PWA Mobile Cockpit', 'Visual Mirror + SSH', 'Zero-Zombie Watchdog'],
    deliverables: [
      'Custom Mobile Control Tower tailored to your bots, apps and servers',
      'Secure deployment over Cloudflare Tunnel / Tailscale VPN',
      'Physical startup, clean shutdown &amp; auto-recovery certification'
    ]
  }
];
