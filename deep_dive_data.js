/* ==========================================================================
   Technology Solutions & Software — Deep-Dive Inspector Catalog (18 Modules)
   Expedientes profundos interactivos con galerías reales, flujos y stack.
   ========================================================================== */

window.DEEP_DIVE_ITEMS = [
  /* ===================== 4 BOTS DE TRADING (FLOTA TORRE SAAS) ===================== */
  {
    id: 'bot_aurum2',
    group: 'BOT DE TRADING · METALES PRECIOSOS',
    code: 'BOT.01 · AURUM 2 (ORO)',
    title: 'Aurum 2 — Motor Algorítmico Oro (XAUUSD) & Reloj Cockpit HUD',
    serviceKey: 'quant_software',
    accent: 'gold',
    tagline: 'Infraestructura SaaS multi-cliente operando sobre Oro al contado (XAUUSD / GOLD) en MetaTrader 5 con Reloj Cockpit HUD en vivo, Copier nativo MQL5, auto-resolución de símbolo por bróker y Signal Hub aislado por usuario.',
    gallery: [
      { src: 'assets/bots/bot_aurum2_hud.png', caption: 'Vista técnica de Aurum 2: Reloj Cockpit HUD, telemetría XAUUSD, Copier MQL5 y Signal Hub multi-cliente.' },
      { src: 'assets/spot_quant_tower.png', caption: 'Supervisión remota desde la Torre de Control Móvil con interruptores ON/OFF y vigilancia Zero-Zombie en RAM.' }
    ],
    howItWorks: [
      '<strong>Mercado y activos compatibles:</strong> diseñado para <strong>Oro (<code>XAUUSD</code> / <code>GOLD</code>)</strong> con lectura de contexto multi-activo sobre divisas y metales de referencia (<code>USDX</code>, <code>XAGUSD</code>) y calendario macroeconómico integrado.',
      '<strong>Reloj Cockpit HUD en tiempo real:</strong> interfaz visual dedicada que muestra el estado operativo del motor, sincronización con MetaTrader 5 y salud de procesos en directo.',
      '<strong>Copier nativo <code>Aurum2_Copier.mq5</code> + Auto-Resolución de Bróker:</strong> adapta automáticamente sufijos y nombres de símbolo según el bróker elegido por el cliente, sin configuración manual compleja.',
      '<strong>Arquitectura SaaS aislada (cero fuga de estrategia):</strong> cada cuenta corre en su propio worker headless con licencia VIP verificada; la lógica interna permanece 100% privada y construimos arquitecturas equivalentes sobre las reglas exclusivas de cada cliente.'
    ],
    modules: [
      'Motor Python de baja latencia conectado a MetaTrader 5 para Oro (XAUUSD / GOLD)',
      'Copier nativo Aurum2_Copier.mq5 con auto-resolución de símbolo multi-bróker',
      'Reloj Cockpit HUD web en tiempo real y alertas instantáneas a Telegram',
      'Signal Hub multi-cliente, workers headless aislados y gestor de licencias VIP'
    ],
    stack: ['Python + MT5 API', 'MQL5 Native Copier', 'Reloj Cockpit HUD', 'Signal Hub SaaS', 'VPS Zero-Zombie'],
    deliverables: [
      'Desarrollo a medida de motores MT5/Python, Copiers MQL5 o Relojes Cockpit bajo tus propias reglas técnicas',
      'Despliegue en servidor VPS dedicado con aislamiento por cuenta y backtesting verificable',
      'Control 100% exclusivo sobre bróker, parámetros y licencia por parte del usuario titular'
    ],
    legalNote: 'Aviso CNMV / MiFID II / ESMA: Presentamos la arquitectura de ingeniería de software y los activos técnicos soportados sin divulgar estrategia ni prometer rendimientos. No prestamos asesoramiento financiero ni gestión discrecional de capitales.'
  },
  {
    id: 'bot_kronos',
    group: 'BOT DE TRADING · CRIPTO 24/7',
    code: 'BOT.02 · KRONOS BTC',
    title: 'Kronos BTC — Arquitectura Dual-Engine Bitcoin 24/7 & Ledger Auditable',
    serviceKey: 'quant_software',
    accent: 'purple',
    tagline: 'Sistema cuantitativo diseñado para operar infraestructura técnica sobre Bitcoin (BTCUSD / BTCUSDT) de forma ininterrumpida los 365 días del año, con Signal Hub, Ledger auditable de eventos, cifrado dedicado y licenciamiento independiente.',
    gallery: [
      { src: 'assets/bots/bot_kronos_hud.png', caption: 'Arquitectura técnica de Kronos BTC: Dual-Engine 24/7, Signal Hub, Ledger auditable y cifrado dedicado.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'Orquestación multi-tenant conectada al Hub de Licencias con expiración y revocación inmediata.' }
    ],
    howItWorks: [
      '<strong>Mercado continuo 24/7:</strong> construido específicamente para <strong>Bitcoin (<code>BTCUSD</code> / <code>BTCUSDT</code>)</strong>, operando sin paradas durante noches y fines de semana con caché persistente de velas.',
      '<strong>Signal Hub + Ledger auditable (<code>kronos_signal_ledger.py</code>):</strong> cada evento técnico queda registrado con marca temporal en formato auditable para trazabilidad completa y diagnóstico en segundos.',
      '<strong>Cifrado dedicado y workers headless:</strong> incorpora módulo criptográfico propio (<code>kronos_crypto.py</code>), aislamiento de datos por cliente y bloqueos anti-duplicación.',
      '<strong>Licenciamiento autónomo:</strong> emite, renueva y revoca accesos VIP desde la Torre de Control sin afectar a otros usuarios.'
    ],
    modules: [
      'Motor Dual-Engine para Bitcoin (BTCUSD / BTCUSDT) con operativa ininterrumpida 24/7',
      'Signal Hub centralizado + Ledger auditable de eventos (JSONL) y telemetría live',
      'Capa de cifrado dedicada, caché de mercado y protección anti-colisión de procesos',
      'Workers headless aislados por suscriptor y gestor propio de licencias'
    ],
    stack: ['Python Dual-Engine', 'BTCUSD / BTCUSDT Feed', 'Auditable Signal Ledger', 'Dedicated Crypto Layer', 'Multi-Tenant SaaS'],
    deliverables: [
      'Arquitectura técnica 24/7 para mercados cripto programada según tus especificaciones propias',
      'Signal Hub con registro auditable, telemetría móvil y alertas Telegram',
      'Infraestructura VPS endurecida con watchdog de auto-recuperación y control total del cliente'
    ],
    legalNote: 'Aviso CNMV / MiFID II / ESMA: Los criptoactivos conllevan alta volatilidad y riesgo de pérdida. Ofrecemos exclusivamente ingeniería de software técnico bajo control exclusivo del cliente, sin asesoramiento ni gestión de fondos.'
  },
  {
    id: 'bot_nexus',
    group: 'BOT DE TRADING · ÍNDICES EE. UU.',
    code: 'BOT.03 · NEXUS USA',
    title: 'Nexus USA — Motores para Nasdaq 100 (NAS100) y S&P 500 (SPX500)',
    serviceKey: 'quant_software',
    accent: 'cyan',
    tagline: 'Plataforma cuantitativa orientada a los dos índices de referencia de Wall Street (NAS100 y SPX500), equipada con Copier nativo MQL5, mapeo inteligente multi-bróker, Signal Hub con Ledger y aislamiento total por cliente.',
    gallery: [
      { src: 'assets/bots/bot_nexus_hud.png', caption: 'Telemetría técnica de Nexus USA: soporte dual NAS100 y SPX500 con NexusUSA_Copier.mq5 y mapeo de sufijos.' },
      { src: 'assets/spot_quant_tower.png', caption: 'Supervisión centralizada desde la Torre de Control Móvil con control ON/OFF y verificación de memoria.' }
    ],
    howItWorks: [
      '<strong>Mercados estadounidenses principales:</strong> diseñado para trabajar sobre <strong>Nasdaq 100 (<code>NAS100</code>)</strong> y <strong>S&amp;P 500 (<code>SPX500</code>)</strong> con telemetría dedicada por instrumento.',
      '<strong>Copier nativo <code>NexusUSA_Copier.mq5</code> con mapeo de bróker:</strong> resuelve automáticamente las distintas nomenclaturas de cada bróker (<code>NAS100</code>, <code>USTEC</code>, <code>US100</code>, <code>NDX</code> y <code>SPX500</code>, <code>SP500</code>, <code>US500</code>).',
      '<strong>Signal Hub + Ledger + Cifrado:</strong> arquitectura desacoplada con registro auditable de señales técnicas, caché de históricos y aislamiento por cuenta cliente.',
      '<strong>Control y propiedad:</strong> el cliente mantiene control absoluto de su cuenta y riesgo en su propio bróker; replicamos esta arquitectura llave en mano para tus reglas propias.'
    ],
    modules: [
      'Motor dual para índices americanos: Nasdaq 100 (NAS100) y S&P 500 (SPX500)',
      'Copier nativo NexusUSA_Copier.mq5 con traducción automática de símbolos por bróker',
      'Signal Hub centralizado, Ledger auditable y capa de cifrado dedicada',
      'Workers aislados, licencias VIP independientes y supervisión desde Torre Móvil'
    ],
    stack: ['Python + MT5', 'NexusUSA_Copier.mq5', 'Auto-Symbol Mapper', 'Signal Hub & Ledger', 'VPS Cloud 24/7'],
    deliverables: [
      'Desarrollo de software técnico y Copiers MQL5 para índices, materias primas o divisas',
      'Mapeo multi-bróker, telemetría web en vivo y sistema de licencias propio',
      'Entrega bajo control exclusivo del cliente y documentación técnica completa'
    ],
    legalNote: 'Aviso CNMV / MiFID II / ESMA: Desarrollo exclusivamente técnico de software algorítmico e infraestructura cloud bajo control del usuario. No prestamos servicios de inversión ni recomendaciones.'
  },
  {
    id: 'bot_ares',
    group: 'BOT DE TRADING · DIVISAS FOREX',
    code: 'BOT.04 · ARES BIONIC PRO',
    title: 'Ares Bionic Pro — Terminal SaaS Forex Multi-Par & Licencias HWID v2',
    serviceKey: 'quant_software',
    accent: 'emerald',
    tagline: 'Terminal SaaS multi-cliente (v2) sobre pares mayores y cruces del mercado Forex (EURUSD, GBPUSD, USDJPY, GBPJPY, AUDUSD, AUDCAD, USDCAD, USDCHF, EURJPY) con feed de mercado propio, Gateway móvil y licenciamiento blindado por HWID.',
    gallery: [
      { src: 'assets/bots/bot_ares_hud.png', caption: 'Terminal SaaS v2 de Ares Bionic Pro: matriz Forex multi-par, Gateway móvil y licencias con bloqueo HWID.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'Consola de licenciamiento con métricas en vivo (activos, vencen en 24h, vencidos) y revocación en 1 clic.' }
    ],
    howItWorks: [
      '<strong>Cobertura Forex multi-par:</strong> arquitectura preparada para operar sobre pares mayores y cruces de divisas (<code>EURUSD</code>, <code>GBPUSD</code>, <code>USDJPY</code>, <code>GBPJPY</code>, <code>AUDUSD</code>, <code>AUDCAD</code>, <code>USDCAD</code>, <code>USDCHF</code>, <code>EURJPY</code>) con feed propio de mercado en tiempo real.',
      '<strong>Terminal SaaS v2 + Gateway Móvil:</strong> cada usuario accede a su consola privada desde móvil o escritorio con aislamiento total de sesión y credenciales privadas bajo su control.',
      '<strong>Seguridad por HWID y revocación inmediata:</strong> cada licencia queda vinculada al identificador único del cliente con caducidad automática y revocación remota en 1 clic desde la Torre de Control.',
      '<strong>Base tecnológica replicable:</strong> ideal para academias, mesas o empresas tecnológicas que desean empaquetar su propio software de divisas en formato SaaS profesional.'
    ],
    modules: [
      'Feed de mercado multi-par para divisas Forex principales y cruces',
      'Terminal web SaaS v2 con Gateway móvil responsive y aislamiento total por cliente',
      'Gestor de licencias con vínculo HWID, alertas de vencimiento 24h y revocación 1-clic',
      'Workers independientes 24/7 con vigilancia de memoria y recuperación automática'
    ],
    stack: ['Python SaaS v2', 'Forex Market Feed', 'HWID License Engine', 'Mobile Gateway PWA', 'Tailscale / HTTPS'],
    deliverables: [
      'Terminal SaaS multi-cliente personalizada con tu marca y tus propias reglas técnicas',
      'Gestor maestro de licencias HWID integrado con alertas y panel móvil',
      'Infraestructura cloud aislada y verificada de punta a punta'
    ],
    legalNote: 'Aviso CNMV / MiFID II / ESMA: Tecnología exclusivamente de software e infraestructura SaaS bajo control total del usuario. No prestamos asesoramiento financiero, no gestionamos capital de terceros ni comercializamos opciones binarias a minoristas en la Unión Europea.'
  },

  /* ===================== 6 APPS & MÓDULOS PROPIOS ===================== */
  {
    id: 'app_cerebro_hacker',
    group: 'APP PROPIA · NEURO-AUDIO & IA',
    code: 'APP.01 · PWA NATIVA',
    title: 'Cerebro Hacker — Laboratorio Neuro-Acústico & Enfoque Cognitivo',
    serviceKey: 'web_saas',
    accent: 'purple',
    tagline: 'Aplicación web/móvil instalable (5 grandes bloques y 20+ módulos nativos, 0 dependencias externas) que combina síntesis de ondas binaurales estéreo en vivo, Laboratorio Clásico (11 submódulos + Cantos Gregorianos), Módulo Cuántico con 2ª IA, Directorio de Códigos, Salón de los Maestros y Bóveda del Verbo.',
    gallery: [
      {
        src: 'assets/apps/app_cerebro_hacker_modules.png',
        caption: 'Vista completa de los 5 bloques maestros: Laboratorio Neuroacústico Clásico, Módulo Cuántico, Directorio de Códigos, El Salón de los Maestros y La Bóveda del Verbo.'
      },
      {
        src: 'assets/apps/app_cerebro_hacker_main.png',
        caption: 'Consola principal real: selector de 5 bandas cerebrales (Delta, Theta, Alpha, Beta, Gamma) con síntesis estéreo de precisión.'
      },
      {
        src: 'assets/apps/app_cerebro_hacker_lab.png',
        caption: 'Laboratorio Neuroacústico Clásico completo (11 submódulos): Protocolo IA, Atmósferas, Solfeggio 174–963 Hz, Afirmaciones, Isocrónicos, Schumann 432 Hz, EMDR, Subliminal, Entrainment 40 Hz, Coherencia Cardíaca y Cantos Gregorianos.'
      },
      {
        src: 'assets/apps/app_cerebro_hacker_cuantico.png',
        caption: 'Módulo Cuántico abierto: Cerebro Cuántico (Segunda IA), Sintonizador de Centros de Energía, Respiración Pineal y Caleidoscopio inductor visual.'
      },
      {
        src: 'assets/apps/app_cerebro_hacker_directorio.png',
        caption: 'Directorio completo de Códigos de Frecuencia con activación asistida por Inteligencia Artificial.'
      }
    ],
    howItWorks: [
      '<strong>Motor de Audio Web nativo en tiempo real:</strong> genera ondas sinusoidales estéreo puras directamente en el navegador del móvil o PC (sin archivos pesados ni dependencia de servidores externos), creando pulsos binaurales reales al usar auriculares y tonos isocrónicos para altavoz.',
      '<strong>Selector de 5 estados mentales:</strong> Delta (0.5–4 Hz descanso profundo), Theta (4–8 Hz meditación y creatividad), Alpha (8–14 Hz calma activa y aprendizaje), Beta (14–30 Hz enfoque láser y cálculo) y Gamma (30–100 Hz alto rendimiento cognitivo).',
      '<strong>Doble Inteligencia Artificial integrada:</strong> el usuario selecciona cómo se siente (estrés, insomnio, falta de enfoque, bloqueo creativo…) y la IA diseña al segundo un protocolo completo combinando frecuencias, atmósfera sonora y afirmaciones sincronizadas.',
      '<strong>Estímulo audiovisual completo:</strong> integra un Caleidoscopio inductor visual en pantalla completa, guía de respiración (Coherencia Cardíaca / Pull), 9 tonos Solfeggio (174 Hz a 963 Hz), Resonancia Schumann (7.83 Hz), afinación 432 Hz y enlace directo para compartir sesiones exactas.',
      '<strong>Qué demuestra para tu empresa:</strong> prueba real de nuestra capacidad para construir <strong>apps PWA complejas de bienestar, salud digital, audio en tiempo real, coaching, formación o suscripción</strong> listas para iOS/Android sin pagar el 30% de comisión a las tiendas.'
    ],
    modules: [
      '5 Bandas Cerebrales en vivo (Delta, Theta, Alpha, Beta 741 Hz, Gamma)',
      'Analizador de Síntomas e Intenciones con IA (12+ estados preconfigurados)',
      '9 Frecuencias Solfeggio (174, 285, 396, 417, 528, 639, 741, 852 y 963 Hz)',
      'Tonos Isocrónicos (funcionan sin auriculares) + Resonancia Schumann 7.83 Hz + 432 Hz',
      'EMDR Auditivo bilateral, Entrainment Visual 40 Hz y Coherencia Cardíaca guiada',
      'Caleidoscopio visual en pantalla completa + Atmósferas sonoras + Voz TTS sincronizada',
      'Integrado por voz con JARVIS («inicia enfoque láser» / «detén sesión») y enlace compartible'
    ],
    stack: ['Web Audio API Nativo', 'PWA Instalable', 'Dual IA Protocolos', 'Canvas Visual 60fps', 'TTS Voz Neural', 'Zero-Dependency Engine'],
    deliverables: [
      'Desarrollo a medida de apps PWA / móviles interactivas de bienestar, audio, formación o SaaS',
      'Interfaz oscura premium de alto impacto con experiencia fluida en iPhone, Android y escritorio',
      'Integración de IA personalizada, pasarelas de suscripción y control total del código fuente'
    ],
    legalNote: 'Nota informativa (UE / España): Cerebro Hacker es una aplicación tecnológica de bienestar, relajación, neuro-audio y enfoque personal. No constituye un producto sanitario ni sustituye diagnóstico o tratamiento médico profesional.'
  },
  {
    id: 'app_fumigaciones',
    group: 'APP SECTORIAL · COTIZADOR QR',
    code: 'APP.02 · COTIZADOR LIVE',
    title: 'Control de Plagas & Apps Cotizadoras Instantáneas por Sector',
    serviceKey: 'web_saas',
    accent: 'emerald',
    tagline: 'Aplicación móvil de diagnóstico visual y solicitud instantánea por WhatsApp y Telegram creada para empresas de fumigación — 100% replicable para reformas, climatización, limpieza, clínicas, talleres o mudanzas.',
    gallery: [
      {
        src: 'assets/apps/app_fumigaciones.png',
        caption: 'Captura real de la app móvil D.E.C. Fumigación: diagnóstico inteligente por tipo de plaga, fichas visuales de tratamiento y botones directos a WhatsApp y Telegram.'
      }
    ],
    howItWorks: [
      '<strong>Acceso sin fricción por QR o enlace:</strong> el cliente escanea un QR en un folleto, furgoneta, tarjeta o web y abre la app al instante en su móvil sin descargar nada.',
      '<strong>Diagnóstico guiado visual:</strong> selecciona el problema concreto (cucarachas, roedores, insectos, desinfección preventiva…) con explicaciones claras de cada tratamiento.',
      '<strong>Presupuesto y cita directa a tu WhatsApp/Telegram:</strong> con un toque en «Solicitar Visita», el sistema envía el resumen estructurado del problema directamente a tu equipo comercial o a tu Agente IA 24/7.'
    ],
    modules: [
      'Catálogo visual interactivo con filtros instantáneos por problema o servicio',
      'Tarjetas de tratamiento con información de seguridad, plazos y garantía',
      'Botones flotantes y de cierre directo a WhatsApp y Telegram con mensaje prellenado',
      'Panel rápido adaptable a cualquier negocio local (reformas, fontanería, estética, clínicas)'
    ],
    stack: ['PWA Mobile-First', 'Catálogo Interactivo', 'QR Instantáneo', 'WhatsApp & Telegram Bridge'],
    deliverables: [
      'App cotizadora personalizada con tu logotipo, colores, servicios y tarifas reales',
      'Código QR vectorizado listo para imprimir en tarjetas, vehículos y escaparates',
      'Conexión opcional con Agente IA 24/7 para responder presupuestos automáticamente'
    ]
  },
  {
    id: 'app_menus_reservas',
    group: 'APP HOSTELERÍA & MOVILIDAD',
    code: 'APP.03 · 0% COMISIONES',
    title: 'Menús Inteligentes 0% Comisiones, Reservas Plug & Play y Vente Conmigo',
    serviceKey: 'ar_3d',
    accent: 'cyan',
    tagline: 'Soluciones móviles reales para hostelería, hoteles, clínicas y transporte: cartas digitales de lujo con pedidos sin intermediarios, reservas automáticas por WhatsApp, Selfie IA y apps de movilidad segura.',
    gallery: [
      {
        src: 'assets/apps/app_menu_inteligente.png',
        caption: 'Captura real del Menú Inteligente (Pulpería Élite): estética editorial de alta gama, navegación por categorías y carrito directo sin comisiones de terceros.'
      },
      {
        src: 'assets/eco_mesaviva.png',
        caption: 'Integración con Realidad Aumentada 3D (Mesa Viva AR): el comensal proyecta el plato a tamaño real sobre su propia mesa antes de pedir.'
      }
    ],
    howItWorks: [
      '<strong>Elimina el 25%–35% de comisión de plataformas externas:</strong> tus clientes piden desde la mesa, habitación de hotel o domicilio mediante QR y el pedido llega en segundos a cocina/WhatsApp/Telegram.',
      '<strong>Reservas Automáticas Plug & Play por WhatsApp:</strong> el agente IA consulta disponibilidad, confirma mesa o cita (restaurantes, peluquerías, dentistas, clínicas) y envía recordatorios automáticos.',
      '<strong>Vente Conmigo & Selfie IA:</strong> arquitectura móvil lista para apps de movilidad con perfiles verificados y dinámicas virales de Selfie IA para fidelizar clientes en eventos y locales.'
    ],
    modules: [
      'Carta digital de lujo mobile-first con carrito instantáneo y 0% comisiones por pedido',
      'Compatible con modelos 3D en Realidad Aumentada (WebXR) directamente desde el navegador',
      'Sistema de reservas y citas automáticas Plug & Play por WhatsApp 24/7',
      'Apps de movilidad y traslados (Vente Conmigo) + módulos de fidelización con Selfie IA'
    ],
    stack: ['Web Apps / PWA', 'WebXR 3D', 'WhatsApp Reservas IA', 'Alertas Cocina Telegram'],
    deliverables: [
      'Carta digital / app de reservas a medida con tu identidad gastronómica o corporativa',
      'Panel ágil para cambiar platos, precios, alérgenos y disponibilidad al instante',
      'Integración de notificaciones en vivo a WhatsApp/Telegram del negocio'
    ]
  },
  {
    id: 'app_jarvis_dgt',
    group: 'VOZ COGNITIVA & FORMACIÓN IA',
    code: 'APP.04 · JARVIS & TUTORES',
    title: 'JARVIS Cognitivo (Ray-Ban Meta / Móvil) & Tutores Educativos por Voz IA',
    serviceKey: 'ai_agents',
    accent: 'gold',
    tagline: 'Asistente ejecutivo de voz manos libres conectado en tiempo real a tus sistemas, correos y WhatsApp — junto a apps tutoras inteligentes por voz para autoescuelas, academias y formación técnica.',
    gallery: [
      {
        src: 'assets/spot_ai_funnel.png',
        caption: 'Motor de voz neuronal bidireccional conectado a tus canales de negocio, correo y sistemas en vivo.'
      },
      {
        src: 'assets/eco_content_agents.png',
        caption: 'Ecosistema conversacional de voz y mensajería operando 24/7 con respuesta en segundos.'
      }
    ],
    howItWorks: [
      '<strong>Control manos libres en gafas inteligentes (Ray-Ban Meta) o móvil:</strong> hablas de forma natural y JARVIS ejecuta acciones reales con voz barítona cinematográfica sobre WebSocket de baja latencia.',
      '<strong>Brazos reales por voz:</strong> activa o apaga bots (`ON/OFF`), consulta telemetría viva, lee tus últimos correos de Gmail e incluso <strong>elimina correos concretos a la papelera por voz</strong>, lee/envía WhatsApps, guarda notas en Telegram y controla sesiones de Cerebro Hacker.',
      '<strong>Botones ejecutivos «Novedades» y «Demo Cliente»:</strong> emite un briefing hablado del día en un toque o cambia a modo comercial para conversar en vivo delante de un cliente potencial.',
      '<strong>Tutores educativos con voz IA (modelo DGT):</strong> tecnología replicable para academias, autoescuelas y formación corporativa donde la IA explica temarios, corrige tests y resuelve dudas habladas 24/7.'
    ],
    modules: [
      'Streaming de voz WebSocket compatible con gafas Ray-Ban Meta, auriculares Bluetooth y móvil',
      'Briefing hablado «Novedades» + Modo «Demo Cliente» en directo',
      'Control por voz: bots ON/OFF, lectura y borrado de Gmail, lectura/envío de WhatsApp y Telegram',
      'Guardián de servicio (Watchdog) con auto-resurrección en milisegundos',
      'Apps tutoras inteligentes con bases de conocimiento extensas (autoescuelas, oposiciones, empresas)'
    ],
    stack: ['FastAPI WebSocket', 'Edge-TTS Voz Neural', 'DeepSeek + Gemini STT', 'Gmail IMAP/SMTP', 'Ray-Ban Meta Ready'],
    deliverables: [
      'Asistente ejecutivo de voz conectado a las APIs, correos o paneles de tu empresa',
      'O aplicación tutora de voz IA entrenada con los manuales y exámenes de tu academia',
      'Despliegue seguro con vigilante automático anti-caídas 24/7'
    ]
  },
  {
    id: 'app_sentinel_ssh',
    group: 'MANDO MÓVIL DAC · CONTROL TOTAL',
    code: 'APP.05 · SENTINEL & SSH',
    title: 'Monitor Sentinel HD, Espejo Visual Remoto y Consola SSH en tu Móvil',
    serviceKey: 'control_tower',
    accent: 'cyan',
    tagline: 'Supervisa tus oficinas, servidores y ordenadores propios desde el navegador de tu smartphone en tiempo real: vídeo HD, Espejo Visual en directo, control de hardware, Consola SSH y terminal remota sin licencias externas.',
    gallery: [
      {
        src: 'assets/spot_quant_tower.png',
        caption: 'Torre de Control Móvil unificada con interruptores ON/OFF, telemetría en vivo y acceso cifrado.'
      },
      {
        src: 'assets/eco_tower_licenses.png',
        caption: 'Arquitectura segura por túnel HTTPS y VPN cifrada para administrar toda tu infraestructura desde el móvil.'
      }
    ],
    howItWorks: [
      '<strong>Monitor Sentinel HD:</strong> transmisión visual en vivo desde tus propios dispositivos de oficina/operación con activación y parada al toque desde el panel móvil.',
      '<strong>Espejo Visual en Directo:</strong> mira la pantalla real de tu ordenador o servidor desde el móvil sin depender de licencias costosas de TeamViewer ni abrir puertos públicos.',
      '<strong>Consola SSH Móvil & Control de Hardware:</strong> ejecuta comandos Linux/servidor al instante (CPU, espacio en disco, interfaces de red, logs de error), despierta dispositivos propios y reinicia puentes remotamente.',
      '<strong>Terminal Remota (`INTERCOMT`):</strong> envía instrucciones directas desde tu móvil hacia tu estación de trabajo con historial en tiempo real.'
    ],
    modules: [
      'Monitor Sentinel HD en streaming directo con controles iniciar/detener/despertar',
      'Espejo Visual en vivo de pantallas de servidores o equipos propios',
      'Consola SSH integrada en el navegador móvil (CPU, disco, red, logs y comandos libres)',
      'Terminal de órdenes remotas (`INTERCOMT`) y verificación física de procesos en RAM/PIDs',
      'Acceso privado mediante túnel HTTPS cifrado y red Tailscale VPN'
    ],
    stack: ['Mando DAC PWA', 'Streaming HD / Visual Mirror', 'SSH Remoto Cifrado', 'Tailscale VPN', 'Cloudflare Tunnel'],
    deliverables: [
      'Panel de control móvil corporativo a medida para tus servidores, PCs y sistemas críticos',
      'Acceso cifrado de extremo a extremo sin exponer puertos del router',
      'Vigilancia de procesos con eliminación de zombis y alertas instantáneas a Telegram'
    ]
  },
  {
    id: 'app_comisiones_embalse',
    group: 'MANDO DAC · BILLING & B2B',
    code: 'APP.06 · COMISIONES & TALENTO',
    title: 'Contabilidad de Comisiones, Embalse B2B Exportable y Máquina de Talento',
    serviceKey: 'control_tower',
    accent: 'emerald',
    tagline: 'Panel financiero y operativo que calcula liquidaciones de comisiones en vivo, gestiona un embalse segmentado de cuentas B2B exportable por email y orquesta máquinas dedicadas a talento/RRHH y socios.',
    gallery: [
      {
        src: 'assets/eco_b2b_engine.png',
        caption: 'Motor de inteligencia B2B, embalse segmentado y escucha activa con alertas en tiempo real.'
      },
      {
        src: 'assets/eco_tower_licenses.png',
        caption: 'Integración directa con licencias activas, ciclos de facturación y reparto automático de comisiones.'
      }
    ],
    howItWorks: [
      '<strong>Contabilidad y Comisiones Automáticas:</strong> configurable por porcentaje base, cruza clientes activos, fechas de ciclo y métricas para calcular automáticamente el importe a liquidar sin hojas de Excel manuales.',
      '<strong>Planificador / Embalse B2B Exportable:</strong> filtra tu base corporativa por país, nicho/sector y volumen exacto y recibe el lote limpio en tu correo electrónico con un solo clic.',
      '<strong>Máquina de Talento / RRHH & Reclutador de Nicho:</strong> flujos especializados para captar candidatos/CVs, comerciales o distribuidores con su propio módulo «Oído IA» que detecta respuestas interesadas.'
    ],
    modules: [
      'Tabla en vivo de facturación, ciclos, porcentaje de comisión ajustable y cálculo de cobros',
      'Embalse B2B filtrable por país, sector y cantidad con envío automático por email',
      'Máquina de Talento (RRHH/CVs), Reclutador B2B de nicho y seguimiento de socios',
      'Conectado con auditoría defensiva Wi-Fi/WAF/OSINT bajo contrato NDA'
    ],
    stack: ['Billing Engine', 'SQLite / CSV Embalse', 'SMTP Export Auto', 'Oído IA RRHH/B2B'],
    deliverables: [
      'Panel de comisiones y métricas conectado a tu base de clientes o licencias',
      'Gestor exportable de bases corporativas B2B y flujos de reclutamiento con cumplimiento RGPD/LSSI-CE',
      'Reportes automáticos por correo y alertas instantáneas al móvil'
    ],
    legalNote: 'Cumplimiento ES/UE: Toda gestión de bases de datos B2B y candidaturas RRHH se configura bajo criterios RGPD, LOPDGDD art. 19 y LSSI-CE con mecanismos de baja y control por parte de la empresa titular.'
  },

  /* ===================== 12 VERTICALES DEL CATÁLOGO ===================== */
  {
    id: 'sys_web_saas',
    group: 'CATÁLOGO · SYS.01',
    code: 'SYS.01 · WEB, APPS & SAAS',
    title: 'Desarrollo de Apps Móviles (PWA), Webs y Plataformas SaaS',
    serviceKey: 'web_saas',
    accent: 'cyan',
    tagline: 'Creamos aplicaciones móviles instalables (PWA), webs de alto impacto, cotizadores por sector y plataformas SaaS multi-cliente con código 100% propio y arquitectura moderna.',
    gallery: [
      { src: 'assets/apps/app_cerebro_hacker_main.png', caption: 'Ejemplo real de app PWA compleja: Cerebro Hacker (17+ módulos nativos de audio e IA).' },
      { src: 'assets/apps/app_fumigaciones.png', caption: 'Ejemplo real de app cotizadora sectorial: D.E.C. Fumigación con envío a WhatsApp y Telegram.' },
      { src: 'assets/apps/app_menu_inteligente.png', caption: 'Ejemplo real de web app comercial de lujo: Menú Inteligente 0% comisiones.' }
    ],
    howItWorks: [
      '<strong>Diseño a medida sin plantillas pesadas:</strong> arquitectura rápida (HTML5, JS moderno, Python/FastAPI, Node.js) optimizada para móvil y escritorio desde el día uno.',
      '<strong>Apps instalables sin comisiones de App Store:</strong> tus clientes la añaden a su pantalla de inicio en iOS y Android con experiencia fluida y actualizaciones instantáneas.',
      '<strong>Backends reales de negocio:</strong> autenticación, paneles de administración, generación automática de PDFs, contabilidad de comisiones y conexión con WhatsApp, Telegram o pasarelas.'
    ],
    modules: [
      'Webs corporativas y landings de alta conversión con identidad visual tecnológica',
      'Apps móviles instalables (PWA) para bienestar, movilidad, reservas, formación y servicios',
      'Cotizadores interactivos con QR y presupuesto directo a WhatsApp/Email',
      'Plataformas SaaS completas con roles, bases de datos y APIs propias'
    ],
    stack: ['HTML5 / CSS3 / JS', 'PWA Mobile', 'Python FastAPI / Node.js', 'PDF Engine', 'Cloud HTTPS'],
    deliverables: [
      'Código fuente 100% de tu propiedad y desplegado bajo tu dominio propio',
      'Certificado SSL/HTTPS, textos legales ES/UE (LSSI-CE/RGPD) y velocidad optimizada',
      'Pruebas reales en escritorio y móvil antes de publicar'
    ]
  },
  {
    id: 'sys_ar_3d',
    group: 'CATÁLOGO · SYS.02',
    code: 'SYS.02 · 3D & WEBXR',
    title: 'Cartas Digitales 3D en Realidad Aumentada & Menús 0% Comisiones',
    serviceKey: 'ar_3d',
    accent: 'gold',
    tagline: 'Convierte tu carta o catálogo en una experiencia viral: tus clientes giran platos o productos en 3D real sobre su propia mesa desde la cámara del móvil y piden sin comisiones de intermediarios.',
    gallery: [
      { src: 'assets/eco_mesaviva.png', caption: 'Proyección AR 3D real sobre mesa de restaurante mediante QR sin descargar aplicaciones.' },
      { src: 'assets/apps/app_menu_inteligente.png', caption: 'Carta digital premium 0% comisiones lista para pedidos en mesa, habitación o domicilio.' }
    ],
    howItWorks: [
      '<strong>Cero instalaciones:</strong> el cliente escanea el QR de la mesa o ficha de producto y visualiza el modelo 3D interactivo directamente en Safari (iOS) o Chrome (Android).',
      '<strong>Realidad Aumentada real (WebXR / Quick Look):</strong> con un botón proyecta el plato, mueble o producto a escala real en su entorno físico.',
      '<strong>Pedidos directos 0% comisiones:</strong> conectado a tu WhatsApp o Telegram de cocina/comercial para ahorrar miles de euros al año frente a apps de terceros.'
    ],
    modules: [
      'Visor 3D WebGL interactivo (360° táctil) + modo AR nativo iOS/Android',
      'Menú Inteligente 0% comisiones con carrito y avisos inmediatos a cocina/barra',
      'Gestión rápida de precios, alérgenos, idiomas y platos del día',
      'Aplicable a restaurantes, hoteles, inmobiliarias, concesionarios y comercio'
    ],
    stack: ['WebXR / Model-Viewer', 'GLB / USDZ 3D', 'QR Dinámico', 'WhatsApp/Telegram Orders'],
    deliverables: [
      'Carta o catálogo AR 3D publicado y listo para escanear en local o web',
      'Integración de modelos 3D optimizados para carga rápida en 4G/5G',
      'Guía sencilla de actualización de catálogo y códigos QR listos para imprimir'
    ]
  },
  {
    id: 'sys_tiktok_factory',
    group: 'CATÁLOGO · SYS.03',
    code: 'SYS.03 · CONTENIDO IA',
    title: 'Fábricas de Vídeo Vertical IA y Publicación Multicanal (TikTok, IG, FB)',
    serviceKey: 'tiktok_factory',
    accent: 'purple',
    tagline: 'Tu propia línea de montaje audiovisual 24/7: genera vídeos verticales Full HD con tu marca y voz neural en español y los distribuye automáticamente a TikTok, Instagram Reels, Facebook Reels, Shorts y tu grupo de Telegram.',
    gallery: [
      { src: 'assets/spot_ai_funnel.png', caption: 'Pipeline completo: guion rotativo + voz neural + render 9:16 Full HD + distribución multicanal.' },
      { src: 'assets/eco_content_agents.png', caption: 'Sincronización automática con Telegram y embudo de atención 24/7 en WhatsApp y DM.' }
    ],
    howItWorks: [
      '<strong>Producción 100% automatizada en tu VPS:</strong> el motor rota guiones estratégicos de tu negocio, genera locución neural natural en español, sincroniza subtítulos y renderiza vídeo 1080×1920 Full HD con tu identidad visual.',
      '<strong>Publicación multicanal sin trabajo manual:</strong> distribuye en horarios programados a <strong>TikTok, Instagram Reels, Facebook Reels y YouTube Shorts</strong> con copy SEO optimizado.',
      '<strong>Copia instantánea a Telegram + Botón ON/OFF móvil:</strong> cada pieza publicada llega automáticamente a tu grupo de Telegram y puedes pausar o disparar vídeos desde el móvil con un toque.'
    ],
    modules: [
      'Renderizador automático Full HD 9:16 (FFmpeg + Python) con tu paleta, logo y CTA',
      'Publicadores aislados para TikTok, Instagram Reels, Facebook Reels y YouTube Shorts',
      'Motor de bienvenidas DM anti-ráfaga y redirección automática al embudo de WhatsApp',
      'Envío automático de vídeo + texto SEO al grupo de Telegram e interruptor ON/OFF móvil'
    ],
    stack: ['Python + FFmpeg', 'Edge-TTS / Voz Neural', 'TikTok · IG · FB Bridges', 'Telegram Auto-Sync'],
    deliverables: [
      'Fábrica de vídeo aislada en tu servidor con banco de guiones a medida de tu sector',
      'Horarios diarios programados con protección anti-bloqueo y control desde tu smartphone',
      'Integración directa con tu grupo de Telegram para supervisión y reutilización'
    ]
  },
  {
    id: 'sys_ai_agents',
    group: 'CATÁLOGO · SYS.04',
    code: 'SYS.04 · IA EJECUTIVA 24/7',
    title: 'Agentes IA Ejecutivos 24/7 (WhatsApp, Telegram, Voz PTT, OCR y JARVIS)',
    serviceKey: 'ai_agents',
    accent: 'emerald',
    tagline: 'No es un chatbot básico con menús rígidos: es un agente multimodal real con 9 brazos ejecutivos que escucha y responde notas de voz, ve capturas y comprobantes, controla tus sistemas ON/OFF y opera tus grupos con tu confirmación.',
    gallery: [
      { src: 'assets/eco_content_agents.png', caption: 'Atención omnicanal WhatsApp, Telegram y DM con alertas de cierre al instante.' },
      { src: 'assets/spot_ai_funnel.png', caption: 'Integración total entre captación de vídeo, agente IA multimodal y reserva de citas.' }
    ],
    howItWorks: [
      '<strong>Audio bidireccional real + Visión Artificial (OCR):</strong> entiende notas de voz que envían tus clientes, puede responderles con <strong>notas de voz neuronales Opus</strong>, y analiza fotos/capturas para leer errores o <strong>auditar comprobantes de pago</strong>.',
      '<strong>Brazos ejecutivos reales bajo candado de seguridad:</strong> le ordenas por chat o voz encender/apagar bots y sistemas (`ON/OFF`), redactar comunicados para tus <strong>grupos de WhatsApp o Telegram</strong> (siempre te enseña borrador antes de publicar) o leer/enviar/limpiar tu <strong>Gmail</strong>.',
      '<strong>Memoria viva reprogramable sin programar:</strong> le escribes <em>«A partir de ahora…»</em> por WhatsApp y guarda la nueva regla comercial al segundo; cuentas además con <strong>Lista Negra instantánea</strong> y comando <code>desactivar ia</code> para intervenir tú cuando quieras.',
      '<strong>Cierre comercial y citas Plug & Play:</strong> agenda reservas automáticamente, envía QR de pago, gestiona licencias en la nube, programa seguimientos a hora exacta y lanza <strong>[ALERTA DE VENTA]</strong> a tu Telegram.'
    ],
    modules: [
      'Motor dual DeepSeek + Gemini con búsqueda en Google en vivo y respaldo automático',
      'WhatsApp WebSocket nativo (Baileys 2.0 ligero) + Telegram + flujos n8n',
      'Transcripción STT + envío de Notas de Voz reales (Opus PTT) a ti o a clientes',
      'Visión OCR de imágenes, capturas de software y comprobantes de pago',
      'Control ON/OFF de bots/sistemas, borradores a grupos WA/TG, Gmail IMAP/SMTP y Scheduler',
      'Memoria viva editable por chat, Lista Negra inteligente, Reservas Plug & Play y voz JARVIS'
    ],
    stack: ['DeepSeek + Gemini Vision/STT', 'WhatsApp Baileys 2.0', 'Opus Edge-TTS', 'Gmail IMAP/SMTP', 'n8n & JARVIS'],
    deliverables: [
      'Agente IA entrenado con el catálogo, tarifas, FAQs y tono exacto de tu empresa',
      'Conexión a WhatsApp, Telegram, correo y/o reservas según tus necesidades',
      'Panel ON/OFF, lista negra de contactos privados y pruebas reales de punta a punta'
    ]
  },
  {
    id: 'sys_quant_software',
    group: 'CATÁLOGO · SYS.05',
    code: 'SYS.05 · QUANT MT5 & SAAS',
    title: 'Software Algorítmico Multi-Activo (Aurum 2, Kronos, Nexus USA y Ares Pro)',
    serviceKey: 'quant_software',
    accent: 'gold',
    tagline: 'Arquitectura técnica propia en Python y MetaTrader 5 (MQL5) operando en nuestra Torre de Control SaaS sobre 4 mercados — Oro (XAUUSD), Bitcoin 24/7 (BTCUSD), Índices USA (NAS100 y SPX500) y Forex multi-par — replicable a medida para tus propias reglas bajo control exclusivo.',
    gallery: [
      { src: 'assets/spot_quant_tower.png', caption: 'Torre de Control SaaS y Relojes Cockpit en tiempo real para motores multi-mercado en Python y MQL5.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'Hub Multi-Tenant con Signal Hubs, Ledgers auditables, Copiers nativos y licencias VIP aisladas por cliente.' }
    ],
    howItWorks: [
      '<strong>Aurum 2 (Oro · <code>XAUUSD</code> / <code>GOLD</code>):</strong> motor cuantitativo en Python conectado a MetaTrader 5 con lectura de contexto multi-activo (divisas y metales de referencia + calendario macroeconómico), <strong>Reloj Cockpit HUD en tiempo real</strong>, Copier nativo (<code>Aurum2_Copier.mq5</code>), auto-resolución de símbolo por bróker y Signal Hub multi-cliente.',
      '<strong>Kronos BTC (Bitcoin 24/7 · <code>BTCUSD</code> / <code>BTCUSDT</code>):</strong> arquitectura Dual-Engine diseñada para el mercado cripto ininterrumpido los 365 días, con caché de velas, <strong>Signal Hub + Ledger auditable de eventos</strong>, capa de cifrado dedicada, workers headless aislados y licenciamiento propio.',
      '<strong>Nexus USA (Índices Bursátiles EE. UU. · <code>NAS100</code> y <code>SPX500</code>):</strong> motor dedicado a los principales índices americanos (Nasdaq 100 y S&amp;P 500) con <strong>Copier nativo MQL5</strong>, mapeo automático de sufijos por bróker (<code>NAS100</code>/<code>USTEC</code>/<code>US100</code> y <code>SPX500</code>/<code>US500</code>), Signal Hub, Ledger y telemetría en directo.',
      '<strong>Ares Bionic Pro (Forex Multi-Par · <code>EURUSD</code>, <code>GBPUSD</code>, <code>USDJPY</code>, <code>GBPJPY</code>, <code>AUDUSD</code>, <code>AUDCAD</code>, <code>USDCAD</code>, <code>USDCHF</code>, <code>EURJPY</code>):</strong> terminal SaaS multi-cliente con feed de mercado propio, Gateway móvil, workers independientes y gestión de licencias con vínculo HWID y revocación en 1 clic.',
      '<strong>Cero exposición de estrategia y control 100% del cliente:</strong> la lógica interna propietaria nunca se divulga; diseñamos e implementamos tu propio software técnico, backtesting histórico e infraestructura SaaS sobre tus cuentas y reglas exclusivas.'
    ],
    modules: [
      'Aurum 2 (Oro · XAUUSD): motor Python + Copier MQL5 + Reloj Cockpit HUD + auto-resolución de bróker',
      'Kronos BTC (Bitcoin 24/7 · BTCUSD/BTCUSDT): Dual-Engine + Signal Hub + Ledger auditable + cifrado',
      'Nexus USA (Índices · NAS100 & SPX500): Copier nativo MQL5 + mapeo multi-bróker + telemetría',
      'Ares Bionic Pro (Divisas Forex multi-par): Terminal SaaS v2 + Gateway móvil + licencias HWID',
      'Backtesting cuantitativo sobre históricos reales, aislamiento por cuenta y watchdogs Zero-Zombie'
    ],
    stack: ['MQL5 Copiers / MT5', 'Python Signal Hubs', 'Reloj Cockpit HUD', 'Ledger & Cifrado', 'Multi-Tenant VPS'],
    deliverables: [
      'Desarrollo a medida de Expert Advisors MQL5, motores Python, Copiers o consolas Cockpit según tus reglas técnicas',
      'Infraestructura SaaS multi-cliente con aislamiento por cuenta, backtesting y telemetría móvil en vivo',
      'Despliegue verificado en VPS dedicado con control 100% exclusivo por parte del usuario titular'
    ],
    legalNote: 'Aviso CNMV / MiFID II / ESMA: Mostramos nuestra capacidad de ingeniería informática sobre arquitectura, activos soportados e infraestructura SaaS sin divulgar estrategias propietarias. Prestamos exclusivamente desarrollo de software técnico bajo control total del cliente; no somos ESI, no prestamos asesoramiento financiero ni gestión discrecional de capitales, ni comercializamos opciones binarias a minoristas en la UE.'
  },
  {
    id: 'sys_cloud_vps',
    group: 'CATÁLOGO · SYS.06',
    code: 'SYS.06 · CLOUD VPS',
    title: 'Infraestructura Cloud VPS 24/7 y Redes Privadas Cifradas (VPN)',
    serviceKey: 'cloud_vps',
    accent: 'cyan',
    tagline: 'Desplegamos tus aplicaciones, APIs, bases de datos y bots en servidores dedicados 24/7 endurecidos, unidos por red privada VPN cifrada y vigilados con backups automáticos.',
    gallery: [
      { src: 'assets/spot_quant_tower.png', caption: 'Monitorización continua de procesos, memoria RAM y disponibilidad 24/7.' },
      { src: 'assets/eco_cyber_kali.png', caption: 'Endurecimiento perimetral, cierre de puertos públicos y túneles cifrados Tailscale.' }
    ],
    howItWorks: [
      '<strong>Servidor propio y aislado:</strong> configuramos VPS Windows o Linux a medida, eliminando dependencias de terceros y garantizando operación continua 365 días al año.',
      '<strong>Red privada cifrada (Tailscale VPN):</strong> conectamos tus servidores, oficina y móvil en una malla cifrada sin exponer escritorio remoto (RDP) ni bases de datos a internet abierto.',
      '<strong>Protocolo Zero-Zombie:</strong> watchdogs que vigilan RAM, puertos y PIDs reales, reinician en limpio si algo falla y guardan copias de seguridad automáticas.'
    ],
    modules: [
      'Aprovisionamiento y endurecimiento de VPS Windows Server / Linux (Contabo, Hetzner, AWS…)',
      'Malla VPN cifrada Tailscale + túneles HTTPS Cloudflare sin abrir puertos en el router',
      'Watchdogs de auto-resurrección, limpieza física de procesos zombis y alertas Telegram',
      'Sistema de backups programados y plan de recuperación rápida'
    ],
    stack: ['Windows / Linux VPS', 'Tailscale VPN E2E', 'Cloudflare Tunnel', 'Watchdogs RAM/PID'],
    deliverables: [
      'Infraestructura cloud lista en producción con accesos bajo tu titularidad',
      'Firewall configurado, puertos críticos cerrados y copias automáticas verificadas',
      'Manual rápido de acceso seguro desde PC y móvil'
    ]
  },
  {
    id: 'sys_b2b_engine',
    group: 'CATÁLOGO · SYS.07',
    code: 'SYS.07 · PROSPECCIÓN B2B',
    title: 'Máquina Perpetua de Prospección B2B, LinkedIn, Talento y «Oído IA 24/7»',
    serviceKey: 'b2b_engine',
    accent: 'emerald',
    tagline: 'Pipeline continuo para empresas y equipos comerciales: prospección B2B asistida en LinkedIn, captación geolocalizada (Google Maps / Pin GPS), embalse exportable por país/nicho, Máquina de Talento/RRHH y escucha activa con IA.',
    gallery: [
      { src: 'assets/eco_b2b_engine.png', caption: 'Radar B2B 360°, embalse segmentado y escucha activa Oído IA detectando oportunidades en vivo.' },
      { src: 'assets/eco_cashenergy.png', caption: 'Caso real en producción: captación B2B de hoteles, talleres e industria conectada a dossieres PDF.' }
    ],
    howItWorks: [
      '<strong>Captación B2B multicanal:</strong> organiza cuentas corporativas por sector y ciudad (incluyendo prospección asistida en LinkedIn y búsqueda geolocalizada incluso enviando un Pin GPS por WhatsApp).',
      '<strong>Embalse B2B Exportable:</strong> segmenta por país, nicho y cantidad y exporta listados limpios directos a tu correo en un clic.',
      '<strong>Módulo «Oído IA 24/7»:</strong> monitoriza tus bandejas corporativas en tiempo real, distingue respuestas interesadas de rebotes/bajas, prepara contestaciones breves y te avisa al instante.',
      '<strong>Flujos para Ventas, Socios y Talento/RRHH:</strong> adaptable tanto a venta B2B como a captación de comerciales, distribuidores o talento técnico.'
    ],
    modules: [
      'Prospección B2B asistida en LinkedIn + búsqueda geolocalizada Google Maps / Pin GPS',
      'Embalse corporativo filtrable por país, sector y volumen con exportación automática',
      'Secuencias multicanal con ritmo controlado, programación horaria y gestión automática de opt-out',
      '«Oído IA 24/7» sobre IMAP SSL + Máquina de Talento (CVs) y Reclutador de Nicho'
    ],
    stack: ['LinkedIn B2B Flow', 'Google Maps / GPS', 'Oído IA IMAP SSL', 'Embalse CSV/SQLite', 'Opt-Out RGPD'],
    deliverables: [
      'Motor de prospección y seguimiento configurado sobre tus cuentas corporativas',
      'Panel de embalse exportable y alertas instantáneas de respuestas calientes a Telegram/WhatsApp',
      'Mecanismos técnicos de baja inmediata (opt-out) y registro de comunicaciones'
    ],
    legalNote: 'Cumplimiento ES/UE (RGPD / LOPDGDD art. 19 / LSSI-CE art. 21): Se entrega como software técnico B2B con opt-out integrado. La base jurídica de los contactos y el cumplimiento de políticas de cada plataforma corresponden al cliente operador.'
  },
  {
    id: 'sys_doc_vault',
    group: 'CATÁLOGO · SYS.08',
    code: 'SYS.08 · BÓVEDA IA',
    title: 'Bóveda Documental IA: Facturas, Anonimización RGPD y Dossieres PDF',
    serviceKey: 'doc_vault_ai',
    accent: 'purple',
    tagline: 'Automatiza el trabajo documental que hoy consume horas de oficina: extrae datos de facturas y contratos con OCR + IA, anonimiza información sensible de forma irreversible y genera informes ejecutivos PDF en segundos.',
    gallery: [
      { src: 'assets/eco_cashenergy.png', caption: 'Bóveda Cibersegura AES-256 en producción: lectura de facturas, cálculo de ahorro y anonimización RGPD.' }
    ],
    howItWorks: [
      '<strong>Lectura automática (OCR + IA):</strong> sube una factura, tarifa o contrato en PDF o foto y el motor extrae importes, consumos, potencias, partidas y cláusulas clave al instante.',
      '<strong>Anonimización física a prueba de copia:</strong> rasteriza y elimina datos personales, NIFs, direcciones y códigos QR sin dejar texto oculto seleccionable debajo — listo para auditorías o casos de éxito.',
      '<strong>Generador de Dossieres PDF corporativos:</strong> calcula comparativas y ahorros automáticamente y maqueta un dossier profesional con tu marca listo para enviar al cliente.'
    ],
    modules: [
      'Ingesta segura de documentos con cifrado AES-256 y API privada',
      'Extracción inteligente OCR + IA de facturas energéticas, presupuestos y contratos',
      'Anonimización irreversible RGPD (cero texto oculto, cero metadatos, cero QR)',
      'Motor de cálculos comparativos y generación automática de dossieres PDF con tu branding'
    ],
    stack: ['Python OCR + Gemini IA', 'Cifrado AES-256', 'Anonimizador PDF Físico', 'ReportLab / WeasyPrint'],
    deliverables: [
      'Bóveda documental web o API conectada a tu operativa interna o WhatsApp',
      'Plantilla de dossier PDF diseñada con tu imagen corporativa',
      'Pruebas verificadas sobre documentos reales de tu negocio'
    ]
  },
  {
    id: 'sys_rpa_radar',
    group: 'CATÁLOGO · SYS.09',
    code: 'SYS.09 · RPA & RADAR',
    title: 'Extensiones Chrome/Edge, Automatización RPA y Radar de Portales IA',
    serviceKey: 'rpa_radar',
    accent: 'cyan',
    tagline: 'Ahorra horas de tareas repetitivas cada semana con extensiones privadas de navegador (como nuestra extensión LinkedIn B2B), robots RPA a medida y radares 24/7 que vigilan portales de anuncios, clasificados y proyectos freelance.',
    gallery: [
      { src: 'assets/eco_b2b_engine.png', caption: 'Radar 24/7 de oportunidades en portales + extensión privada Chrome/Edge + alertas IA.' }
    ],
    howItWorks: [
      '<strong>Extensiones privadas Chrome y Edge:</strong> herramientas instaladas en el navegador de tu equipo para asistir prospección en LinkedIn, capturar datos de fichas o rellenar CRMs en un clic.',
      '<strong>Radar 24/7 de Portales de Anuncios y Freelance:</strong> vigila de forma continua nuevas publicaciones o proyectos que encajan con tus criterios, descarta ruido y redacta un borrador de propuesta adaptado con IA.',
      '<strong>Automatización RPA de back-office:</strong> descarga facturas, sincroniza portales, monitoriza bandejas de entrada y manda alertas limpias a Telegram.'
    ],
    modules: [
      'Extensiones corporativas Chrome/Edge a medida (ej. asistente LinkedIn B2B y CRM)',
      'Monitorización inteligente de portales de anuncios, clasificados, licitaciones y freelance',
      'Filtrado automático por presupuesto/palabras clave + borrador de propuesta IA',
      'Automatización RPA de formularios y vigilancia de correo en tiempo real'
    ],
    stack: ['Chrome/Edge Manifest V3', 'Playwright / RPA Web', 'IA Scoring & Drafts', 'Telegram Alerts'],
    deliverables: [
      'Extensión privada empaquetada o bot RPA desplegado en tu equipo/VPS',
      'Reglas de filtrado personalizadas para detectar solo oportunidades rentables',
      'Configuración respetuosa con límites de ritmo y políticas de cada plataforma'
    ]
  },
  {
    id: 'sys_cyber_audit',
    group: 'CATÁLOGO · SYS.10',
    code: 'SYS.10 · CIBERSEGURIDAD NDA',
    title: 'Ciberseguridad Defensiva, Radiografía Web/WAF, OSINT y Hardening (Kali)',
    serviceKey: 'cyber_audit',
    accent: 'gold',
    tagline: 'Auditoría preventiva sobre tu propia infraestructura con entorno Kali Linux: radiografía de seguridad web y cortafuegos (WAF), auditoría OSINT de huella digital corporativa, puertos, redes Wi-Fi/WPS y periféricos USB — siempre bajo contrato NDA.',
    gallery: [
      { src: 'assets/eco_cyber_kali.png', caption: 'Entorno defensivo Kali Linux: Radiografía Web/WAF, OSINT corporativo, Wi-Fi/WPS, puertos y blindaje VPN.' }
    ],
    howItWorks: [
      '<strong>1. Autorización escrita y NDA obligatorios:</strong> definimos exactamente qué dominios, servidores o redes propiedad de tu empresa se auditan antes de ejecutar cualquier prueba.',
      '<strong>2. Radiografía Web/WAF y OSINT corporativo:</strong> evaluamos tecnologías expuestas, cabeceras HTTPS, cortafuegos (WAF) y qué datos públicos de tu empresa (correos, teléfonos, sedes, subdominios) quedan expuestos en internet.',
      '<strong>3. Auditoría de puertos, Wi-Fi/WPS corporativa y USB:</strong> detectamos puertos abiertos innecesarios (como RDP 3389), routers con WPS vulnerable o riesgos físicos en equipos.',
      '<strong>4. Hardening e informe ejecutivo en español:</strong> cerramos brechas, configuramos firewall + red cifrada Tailscale VPN y entregamos plan de remediación claro paso a paso.'
    ],
    modules: [
      'Radiografía de Seguridad Web, APIs y detección de WAF traducida a lenguaje ejecutivo',
      'Auditoría OSINT de Huella Digital Corporativa sobre activos propios',
      'Escaneo defensivo de puertos/servicios, redes Wi-Fi/WPS de oficina y auditoría USB/ADB',
      'Hardening de servidores VPS, cierre de RDP/SSH al exterior y despliegue de VPN cifrada'
    ],
    stack: ['Kali Linux Defensivo', 'WAF & SSL Audit', 'OSINT Corporativo', 'Firewall & Tailscale VPN'],
    deliverables: [
      'Acuerdo previo de alcance y confidencialidad (NDA)',
      'Informe ejecutivo priorizado (Crítico / Alto / Medio) en español sin jerga innecesaria',
      'Sesión de remediación y verificación técnica tras aplicar el blindaje'
    ],
    legalNote: 'Marco Legal Estricto (arts. 197 bis y 264 Código Penal español): Todas las auditorías se realizan EXCLUSIVAMENTE sobre sistemas, dominios o redes propiedad legítima del cliente solicitante, con autorización escrita previa y contrato NDA.'
  },
  {
    id: 'sys_saas_licenses',
    group: 'CATÁLOGO · SYS.11',
    code: 'SYS.11 · SAAS & LICENCIAS',
    title: 'Plataforma Multi-Cliente y Gestor de Licencias para Bots y Software',
    serviceKey: 'saas_licenses',
    accent: 'purple',
    tagline: 'Arquitectura probada en nuestra propia Torre SaaS (que orquesta Aurum 2, Kronos BTC, Nexus USA y Ares Bionic Pro): emite licencias con caducidad y vínculo HWID, aísla cada cliente en su consola privada y revoca accesos al segundo.',
    gallery: [
      { src: 'assets/eco_tower_licenses.png', caption: 'Hub de Licencias Multi-Tenant con emisión, renovación, caducidad y revocación instantánea para flotas SaaS.' }
    ],
    howItWorks: [
      '<strong>Monetiza tu software con control total:</strong> genera llaves por 7 días, 30 días o anuales vinculadas al cliente o HWID, incluso desde el móvil o por comando en WhatsApp, con renovación y revocación inmediata.',
      '<strong>Workers aislados y Signal Hubs por producto:</strong> arquitectura multi-tenant probada en producción con <strong>Aurum 2 (Oro), Kronos (BTC), Nexus USA (Índices) y Ares Pro (Forex)</strong>, cada uno con Ledger auditable, cifrado y consolas privadas.',
      '<strong>Métricas y bloqueos en tiempo real:</strong> visualiza licencias activas, próximas a vencer en 24h y vencidas, con enlace directo único por cliente y aislamiento total entre suscriptores.'
    ],
    modules: [
      'Generador y verificador de licencias en la nube con bloqueo por HWID/cuenta y expiración automática',
      'Métricas en vivo: activos, vencen en 24h, vencidos y buscador instantáneo de clientes',
      'Arquitectura Multi-Tenant con workers headless aislados, Signal Hubs y consolas VIP móviles',
      'Integrable con pagos (QR / suscripción), entrega automática por WhatsApp y billing de comisiones'
    ],
    stack: ['License Cloud API', 'Multi-Tenant Workers', 'HWID Binding', 'Signal Hubs & Ledgers'],
    deliverables: [
      'Servidor de licencias + panel administrador maestro en tu propia infraestructura',
      'Consola privada responsive lista para entregar a tus clientes finales',
      'Integración de validación en tus bots o aplicaciones de escritorio/web'
    ]
  },
  {
    id: 'sys_control_tower',
    group: 'CATÁLOGO · SYS.12',
    code: 'SYS.12 · TORRE DE CONTROL',
    title: 'Torre de Control Móvil, Monitor Sentinel HD, SSH y Comisiones',
    serviceKey: 'control_tower',
    accent: 'cyan',
    tagline: 'Tu centro de mando empresarial en el bolsillo: supervisa flotas SaaS (como Aurum 2, Kronos, Nexus USA y Ares Pro), enciende o apaga bots con un toque, vigila tu oficina en HD, abre el espejo visual de tu PC, lanza SSH y controla comisiones.',
    gallery: [
      { src: 'assets/spot_quant_tower.png', caption: 'Consola móvil interactiva con botones ON/OFF, telemetría y verificación física en memoria.' },
      { src: 'assets/eco_tower_licenses.png', caption: 'Integración con gestión de flota multi-cliente, licencias y túnel HTTPS cifrado.' }
    ],
    howItWorks: [
      '<strong>Mando unificado en tu smartphone:</strong> reemplaza 10 ventanas, scripts y escritorios remotos por una sola web app móvil segura sobre túnel HTTPS cifrado para gobernar tus bots (Aurum 2, Kronos, Nexus USA, Ares Pro y automatizaciones).',
      '<strong>Verificación física real (Zero-Zombie):</strong> cada interruptor comprueba procesos reales en RAM/PIDs y puertos activos, con guardianes que resucitan servicios críticos en milisegundos.',
      '<strong>Visión, SSH y Negocio en el mismo panel:</strong> combina Monitor Sentinel HD, Espejo Visual de tu PC, Consola SSH móvil, terminal remota `INTERCOMT`, gestor de licencias y tabla automática de comisiones.'
    ],
    modules: [
      'Interruptores maestros ON/OFF + logs en tiempo real + medidores de CPU y RAM',
      'Monitor Sentinel HD (streaming de oficina/equipos) y Espejo Visual en vivo',
      'Consola SSH remota desde el navegador móvil y terminal de órdenes `INTERCOMT`',
      'Panel de contabilidad de comisiones, licencias y alertas instantáneas a Telegram'
    ],
    stack: ['Flask / FastAPI Control', 'PWA Mobile Cockpit', 'Visual Mirror + SSH', 'Zero-Zombie Watchdog'],
    deliverables: [
      'Torre de Control móvil personalizada con tus propios sistemas, bots y servidores',
      'Despliegue seguro sobre Cloudflare Tunnel / Tailscale VPN con acceso protegido',
      'Certificación física de arranque, parada limpia y recuperación ante reinicios'
    ]
  }
];
