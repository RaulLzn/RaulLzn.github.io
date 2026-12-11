import type { L } from '../i18n';

export type Category = 'ia' | 'web' | 'infra' | 'seguridad' | 'investigacion' | 'oss' | 'movil' | 'herramientas';

export const categories: Record<Category, L> = {
  ia: { es: 'IA y agentes', en: 'AI & agents' },
  web: { es: 'Plataformas web', en: 'Web platforms' },
  infra: { es: 'Distribuidos / infra', en: 'Distributed / infra' },
  seguridad: { es: 'Seguridad', en: 'Security' },
  investigacion: { es: 'Investigación', en: 'Research' },
  oss: { es: 'Open source', en: 'Open source' },
  movil: { es: 'Móvil', en: 'Mobile' },
  herramientas: { es: 'Herramientas', en: 'Tooling' },
};

export type Media = { src: string; alt: L; kind?: 'phone' | 'screen' | 'diagram' };

export type Demo =
  | { kind: 'video'; src: string; poster: string; frame: 'browser' | 'phone' | 'plain'; url?: string | L; caption?: L; /** proporción real del video, p. ej. '1600 / 750'; evita recortes */ ratio?: string }
  | { kind: 'slides'; images: string[]; frame: 'browser' | 'plain'; url?: string | L; caption?: L }
  | { kind: 'terminal'; title: string; lines: { t: 'cmd' | 'out' | 'ok' | 'dim'; s: string | L }[]; caption?: L }
  | { kind: 'flow'; question: L; steps: { label: L; detail: L }[]; answer: L; caption?: L };

export type Project = {
  slug: string;
  title: string | L;
  tagline: L;
  summary: L;
  year: string;
  role: L;
  team?: L;
  status: L;
  categories: Category[];
  stack: string[];
  award?: { label: L; tone: 'gold' | 'lime' | 'sky' | 'rose' };
  links?: { code?: string; live?: string; extra?: { label: L; href: string } };
  featured?: boolean;
  confidential?: boolean;
  demo?: Demo;
  highlights: L[];
  body: L[];
  gallery?: Media[];
};

const m = (p: string) => `media/${p}`;

export const projects: Project[] = [
  {
    slug: 'veeduria-ia',
    title: 'Auditor Inteligente',
    tagline: { es: 'Veeduría ciudadana con agentes de IA sobre 8,7 M de contratos públicos', en: 'Citizen oversight with AI agents over 8.7M public contracts' },
    summary: {
      es: 'Pregúntale en lenguaje natural a la contratación pública de Colombia (SECOP) y recibe cifras verificadas, con su fuente y alertas de riesgo.',
      en: 'Ask Colombia’s public procurement data (SECOP) in plain language and get verified figures with their source and risk alerts.',
    },
    year: '2026',
    role: { es: 'Desarrollador principal', en: 'Lead developer' },
    team: { es: 'Equipo de cuatro', en: 'Team of four' },
    status: { es: 'Concurso Datos al Ecosistema 2026 · MinTIC', en: 'Datos al Ecosistema 2026 contest · MinTIC' },
    categories: ['ia', 'web'],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'RAG', 'React', 'Docker', 'GitHub Actions', 'Claude Haiku', 'MiniMax', 'bge-m3', 'SQLGlot'],
    award: { label: { es: 'MinTIC · nivel avanzado', en: 'MinTIC · advanced track' }, tone: 'sky' },
    featured: true,
    demo: {
      kind: 'flow',
      question: { es: '¿Qué contratos de alimentación escolar en Santander superaron su valor inicial en más de 50 %?', en: 'Which school-meal contracts in Santander exceeded their initial value by more than 50%?' },
      steps: [
        { label: { es: 'Agente de búsqueda', en: 'Search agent' }, detail: { es: 'RAG con pgvector ubica las tablas y columnas relevantes', en: 'RAG over pgvector finds the relevant tables and columns' } },
        { label: { es: 'Agente SQL', en: 'SQL agent' }, detail: { es: 'Genera la consulta y la valida antes de ejecutarla', en: 'Writes the query and validates it before running' } },
        { label: { es: 'Agente auditor', en: 'Audit agent' }, detail: { es: 'Detecta valores atípicos y genera alertas de riesgo', en: 'Flags outliers and raises risk alerts' } },
        { label: { es: 'Síntesis', en: 'Synthesis' }, detail: { es: 'Redacta el reporte con cada cifra trazable', en: 'Writes the report with every figure traceable' } },
      ],
      answer: { es: '12 contratos · 3 alertas de riesgo · fuente: SECOP II', en: '12 contracts · 3 risk alerts · source: SECOP II' },
      caption: { es: 'Recorrido ilustrativo de una consulta por los cuatro agentes.', en: 'Illustrative walk of a query through the four agents.' },
    },
    highlights: [
      { es: '8,7 millones de registros de SECOP consultables en lenguaje natural.', en: '8.7 million SECOP records queryable in natural language.' },
      { es: 'Siete servicios; FastAPI orquesta cuatro agentes especializados.', en: 'Seven services; FastAPI orchestrates four specialized agents.' },
      { es: 'Cada consulta SQL generada se valida antes de ejecutarse.', en: 'Every generated SQL query is validated before it runs.' },
      { es: 'Más de 420 pruebas automatizadas e integración continua.', en: '420+ automated tests and continuous integration.' },
    ],
    body: [
      {
        es: 'Los datos de contratación pública son abiertos, pero leerlos exige saber SQL, conocer el esquema de SECOP y cruzar fuentes a mano. El Auditor Inteligente convierte una pregunta ciudadana en una auditoría: busca los datos correctos, construye la consulta, revisa señales de riesgo y explica el resultado con sus fuentes.',
        en: 'Public procurement data is open, but reading it requires SQL, knowledge of the SECOP schema and manual cross-referencing. The Intelligent Auditor turns a citizen’s question into an audit: it finds the right data, builds the query, checks risk signals and explains the result with its sources.',
      },
      {
        es: 'Fui el principal desarrollador: diseñé la arquitectura de siete servicios, el orquestador de agentes y la capa de búsqueda semántica, y monté la batería de pruebas y el CI que mantuvo el proyecto estable durante el concurso.',
        en: 'I was the lead developer: I designed the seven-service architecture, the agent orchestrator and the semantic search layer, and set up the test suite and CI that kept the project stable during the contest.',
      },
    ],
    gallery: [
      { src: m('veeduria-ia/cover.webp'), alt: { es: 'Portada del Auditor Inteligente', en: 'Intelligent Auditor cover' } },
      { src: m('veeduria-ia/como-funciona.webp'), alt: { es: 'Cómo funciona en cuatro pasos', en: 'How it works in four steps' }, kind: 'diagram' },
      { src: m('veeduria-ia/solucion.webp'), alt: { es: 'Chatbot tradicional frente al sistema de agentes', en: 'Traditional chatbot vs. the agent system' }, kind: 'diagram' },
      { src: m('veeduria-ia/arquitectura.webp'), alt: { es: 'Diagrama de componentes', en: 'Component diagram' }, kind: 'diagram' },
    ],
  },
  {
    slug: 'apollo-mobility-copilot',
    title: 'Apollo Mobility Copilot',
    tagline: { es: 'Memoria visual para operaciones de tráfico · 1.er lugar Voxel51', en: 'Visual memory for traffic operations · 1st place Voxel51' },
    summary: {
      es: 'Ante una escena nueva, recupera escenas históricas parecidas, estima su estado por consenso y prioriza los casos críticos para revisión humana.',
      en: 'Given a new scene, it retrieves similar historical scenes, estimates its state by consensus and prioritizes critical cases for human review.',
    },
    year: '2026',
    role: { es: 'Desarrollador principal', en: 'Lead developer' },
    team: { es: 'Equipo de cuatro', en: 'Team of four' },
    status: { es: 'Data Agents: Visual Agents Hackathon', en: 'Data Agents: Visual Agents Hackathon' },
    categories: ['ia'],
    stack: ['Python', 'FiftyOne', 'YOLO11', 'CLIP', 'Moondream', 'PyTorch', 'CUDA'],
    award: { label: { es: '1.er lugar · reto Voxel51', en: '1st place · Voxel51 challenge' }, tone: 'gold' },
    featured: true,
    demo: {
      kind: 'video', src: m('apollo/demo.mp4'), poster: m('apollo/demo-poster.webp'), frame: 'plain',
      caption: { es: 'Detección y estado del flujo cuadro a cuadro: normal, densidad creciente, cuello de botella.', en: 'Frame-by-frame detection and flow state: normal, rising density, bottleneck.' },
    },
    highlights: [
      { es: 'Detección de vehículos con YOLO11 y estado del flujo por escena.', en: 'Vehicle detection with YOLO11 and per-scene flow state.' },
      { es: 'Búsqueda por similitud con embeddings CLIP y FiftyOne Brain.', en: 'Similarity search with CLIP embeddings and FiftyOne Brain.' },
      { es: 'Descripción de escenas con un modelo de visión y lenguaje (Moondream).', en: 'Scene captioning with a vision-language model (Moondream).' },
      { es: 'Plugin de FiftyOne que agrupa los casos dudosos en vistas para revisión humana.', en: 'FiftyOne plugin that queues doubtful cases into views for human review.' },
    ],
    body: [
      {
        es: 'Los centros de control de tráfico reciben más video del que pueden mirar. Apollo le da memoria al sistema: cada escena nueva se compara con cientos de escenas pasadas (548 en la demo) para estimar si hay congestión, por qué y qué tan urgente es.',
        en: 'Traffic control centers receive more video than they can watch. Apollo gives the system a memory: every new scene is compared against hundreds of past scenes (548 in the demo) to estimate whether there is congestion, why, and how urgent it is.',
      },
      {
        es: 'El enfoque sirve igual para seguridad vial, inspección industrial o retail: cualquier dominio donde un operador humano necesita que la máquina le diga dónde mirar primero.',
        en: 'The same approach works for road safety, industrial inspection or retail: any domain where a human operator needs the machine to point out where to look first.',
      },
    ],
    gallery: [
      { src: m('apollo/frame-a.webp'), alt: { es: 'Escena anotada con detecciones', en: 'Annotated scene with detections' } },
      { src: m('apollo/frame-b.webp'), alt: { es: 'Estado del flujo en la línea de tiempo', en: 'Flow state on the timeline' } },
    ],
  },
  {
    slug: 'simgn',
    title: 'SIMGN',
    tagline: { es: 'Monitoreo del gas natural en Colombia · publicado por el Gobierno', en: 'Natural gas monitoring for Colombia · published by the Government' },
    summary: {
      es: 'Integra producción, demanda y regalías de MinEnergía, UPME y ANH en un solo tablero con mapas por departamento. Está en la galería oficial de usos de datos.gov.co.',
      en: 'Brings production, demand and royalties from MinEnergía, UPME and ANH into a single dashboard with maps by department. Featured in the official datos.gov.co use-case gallery.',
    },
    year: '2025',
    role: { es: 'Backend, ETL y API', en: 'Backend, ETL & API' },
    team: { es: 'Equipo de cuatro', en: 'Team of four' },
    status: { es: 'Publicado en datos.gov.co', en: 'Published on datos.gov.co' },
    categories: ['web'],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'pandas', 'React', 'TypeScript', 'Recharts', 'ReportLab'],
    award: { label: { es: 'Publicado por MinTIC', en: 'Published by MinTIC' }, tone: 'lime' },
    links: { live: 'https://herramientas.datos.gov.co/usos/simgn' },
    featured: true,
    demo: {
      kind: 'video', src: m('simgn/demo.mp4'), poster: m('simgn/estadisticas.webp'), frame: 'browser', url: { es: 'simgn · tablero estratégico', en: 'simgn · strategic dashboard' },
      caption: { es: 'Grabado con la app corriendo: tablero, producción, demanda, regalías y mapa por departamento.', en: 'Recorded with the app running: dashboard, production, demand, royalties and the department map.' },
    },
    highlights: [
      { es: 'ETL en Python que normaliza fuentes dispersas de tres entidades.', en: 'Python ETL normalizing scattered sources from three agencies.' },
      { es: 'API con más de 30 endpoints y exportaciones CSV, Excel y PDF.', en: 'API with 30+ endpoints and CSV, Excel and PDF exports.' },
      { es: 'Tablero interactivo con inteligencia territorial por departamento.', en: 'Interactive dashboard with territorial insights by department.' },
    ],
    body: [
      {
        es: 'Analistas, entes de control y ciudadanos tenían que visitar varios portales y cruzar archivos a mano para entender el sector del gas natural. SIMGN crea un punto único de consulta: automatiza la carga de datos oficiales y permite ver brechas entre oferta y demanda en un mapa.',
        en: 'Analysts, oversight bodies and citizens had to visit several portals and cross files by hand to understand the natural gas sector. SIMGN creates a single source of truth: it automates loading official data and shows supply/demand gaps on a map.',
      },
    ],
    gallery: [
      { src: m('simgn/mapa.webp'), alt: { es: 'Mapa interactivo por departamento', en: 'Interactive map by department' } },
      { src: m('simgn/demanda.webp'), alt: { es: 'Proyección de demanda y alerta de déficit', en: 'Demand projection and deficit alert' } },
      { src: m('simgn/regalias.webp'), alt: { es: 'Gestión de regalías', en: 'Royalties' } },
      { src: m('simgn/produccion.webp'), alt: { es: 'Análisis de producción', en: 'Production analysis' } },
      { src: m('simgn/datos-gov.webp'), alt: { es: 'Ficha oficial en datos.gov.co', en: 'Official page on datos.gov.co' } },
    ],
  },
  {
    slug: 'la-cajita',
    title: 'La Cajita',
    tagline: { es: 'Pagos y remesas para quien tiene o no cuenta bancaria', en: 'Payments and remittances for the banked and unbanked' },
    summary: {
      es: 'Cobro con QR y SMS, reparto automático de ventas hasta saldar deudas, retiro con PIN en corresponsal y remesas, sobre Open Payments (Interledger).',
      en: 'QR and SMS payments, automatic revenue splitting to pay off debts, PIN cash-out at agents and remittances, built on Open Payments (Interledger).',
    },
    year: '2026',
    role: { es: 'Full-stack', en: 'Full-stack' },
    team: { es: 'Equipo de cuatro', en: 'Team of four' },
    status: { es: 'Open Payments Hackathon · Medellín', en: 'Open Payments Hackathon · Medellín' },
    categories: ['web', 'movil'],
    stack: ['Node.js', 'Express', 'Open Payments API', 'Interledger', 'SQLite', 'PlantUML'],
    links: { code: 'https://github.com/ApollooProjects/OpenPaymentsHackathon2026Interledger-Apollo' },
    featured: true,
    demo: {
      kind: 'video', src: m('la-cajita/demo.mp4'), poster: m('la-cajita/08-inicio-con-cuenta.webp'), frame: 'phone',
      caption: { es: 'Recorrido real: autorizar el pago, PIN por SMS y movimientos.', en: 'Real walkthrough: authorize payment, PIN by SMS and transactions.' },
    },
    highlights: [
      { es: 'Reparto automático: cada venta abona por porcentaje a una deuda hasta saldarla.', en: 'Automatic split: each sale pays a share toward a debt until it is settled.' },
      { es: 'Personas sin cuenta reciben dinero por SMS y retiran con PIN en un corresponsal.', en: 'People without an account get paid by SMS and cash out with a PIN at an agent.' },
      { es: 'Remesas con cotización previa y recibo verificable de Open Payments.', en: 'Remittances with an upfront quote and a verifiable Open Payments receipt.' },
    ],
    body: [
      {
        es: 'Construida en menos de 24 horas para el Open Payments Hackathon 2026 (Interledger Foundation, en Ruta N, Medellín). La idea: que un tendero pueda cobrar con su celular aunque su cliente no tenga banco, y que sus ventas paguen solas sus deudas.',
        en: 'Built in under 24 hours for the Open Payments Hackathon 2026 (Interledger Foundation, at Ruta N, Medellín). The idea: a shopkeeper can get paid with their phone even if the customer has no bank, and their sales pay off their debts automatically.',
      },
      {
        es: 'Todo corre contra el testnet de Interledger: el corresponsal y la entrega del efectivo son simulados, pero el pago a la wallet del corresponsal es real.',
        en: 'Everything runs against the Interledger testnet: the cash agent and the cash handover are simulated, but the payment to the agent’s wallet is real.',
      },
    ],
    gallery: [
      { src: m('la-cajita/01-portada.webp'), alt: { es: 'Pantalla de inicio', en: 'Landing screen' }, kind: 'phone' },
      { src: m('la-cajita/14-reparto-detalle-qr-estatico.webp'), alt: { es: 'Reparto automático con QR', en: 'Automatic split with QR' }, kind: 'phone' },
      { src: m('la-cajita/29-cobrar-qr-sin-cuenta.webp'), alt: { es: 'Cobro con QR sin cuenta', en: 'QR payment without account' }, kind: 'phone' },
      { src: m('la-cajita/08-inicio-con-cuenta.webp'), alt: { es: 'Inicio con billetera conectada', en: 'Home with connected wallet' }, kind: 'phone' },
      { src: m('la-cajita/arquitectura.webp'), alt: { es: 'Arquitectura', en: 'Architecture' }, kind: 'diagram' },
    ],
  },
  {
    slug: 'pliego',
    title: 'Pliego',
    tagline: { es: 'Biblioteca documental local-first para escritorio y web', en: 'Local-first document library for desktop and web' },
    summary: {
      es: 'Organiza, conecta, lee y edita documentos sin depender de la nube. 9 instaladores para Linux, Windows y macOS (Intel y Apple Silicon), con auto-actualización firmada.',
      en: 'Organize, link, read and edit documents without depending on the cloud. 9 installers for Linux, Windows and macOS (Intel and Apple Silicon), with signed auto-updates.',
    },
    year: '2026',
    role: { es: 'Autor', en: 'Author' },
    status: { es: 'v1.8.0 publicada', en: 'v1.8.0 released' },
    categories: ['oss', 'herramientas'],
    stack: ['Tauri 2', 'Rust', 'JavaScript', 'WebAssembly', 'Vite', 'GitHub Actions'],
    links: { code: 'https://github.com/RaulLzn/pliego', live: 'https://raullzn.github.io/pliego/' },
    featured: true,
    demo: {
      kind: 'video', src: m('pliego/demo.mp4'), poster: m('pliego/demo-poster.webp'), frame: 'browser', url: 'raullzn.github.io/pliego',
      caption: { es: 'Grabado en la versión web: lectura, edición, índice y ajustes de lectura.', en: 'Recorded on the web build: reading, editing, outline and reading settings.' },
    },
    highlights: [
      { es: 'Local-first: los documentos viven en tu equipo y funcionan sin conexión.', en: 'Local-first: documents live on your device and work offline.' },
      { es: 'Modo lectura cuidado: tipografías, interlineado, márgenes y resaltados con notas.', en: 'Careful reading mode: fonts, line height, margins and highlights with notes.' },
      { es: 'Pipeline de releases con actualizaciones firmadas para Linux y Windows (x64) y macOS (Intel y Apple Silicon).', en: 'Release pipeline with signed auto-updates for Linux and Windows (x64) and macOS (Intel and Apple Silicon).' },
    ],
    body: [
      {
        es: 'Pliego nació de una necesidad propia: leer y editar Markdown con la comodidad de un lector de libros, sin regalar mis documentos a un servicio. Está hecho con Tauri 2 y Rust para que sea liviano, y tiene una versión web instalable como PWA.',
        en: 'Pliego came from a personal need: reading and editing Markdown with the comfort of an e-reader, without handing my documents to a service. It is built with Tauri 2 and Rust to stay lightweight, and has a web version installable as a PWA.',
      },
    ],
    gallery: [{ src: m('pliego/ajustes.webp'), alt: { es: 'Ajustes de lectura', en: 'Reading settings' } }],
  },
  {
    slug: 'upb-cientifica',
    title: 'UPB-Científica',
    tagline: { es: 'Plataforma distribuida de cómputo científico: HPC/MPI + Grid', en: 'Distributed scientific computing platform: HPC/MPI + Grid' },
    summary: {
      es: 'Portal de archivos, usuarios y grupos con Keycloak, y planos de cómputo HPC/MPI y Grid/HTCondor separados, con monitoreo en Grafana. Desplegada y validada con 19/19 pruebas E2E.',
      en: 'File, user and group portal with Keycloak, plus separate HPC/MPI and Grid/HTCondor compute planes, monitored with Grafana. Deployed and validated with 19/19 E2E tests.',
    },
    year: '2026',
    role: { es: 'Arquitectura y plano de cómputo', en: 'Architecture & compute plane' },
    team: { es: 'Proyecto de curso · equipo', en: 'Course project · team' },
    status: { es: 'Desplegada · artículo final · 9 ADR', en: 'Deployed · final paper · 9 ADRs' },
    categories: ['infra', 'investigacion'],
    stack: ['Java 21', 'Go', 'C · MPI', 'HTCondor', 'gRPC', 'Java RMI', 'Keycloak', 'SeaweedFS', 'PostgreSQL', 'Prometheus', 'Grafana'],
    featured: true,
    demo: {
      kind: 'slides', frame: 'browser', url: 'upb-cientifica · portal',
      images: [m('upb-cientifica/01-mis-archivos.webp'), m('upb-cientifica/07-video-reproduciendo.webp'), m('upb-cientifica/05-galeria.webp'), m('upb-cientifica/10-grafana-estado-general.webp')],
      caption: { es: 'Portal, resultado de k-means distribuido y estado del clúster en Grafana.', en: 'Portal, distributed k-means result and cluster status in Grafana.' },
    },
    highlights: [
      { es: 'Coordiné la arquitectura y sus contratos (9 ADR) e implementé el plano de cómputo HPC.', en: 'Coordinated the architecture and its contracts (9 ADRs) and implemented the HPC compute plane.' },
      { es: 'Autenticación OIDC/JWT con Keycloak y gateway HTTP único.', en: 'OIDC/JWT auth with Keycloak and a single HTTP gateway.' },
      { es: 'Monitoreo de disponibilidad, alertas y nodos con Grafana.', en: 'Availability, alerts and node monitoring with Grafana.' },
    ],
    body: [
      {
        es: 'Proyecto final de Sistemas Distribuidos: una plataforma donde investigadores suben datos, lanzan trabajos de cómputo paralelo y comparten resultados. Separar el plano HPC del Grid permitió escalar cada uno por su lado y medir su rendimiento por separado.',
        en: 'Final project for Distributed Systems: a platform where researchers upload data, launch parallel compute jobs and share results. Splitting the HPC plane from the Grid let each scale independently and be benchmarked separately.',
      },
    ],
    gallery: [
      { src: m('upb-cientifica/11-grafana-disponibilidad-2-caidos.webp'), alt: { es: 'Grafana: disponibilidad', en: 'Grafana: availability' } },
      { src: m('upb-cientifica/benchmark.webp'), alt: { es: 'Benchmark de k-means con MPI', en: 'MPI k-means benchmark' }, kind: 'diagram' },
    ],
  },
  {
    slug: 'erp-servicios',
    title: { es: 'ERP para negocio de servicios', en: 'ERP for a service business' },
    tagline: { es: 'ERP a la medida en producción para un cliente real', en: 'Custom ERP running in production for a real client' },
    summary: {
      es: 'Citas, clientes, inventario, proveedores, finanzas, caja y usuarios con control de acceso por roles, más textos de marketing generados con IA.',
      en: 'Appointments, customers, inventory, suppliers, finance, cash register and role-based users, plus AI-generated marketing copy.',
    },
    year: '2026',
    role: { es: 'Desarrollo individual', en: 'Solo developer' },
    status: { es: 'En producción', en: 'In production' },
    categories: ['web'],
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Nginx', 'Jest'],
    award: { label: { es: 'En producción', en: 'In production' }, tone: 'lime' },
    featured: true,
    confidential: true,
    demo: {
      kind: 'terminal', title: 'erp — api',
      lines: [
        { t: 'cmd', s: '$ docker compose up -d' },
        { t: 'ok', s: '✓ postgres  ✓ backend  ✓ frontend' },
        { t: 'cmd', s: '$ curl -s /api/health' },
        { t: 'out', s: '{ "status": "ok" }' },
        { t: 'cmd', s: '$ npm test' },
        { t: 'ok', s: '✓ citas  ✓ caja  ✓ auth  ✓ rbac · 34 passed' },
        { t: 'dim', s: { es: '# datos del cliente omitidos a propósito', en: '# client data omitted on purpose' } },
      ],
    },
    highlights: [
      { es: 'Backend modular con más de 50 endpoints REST y 11 modelos de datos.', en: 'Modular backend with 50+ REST endpoints and 11 data models.' },
      { es: 'Autenticación JWT y permisos por rol para cada módulo.', en: 'JWT auth and per-module role permissions.' },
      { es: 'Despliegue en contenedores con Docker Compose, Nginx y túnel de Cloudflare.', en: 'Containerized deployment with Docker Compose, Nginx and a Cloudflare tunnel.' },
    ],
    body: [
      {
        es: 'Primer cliente de Serenqo, mi emprendimiento de software a la medida. Reemplazó hojas de cálculo y cuadernos por un sistema único que el negocio usa todos los días.',
        en: 'First client of Serenqo, my custom-software venture. It replaced spreadsheets and notebooks with a single system the business uses every day.',
      },
    ],
  },
  {
    slug: 'learnia',
    title: 'LearnIA',
    tagline: { es: 'Rutas de aprendizaje con IA sobre una arquitectura serverless en AWS · Santander Ignition Lab', en: 'AI learning paths on a serverless AWS architecture · Santander Ignition Lab' },
    summary: {
      es: 'Reúne más de 10.000 cursos de varias plataformas, los busca por significado y arma una ruta de aprendizaje a tu medida, con un tutor conversacional que te acompaña. Nació en la UPB y lo llevamos a escalar en el Santander Ignition Lab.',
      en: 'Gathers 10,000+ courses from several platforms, searches them by meaning and builds a learning path tailored to you, with a conversational tutor along the way. Born at UPB and taken to scale at the Santander Ignition Lab.',
    },
    year: '2025',
    role: { es: 'Product Owner y desarrollador principal', en: 'Product Owner & lead developer' },
    team: { es: 'Equipo de cuatro · emprendimiento', en: 'Team of four · startup' },
    status: { es: 'Santander Ignition Lab', en: 'Santander Ignition Lab' },
    categories: ['ia', 'web', 'infra'],
    stack: ['AWS Lambda', 'API Gateway', 'Amazon Bedrock', 'RDS PostgreSQL', 'DynamoDB', 'S3', 'CloudFront', 'EventBridge', 'EC2', 'SAM', 'MongoDB Atlas Vector Search', 'React', 'GitHub Actions'],
    award: { label: { es: 'Santander Ignition Lab', en: 'Santander Ignition Lab' }, tone: 'rose' },
    links: { code: 'https://github.com/ProyectoIntegrdor2-LearnAI' },
    featured: true,
    demo: {
      kind: 'video', src: m('learnia/demo.mp4'), poster: m('learnia/demo-poster.webp'), frame: 'browser', url: 'learn-ia.app', ratio: '1600 / 750',
      caption: { es: 'Recorrido de la presentación final: inicio, generador de rutas con IA y tutor conversacional.', en: 'Final demo walkthrough: landing, AI path generator and conversational tutor.' },
    },
    highlights: [
      { es: 'Diseñé desde cero la infraestructura en AWS: 5 Lambdas detrás de API Gateway, VPC multi-AZ e infraestructura como código con SAM.', en: 'Designed the AWS infrastructure from scratch: 5 Lambdas behind API Gateway, multi-AZ VPC and infrastructure as code with SAM.' },
      { es: 'IA generativa con Amazon Bedrock: embeddings Titan v2 para búsqueda semántica y modelos Nova para rutas y tutor.', en: 'Generative AI with Amazon Bedrock: Titan v2 embeddings for semantic search and Nova models for paths and tutoring.' },
      { es: 'Scrapers en EC2 y un pipeline por eventos (S3 → Lambda) que limpia, clasifica y vectoriza más de 10.000 cursos.', en: 'EC2 scrapers and an event-driven pipeline (S3 → Lambda) that cleans, classifies and vectorizes 10,000+ courses.' },
      { es: 'Datos repartidos por uso: PostgreSQL (RDS), DynamoDB para sesiones del chat y MongoDB Atlas para vectores.', en: 'Data split by access pattern: PostgreSQL (RDS), DynamoDB for chat sessions and MongoDB Atlas for vectors.' },
      { es: 'Seis pipelines de GitHub Actions con despliegue por OIDC, sin llaves de larga duración.', en: 'Six GitHub Actions pipelines deploying via OIDC, with no long-lived keys.' },
    ],
    body: [
      {
        es: 'Quien aprende por su cuenta se ahoga en opciones: miles de cursos y ninguna ruta. LearnIA reúne cursos de Coursera, Udemy, edX, Khan Academy y Platzi, entiende qué quieres aprender, tu nivel y tu tiempo, y te propone un camino ordenado que puedes conversar con un tutor de IA.',
        en: 'Self-learners drown in options: thousands of courses and no path. LearnIA gathers courses from Coursera, Udemy, edX, Khan Academy and Platzi, understands what you want to learn, your level and your time, and proposes an ordered path you can discuss with an AI tutor.',
      },
      {
        es: 'Empezó como Proyecto Integrador en la UPB, donde fui Product Owner y autor de la mayor parte del código (259 de 297 commits), y se convirtió en el emprendimiento con el que participamos en el Santander Ignition Lab. Ahí mi foco fue la arquitectura en la nube: que escalara por sí sola, costara poco en reposo y fuera segura por diseño.',
        en: 'It started as a capstone project at UPB, where I was Product Owner and wrote most of the code (259 of 297 commits), and became the startup we took to the Santander Ignition Lab. My focus there was the cloud architecture: scaling on its own, costing little at rest and secure by design.',
      },
    ],
    gallery: [
      { src: m('learnia/arquitectura-aws.webp'), alt: { es: 'Arquitectura en AWS', en: 'AWS architecture' }, kind: 'diagram' },
      { src: m('learnia/ruta-chat.webp'), alt: { es: 'Ruta de aprendizaje con el tutor de IA', en: 'Learning path with the AI tutor' } },
      { src: m('learnia/generador.webp'), alt: { es: 'Generador de rutas con IA', en: 'AI path generator' } },
      { src: m('learnia/dashboard.webp'), alt: { es: 'Panel de aprendizaje', en: 'Learning dashboard' } },
      { src: m('learnia/landing.webp'), alt: { es: 'Página de inicio', en: 'Landing page' } },
      { src: m('learnia/ci-cd.webp'), alt: { es: 'Pipelines de CI/CD', en: 'CI/CD pipelines' }, kind: 'diagram' },
    ],
  },
  {
    slug: 'automatizacion-abastecimiento',
    title: { es: 'Automatización de la cadena de abastecimiento', en: 'Supply-chain automation' },
    tagline: { es: 'Flujos entregados en el ecosistema Microsoft de una empresa del sector energético', en: 'Workflows delivered in the Microsoft ecosystem of an energy-sector company' },
    summary: {
      es: 'Alertas automáticas de vencimiento de contratos y de materiales, y evaluación de proveedores, construidas sobre Power Automate, Power BI y SharePoint. Reemplazan seguimientos manuales que dependían de revisar hojas de cálculo.',
      en: 'Automatic contract-expiry and materials alerts, plus supplier evaluation, built on Power Automate, Power BI and SharePoint. They replace manual follow-ups that depended on checking spreadsheets.',
    },
    year: '2026',
    role: { es: 'Consultor de automatización', en: 'Automation consultant' },
    status: { es: 'Entregado y documentado', en: 'Delivered and documented' },
    categories: ['web', 'ia'],
    stack: ['Power Automate', 'Power BI', 'DAX', 'SharePoint', 'Outlook', 'Excel'],
    award: { label: { es: 'Entorno empresarial', en: 'Enterprise' }, tone: 'sky' },
    featured: true,
    confidential: true,
    demo: {
      kind: 'flow',
      question: { es: 'Cada mañana: ¿qué contratos están hoy a 30, 60 o 90 días de vencer, y quién responde por ellos?', en: 'Every morning: which contracts are exactly 30, 60 or 90 days from expiring today, and who owns them?' },
      steps: [
        { label: { es: 'Disparador diario', en: 'Daily trigger' }, detail: { es: 'Power Automate arranca solo, sin que nadie lo recuerde', en: 'Power Automate starts on its own, no one has to remember' } },
        { label: { es: 'Consulta DAX', en: 'DAX query' }, detail: { es: 'Lee el modelo de Power BI que alimentan los Excel de SharePoint', en: 'Reads the Power BI model fed by SharePoint Excel files' } },
        { label: { es: 'Clasificación', en: 'Classification' }, detail: { es: 'Un Switch elige el aviso según el umbral: 30, 60 o 90 días', en: 'A Switch picks the alert by threshold: 30, 60 or 90 days' } },
        { label: { es: 'Alerta', en: 'Alert' }, detail: { es: 'Correo a cada responsable; si falta, a un respaldo', en: 'Email to each owner; a backup if missing' } },
      ],
      answer: { es: 'Alertas enviadas · 30 / 60 / 90 días · sin revisión manual', en: 'Alerts sent · 30 / 60 / 90 days · no manual review' },
      caption: { es: 'Esquema del flujo de vencimientos; los datos reales de la empresa se omiten.', en: 'Outline of the expiry workflow; the company’s real data is omitted.' },
    },
    highlights: [
      { es: 'Flujo diario de alertas de vencimiento de contratos entregado, con aviso a un respaldo cuando falta el responsable.', en: 'Daily contract-expiry alert workflow delivered, with a backup recipient when the owner is missing.' },
      { es: 'Canal de alertas de materiales y evaluación automática de proveedores.', en: 'Materials alert channel and automatic supplier evaluation.' },
      { es: 'Documentación técnica completa: arquitectura, consulta DAX, mantenimiento y traspaso de propiedad del flujo, más una plantilla estándar para documentar flujos.', en: 'Full technical documentation: architecture, DAX query, maintenance and flow ownership handover, plus a standard template for documenting flows.' },
      { es: 'Diseño de un asistente de IA sobre Power BI (vía MCP) que responde en lenguaje natural: la IA solo escribe la consulta y Power BI calcula cada cifra, para que todo sea trazable.', en: 'Design of an AI assistant over Power BI (via MCP) that answers in plain language: the AI only writes the query and Power BI computes every figure, so everything is traceable.' },
    ],
    body: [
      {
        es: 'En una empresa del sector energético, la cadena de abastecimiento vive de fechas: contratos que vencen, materiales que se agotan, proveedores que hay que evaluar. Ese seguimiento se hacía a mano, revisando archivos. Lo convertí en flujos que corren solos dentro del entorno Microsoft que la empresa ya usa, sin licencias ni plataformas nuevas.',
        en: 'In an energy-sector company, the supply chain runs on dates: contracts expiring, materials running out, suppliers to evaluate. That follow-up was done by hand, checking files. I turned it into workflows that run on their own inside the Microsoft environment the company already uses, with no new licenses or platforms.',
      },
      {
        es: 'Levanté requerimientos con usuarios y gerencia, construí y documenté cada entrega para que el equipo interno pueda mantenerla, y propuse el siguiente paso: consultar los datos en lenguaje natural sin perder la trazabilidad de cada número.',
        en: 'I gathered requirements with users and management, built and documented each delivery so the internal team can maintain it, and proposed the next step: querying the data in plain language without losing the traceability of each number.',
      },
    ],
  },
  {
    slug: 'onestep-rest',
    title: 'OneStepRest',
    tagline: { es: 'APIs REST completas para Spring con una anotación', en: 'Full REST APIs for Spring with one annotation' },
    summary: {
      es: 'Prototipo de librería que expone CRUD REST para entidades JPA con filtros dinámicos, paginación, validación, relaciones y OpenAPI generado.',
      en: 'Prototype library that exposes REST CRUD for JPA entities with dynamic filters, pagination, validation, relations and generated OpenAPI.',
    },
    year: '2025',
    role: { es: 'Autor', en: 'Author' },
    status: { es: 'Open source', en: 'Open source' },
    categories: ['oss'],
    stack: ['Java 17+', 'Spring Boot 3', 'Spring Data JPA', 'OpenAPI', 'Gradle', 'JUnit 5'],
    links: { code: 'https://github.com/RaulLzn/OneStepRest' },
    demo: {
      kind: 'terminal', title: 'OneStepRest',
      lines: [
        { t: 'dim', s: '@Entity @RestModel(path = "productos")' },
        { t: 'dim', s: 'class Producto { @Id Long id; String nombre; BigDecimal precio; }' },
        { t: 'cmd', s: '$ curl "/api/productos?filter_precio_gt=100&sortBy=nombre&page=0&size=10"' },
        { t: 'out', s: '{ "content": [ { "id": 7, "nombre": "Teclado", "precio": 120 } ], "totalPages": 1 }' },
        { t: 'ok', s: { es: '✓ CRUD · filtros · paginación · OpenAPI en /swagger-ui', en: '✓ CRUD · filters · pagination · OpenAPI at /swagger-ui' } },
      ],
    },
    highlights: [
      { es: 'Endpoints CRUD sin escribir controladores ni servicios.', en: 'CRUD endpoints without writing controllers or services.' },
      { es: 'Filtros dinámicos por query string y documentación OpenAPI automática.', en: 'Dynamic query-string filters and automatic OpenAPI docs.' },
    ],
    body: [{ es: 'Nació de repetir el mismo controlador CRUD en cada proyecto Spring.', en: 'Born from writing the same CRUD controller in every Spring project.' }],
  },
  {
    slug: 'royadestroyer',
    title: 'RoyaDestroyer',
    tagline: { es: 'Diagnóstico de roya del café con IA desde el celular', en: 'Coffee leaf rust diagnosis with AI from your phone' },
    summary: {
      es: 'App móvil para fincas cafeteras (lotes, cámara, calendario, inventario) con un modelo PyTorch de 6 clases, API NestJS y despliegue con CI/CD.',
      en: 'Mobile app for coffee farms (plots, camera, calendar, inventory) with a 6-class PyTorch model, NestJS API and CI/CD deployment.',
    },
    year: '2026',
    role: { es: 'Full-stack e IA', en: 'Full-stack & AI' },
    team: { es: 'Proyecto integrador · equipo', en: 'Capstone · team' },
    status: { es: 'Desplegado', en: 'Deployed' },
    categories: ['movil', 'ia'],
    stack: ['React Native', 'Expo', 'NestJS', 'Prisma', 'FastAPI', 'PyTorch', 'Docker'],
    links: { code: 'https://github.com/RoyaDestroyers' },
    highlights: [
      { es: 'Clasificación de la hoja en 6 clases: 99,2 % de acierto y F1 macro de 0,991 sobre 1.334 imágenes de prueba.', en: 'Leaf classification into 6 classes: 99.2% accuracy and 0.991 macro-F1 on 1,334 test images.' },
      { es: 'Arquitectura de tres piezas: app, API y servicio de IA.', en: 'Three-part architecture: app, API and AI service.' },
    ],
    body: [{ es: 'Proyecto integrador III de la UPB, desplegado en un VPS universitario.', en: 'UPB capstone III project, deployed on a university VPS.' }],
    gallery: [
      { src: m('royadestroyer/pipeline-ia.webp'), alt: { es: 'Pipeline de entrenamiento', en: 'Training pipeline' }, kind: 'diagram' },
      { src: m('royadestroyer/despliegue-sin-ip.webp'), alt: { es: 'Despliegue en producción', en: 'Production deployment' }, kind: 'diagram' },
    ],
  },
  {
    slug: 'abuelos-digitales',
    title: 'Abuelos Digitales Seguros',
    tagline: { es: 'Ayuda a personas mayores a reconocer engaños digitales', en: 'Helps older adults spot digital scams' },
    summary: {
      es: 'Prototipo web (PWA) accesible para revisar mensajes y enlaces sospechosos con reglas explicables, aprender con lecciones cortas y pedir acompañamiento a una red de confianza.',
      en: 'Accessible web prototype (PWA) to check suspicious messages and links with explainable rules, learn through short lessons and ask a trusted network for help.',
    },
    year: '2026',
    role: { es: 'Diseño, desarrollo y vocería del equipo', en: 'Design, development and team speaker' },
    team: { es: 'Emprendimiento · equipo', en: 'Entrepreneurship course · team' },
    status: { es: 'Prototipo funcional', en: 'Working prototype' },
    categories: ['seguridad', 'web'],
    stack: ['JavaScript', 'HTML', 'CSS', 'PWA', 'Accesibilidad'],
    highlights: [
      { es: 'Interfaz pensada para baja visión: tamaños grandes, contraste y lectura en voz alta.', en: 'Low-vision-first UI: large sizes, contrast and read-aloud.' },
      { es: 'Flujo guiado “¿qué hago?” cuando ya ocurrió el engaño.', en: 'Guided “what now?” flow when a scam already happened.' },
    ],
    body: [{ es: 'Une mi línea de investigación en ciberseguridad con un problema muy cercano: el fraude telefónico y por chat a adultos mayores.', en: 'Connects my cybersecurity research with a very close problem: phone and chat fraud against older adults.' }],
    gallery: [
      { src: m('abuelos-digitales/02_inicio.webp'), alt: { es: 'Inicio', en: 'Home' } },
      { src: m('abuelos-digitales/03_verificar_mensaje.webp'), alt: { es: 'Verificar un mensaje', en: 'Check a message' } },
      { src: m('abuelos-digitales/06_que_hacer.webp'), alt: { es: '¿Qué ocurrió?', en: 'What happened?' } },
      { src: m('abuelos-digitales/12_movil.webp'), alt: { es: 'Versión móvil', en: 'Mobile version' }, kind: 'phone' },
    ],
  },
  {
    slug: 'epistemic-calibration',
    title: 'Epistemic Calibration Protocol',
    tagline: { es: 'Protocolo anti-adulación y arnés de evaluación para asistentes de IA', en: 'Anti-sycophancy protocol and eval harness for AI assistants' },
    summary: {
      es: 'Reglas para que un asistente calibre su incertidumbre, no ceda ante presión social y trate el riesgo asimétrico, con pruebas adversariales y una evaluación que todavía no muestra mejora.',
      en: 'Rules for an assistant to calibrate uncertainty, resist social pressure and handle asymmetric risk, with adversarial tests and an evaluation that does not yet show improvement.',
    },
    year: '2026',
    role: { es: 'Autor', en: 'Author' },
    status: { es: 'Investigación abierta · resultados mixtos', en: 'Open research · mixed results' },
    categories: ['ia', 'investigacion', 'oss'],
    stack: ['Prompt design', 'LLM eval'],
    links: { code: 'https://github.com/RaulLzn/epistemic-calibration-protocol' },
    highlights: [{ es: 'Versión 1.5, instalada como skill en mis agentes. Evaluada contra MiniMax-M2.7: sin mejora consistente.', en: 'Version 1.5, installed as a skill in my agents. Evaluated against MiniMax-M2.7: no consistent improvement.' }],
    body: [],
  },
  {
    slug: 'sentinelgit',
    title: 'SentinelGit',
    tagline: { es: 'Cliente Git de terminal con escaneo de seguridad', en: 'Terminal Git client with security scanning' },
    summary: {
      es: 'TUI en Rust con staging interactivo, detección de secretos antes del stage, snapshots de recuperación y Conventional Commits.',
      en: 'Rust TUI with interactive staging, secret detection before staging, recovery snapshots and Conventional Commits.',
    },
    year: '2025–2026',
    role: { es: 'Autor', en: 'Author' },
    status: { es: 'Prototipo', en: 'Prototype' },
    categories: ['oss', 'seguridad', 'herramientas'],
    stack: ['Rust', 'git2', 'ratatui', 'sled'],
    links: { code: 'https://github.com/RaulLzn/SentinelGit' },
    highlights: [],
    body: [],
  },
  {
    slug: 'agent-tooling',
    title: { es: 'Ecosistema de agentes', en: 'Agent tooling' },
    tagline: { es: 'Las herramientas con las que trabajo con agentes de código todos los días', en: 'The tools I use to work with coding agents every day' },
    summary: {
      es: 'AgentHub (extensión de GNOME que reúne las sesiones de Claude Code, Codex, omp, Gemini/Antigravity y Hermes), un servidor MCP para Obsidian, meet-tasks (reuniones → tareas) y un asistente de voz local.',
      en: 'AgentHub (GNOME extension gathering Claude Code, Codex, omp, Gemini/Antigravity and Hermes sessions), an Obsidian MCP server, meet-tasks (meetings → tasks) and a local voice assistant.',
    },
    year: '2026',
    role: { es: 'Autor', en: 'Author' },
    status: { es: 'Uso diario', en: 'Daily use' },
    categories: ['ia', 'herramientas'],
    stack: ['GJS', 'TypeScript', 'MCP', 'Python', 'faster-whisper', 'systemd'],
    highlights: [
      { es: 'AgentHub: aviso animado cuando un agente termina y chat sin terminal.', en: 'AgentHub: animated alert when an agent finishes, and chat without a terminal.' },
      { es: 'Memoria compartida entre agentes sobre un vault de Obsidian vía MCP.', en: 'Shared memory across agents on top of an Obsidian vault via MCP.' },
      { es: 'Transcripción local en GPU para reuniones y voz.', en: 'Local GPU transcription for meetings and voice.' },
    ],
    body: [],
  },
];

export const featured = projects.filter((p) => p.featured);
export const others = projects.filter((p) => !p.featured);
