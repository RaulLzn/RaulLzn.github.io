import type { L } from '../i18n';

export type Award = {
  slug: string;
  title: L;
  event: L | string;
  date: L | string;
  tone: 'gold' | 'lime' | 'sky' | 'rose';
  kind: L;
  detail?: L;
  link?: string;
  project?: string; // slug del proyecto relacionado
  /** Página de detalle */
  role: L;
  result: L;
  facts: { k: L; v: L | string }[];
  story: L[];
  photo?: { src: string; alt: L };
  sources?: { label: string; url: string }[];
};

const g = (p: string) => `media/logros/${p}`;

export const awards: Award[] = [
  {
    slug: 'voxel51-fiftyone',
    title: { es: 'Primer lugar · reto Voxel51 – FiftyOne', en: 'First place · Voxel51 – FiftyOne challenge' },
    event: 'Data Agents: Visual Agents Hackathon · Campuslands',
    date: { es: 'jun. 2026', en: 'Jun 2026' },
    tone: 'gold',
    kind: { es: 'Premio', en: 'Award' },
    detail: { es: 'Apollo Mobility Copilot: memoria visual para operaciones de tráfico con YOLO11, CLIP y FiftyOne Brain.', en: 'Apollo Mobility Copilot: visual memory for traffic operations with YOLO11, CLIP and FiftyOne Brain.' },
    project: 'apollo-mobility-copilot',
    role: { es: 'Desarrollador principal del equipo Apollo (4 personas)', en: 'Lead developer of team Apollo (4 people)' },
    result: { es: 'Equipo ganador · bono de 100 USD', en: 'Winning team · USD 100 prize' },
    facts: [
      { k: { es: 'Fecha', en: 'Date' }, v: { es: '19 de junio de 2026 · un solo día, de 8:00 a 19:00', en: 'June 19, 2026 · one day, 8:00 to 19:00' } },
      { k: { es: 'Lugar', en: 'Venue' }, v: 'Campuslands, Bucaramanga' },
      { k: { es: 'Organiza', en: 'Host' }, v: { es: 'Voxel51, con Campuslands', en: 'Voxel51, with Campuslands' } },
      { k: { es: 'Formato', en: 'Format' }, v: { es: 'Tres retos a elegir; pitch de 3 minutos y demo usando plugins de FiftyOne', en: 'Three challenges to choose from; 3-minute pitch and a demo built on FiftyOne plugins' } },
      { k: { es: 'Criterios', en: 'Judging' }, v: { es: 'Impacto 45 % · habilidades técnicas 35 % · habilidades blandas 20 %', en: 'Impact 45% · technical skills 35% · soft skills 20%' } },
    ],
    story: [
      { es: 'Elegimos el reto de transporte inteligente y seguridad vial: un copiloto para operadores de tráfico. En un día construimos Apollo Mobility Copilot, una memoria visual que permite buscar situaciones parecidas entre cientos de imágenes aéreas de tráfico y explicar por qué se parecen.', en: 'We picked the smart transport and road safety challenge: a copilot for traffic operators. In one day we built Apollo Mobility Copilot, a visual memory that finds similar situations across hundreds of aerial traffic images and explains why they match.' },
      { es: 'Cargamos 548 imágenes de VisDrone en FiftyOne, usamos YOLO11 para medir la densidad de vehículos, embeddings de CLIP con FiftyOne Brain para la similitud, un agente de recuperación con consenso de vecinos y un plugin propio para clasificar los casos. Ganamos el reto.', en: 'We loaded 548 VisDrone images into FiftyOne, used YOLO11 to measure vehicle density, CLIP embeddings with FiftyOne Brain for similarity, a retrieval agent with neighbour consensus and our own plugin to triage cases. We won the challenge.' },
    ],
    photo: { src: g('voxel51-ganadores.webp'), alt: { es: 'Equipo Apollo con el cartel de equipo ganador', en: 'Team Apollo with the winning-team sign' } },
  },
  {
    slug: 'simgn-datos-gov',
    title: { es: 'Solución publicada por el Gobierno de Colombia', en: 'Solution published by the Colombian Government' },
    event: 'datos.gov.co · MinTIC',
    date: { es: 'nov. 2025', en: 'Nov 2025' },
    tone: 'lime',
    kind: { es: 'Reconocimiento', en: 'Recognition' },
    detail: { es: 'SIMGN entra a la galería oficial de usos de datos abiertos del país.', en: 'SIMGN joins the country’s official open-data use-case gallery.' },
    link: 'https://herramientas.datos.gov.co/usos/simgn',
    project: 'simgn',
    role: { es: 'Autor principal del código', en: 'Main author of the code' },
    result: { es: 'Publicada en la galería oficial de usos de datos abiertos', en: 'Published in the official open-data use-case gallery' },
    facts: [
      { k: { es: 'Fecha', en: 'Date' }, v: { es: '28 de noviembre de 2025', en: 'November 28, 2025' } },
      { k: { es: 'Plataforma', en: 'Platform' }, v: { es: 'datos.gov.co, portal de datos abiertos del Estado colombiano (MinTIC)', en: 'datos.gov.co, the Colombian government’s open-data portal (MinTIC)' } },
      { k: { es: 'Concurso', en: 'Contest' }, v: 'Datos al Ecosistema 2025' },
      { k: { es: 'Categoría', en: 'Category' }, v: { es: 'Aplicación web · sector Minas y Energía', en: 'Web application · Mines and Energy sector' } },
    ],
    story: [
      { es: 'Los datos de gas natural en Colombia están repartidos entre el Ministerio de Minas, la UPME y la ANH, en formatos distintos. SIMGN los une: un ETL automático de producción, demanda y regalías, y un tablero con mapas para comparar oferta y demanda por departamento.', en: 'Natural gas data in Colombia is split between the Ministry of Mines, UPME and ANH, in different formats. SIMGN brings it together: an automatic ETL for production, demand and royalties, and a dashboard with maps to compare supply and demand by department.' },
      { es: 'El Ministerio TIC la incluyó en su galería oficial de usos de datos abiertos, donde se puede consultar públicamente.', en: 'The ICT Ministry added it to its official open-data use-case gallery, where it is publicly listed.' },
    ],
    sources: [{ label: 'herramientas.datos.gov.co/usos/simgn', url: 'https://herramientas.datos.gov.co/usos/simgn' }],
  },
  {
    slug: 'santander-ignition-lab',
    title: { es: 'Santander Ignition Lab', en: 'Santander Ignition Lab' },
    event: { es: 'Programa de emprendimiento · con LearnIA', en: 'Startup programme · with LearnIA' },
    date: '2025',
    tone: 'rose',
    kind: { es: 'Emprendimiento', en: 'Startup' },
    detail: { es: 'Escalamos LearnIA, nuestra plataforma de rutas de aprendizaje con IA, sobre una arquitectura serverless en AWS.', en: 'We scaled LearnIA, our AI learning-path platform, on a serverless AWS architecture.' },
    project: 'learnia',
    role: { es: 'Product Owner y desarrollador principal · equipo de cuatro', en: 'Product Owner & lead developer · team of four' },
    result: { es: 'Participación con LearnIA', en: 'Took part with LearnIA' },
    facts: [
      { k: { es: 'Proyecto', en: 'Project' }, v: { es: 'LearnIA: rutas de aprendizaje personalizadas con IA sobre más de 10.000 cursos', en: 'LearnIA: AI-personalised learning paths over 10,000+ courses' } },
      { k: { es: 'Origen', en: 'Origin' }, v: { es: 'Proyecto Integrador en la UPB (jul.–oct. 2025)', en: 'Capstone project at UPB (Jul–Oct 2025)' } },
      { k: { es: 'Mi foco', en: 'My focus' }, v: { es: 'Infraestructura serverless en AWS: Lambda, API Gateway, Bedrock, RDS, DynamoDB, CI/CD con OIDC', en: 'Serverless AWS infrastructure: Lambda, API Gateway, Bedrock, RDS, DynamoDB, CI/CD with OIDC' } },
    ],
    story: [
      { es: 'Llevamos LearnIA, nacido como Proyecto Integrador, al Santander Ignition Lab para convertirlo en emprendimiento. Mi trabajo fue que la plataforma pudiera crecer: infraestructura como código, funciones que escalan solas, IA generativa con Amazon Bedrock y despliegues automáticos sin llaves de larga duración.', en: 'We took LearnIA, born as a capstone project, to the Santander Ignition Lab to turn it into a startup. My job was making the platform able to grow: infrastructure as code, functions that scale on their own, generative AI with Amazon Bedrock and automated deployments without long-lived keys.' },
    ],
  },
  {
    slug: 'datos-al-ecosistema-2026',
    title: { es: 'Datos al Ecosistema 2026: IA para Colombia', en: 'Datos al Ecosistema 2026: AI for Colombia' },
    event: { es: 'MinTIC · nivel avanzado · 269 equipos', en: 'MinTIC · advanced track · 269 teams' },
    date: '2026',
    tone: 'sky',
    kind: { es: 'Competencia', en: 'Competition' },
    detail: { es: 'Auditor inteligente de contratación pública sobre 8,7 M de registros de SECOP.', en: 'AI auditor of public procurement over 8.7M SECOP records.' },
    project: 'veeduria-ia',
    role: { es: 'Participante, nivel avanzado · infraestructura, búsqueda vectorial y agentes', en: 'Participant, advanced level · infrastructure, vector search and agents' },
    result: { es: 'Participación certificada por MinTIC', en: 'Participation certified by MinTIC' },
    facts: [
      { k: { es: 'Fechas', en: 'Dates' }, v: { es: '21 de abril al 17 de julio de 2026', en: 'April 21 to July 17, 2026' } },
      { k: { es: 'Organiza', en: 'Organisers' }, v: { es: 'Ministerio TIC y Corporación Colombia Digital', en: 'ICT Ministry and Corporación Colombia Digital' } },
      { k: { es: 'Tamaño', en: 'Size' }, v: { es: '269 equipos en nueve retos, a nivel nacional', en: '269 teams across nine challenges, nationwide' } },
      { k: { es: 'Categoría', en: 'Category' }, v: { es: 'Gobernanza y transparencia · nivel avanzado', en: 'Governance and transparency · advanced level' } },
    ],
    story: [
      { es: 'Un concurso nacional para aplicar inteligencia artificial a los datos abiertos del país. Con un equipo de cuatro de la UPB construimos un auditor de contratación pública: permite hacer preguntas en lenguaje natural sobre 8,7 millones de registros de SECOP, con agentes que escriben las consultas y PostgreSQL con pgvector para la búsqueda.', en: 'A national contest to apply artificial intelligence to the country’s open data. With a team of four from UPB we built a public-procurement auditor: you ask questions in plain language over 8.7 million SECOP records, with agents writing the queries and PostgreSQL with pgvector for search.' },
    ],
  },
  {
    slug: 'open-payments-2026',
    title: { es: 'Open Payments Hackathon 2026', en: 'Open Payments Hackathon 2026' },
    event: { es: 'Interledger Foundation · Ruta N, Medellín', en: 'Interledger Foundation · Ruta N, Medellín' },
    date: '2026',
    tone: 'sky',
    kind: { es: 'Competencia', en: 'Competition' },
    detail: { es: 'La Cajita: pagos con QR y remesas para personas con o sin cuenta bancaria.', en: 'La Cajita: QR payments and remittances for people with or without a bank account.' },
    project: 'la-cajita',
    role: { es: 'Desarrollador principal del equipo Apollo · 74 de 122 commits', en: 'Lead developer of team Apollo · 74 of 122 commits' },
    result: { es: 'Hackathon completado · certificado de la Interledger Foundation', en: 'Hackathon completed · Interledger Foundation certificate' },
    facts: [
      { k: { es: 'Fecha', en: 'Date' }, v: { es: '16 y 17 de octubre de 2026 · ~24 horas', en: 'October 16–17, 2026 · ~24 hours' } },
      { k: { es: 'Lugar', en: 'Venue' }, v: { es: 'Complejo Ruta N, Medellín', en: 'Ruta N complex, Medellín' } },
      { k: { es: 'Organiza', en: 'Host' }, v: { es: 'Interledger Foundation, con EAFIT, FIND, This Week in Fintech, Puntored, Ruta N y la Alcaldía de Medellín', en: 'Interledger Foundation, with EAFIT, FIND, This Week in Fintech, Puntored, Ruta N and the City of Medellín' } },
      { k: { es: 'Formato', en: 'Format' }, v: { es: 'Sin código previo; repositorio público, video demo y pitch de 5 minutos en dos rondas', en: 'No prior code; public repository, demo video and a 5-minute pitch over two rounds' } },
    ],
    story: [
      { es: 'El reto: pagos digitales inclusivos sobre la API de Open Payments. En 24 horas construimos La Cajita: cobros con QR y remesas para personas con o sin cuenta bancaria, con reparto automático de las ventas para saldar deudas con proveedores.', en: 'The challenge: inclusive digital payments on the Open Payments API. In 24 hours we built La Cajita: QR collections and remittances for people with or without a bank account, with automatic splitting of sales to pay off supplier debt.' },
    ],
    photo: { src: g('open-payments-equipo.webp'), alt: { es: 'Equipo Apollo en el Open Payments Hackathon', en: 'Team Apollo at the Open Payments Hackathon' } },
  },
  {
    slug: 'icpc-regional-2024',
    title: { es: 'Regional Latinoamericana ICPC', en: 'ICPC Latin America Regional' },
    event: { es: 'Competidor por la UPB · Bogotá', en: 'UPB competitor · Bogotá' },
    date: '2024',
    tone: 'rose',
    kind: { es: 'Programación competitiva', en: 'Competitive programming' },
    role: { es: 'Competidor por la UPB Bucaramanga', en: 'Competitor for UPB Bucaramanga' },
    result: { es: 'Participación en la fase regional del ICPC', en: 'Took part in the ICPC regional round' },
    facts: [
      { k: { es: 'Fecha', en: 'Date' }, v: { es: '9 de noviembre de 2024', en: 'November 9, 2024' } },
      { k: { es: 'Sede', en: 'Venue' }, v: { es: 'Politécnico Grancolombiano, Bogotá', en: 'Politécnico Grancolombiano, Bogotá' } },
      { k: { es: 'Circuito', en: 'Circuit' }, v: { es: 'ICPC, la competencia universitaria de programación más grande del mundo', en: 'ICPC, the world’s largest university programming contest' } },
      { k: { es: 'Formato', en: 'Format' }, v: { es: 'Equipos de 3 con un solo computador, 5 horas de problemas algorítmicos', en: 'Teams of 3 sharing one computer, 5 hours of algorithmic problems' } },
    ],
    story: [
      { es: 'Competí por la UPB Bucaramanga en la fase regional del ICPC, la que clasifica a la final mundial. Unos 40 equipos de más de 18 universidades resolviendo problemas de algoritmos y estructuras de datos durante cinco horas, con un solo computador por equipo.', en: 'I competed for UPB Bucaramanga in the ICPC regional round, the one that qualifies for the world finals. Around 40 teams from 18+ universities solving algorithms and data-structure problems for five hours, with one computer per team.' },
    ],
    sources: [{ label: 'poli.edu.co · Regional Latinoamericana 2024', url: 'https://www.poli.edu.co/noticias/maraton-regional-latinoamericana-de-programacion-2024' }],
  },
  {
    slug: 'maraton-acis-redis',
    title: { es: 'Maratón Nacional ACIS REDIS', en: 'ACIS REDIS National Programming Marathon' },
    event: { es: 'Competidor (2024) · Veedor sede Bucaramanga en la XL edición (2026)', en: 'Competitor (2024) · Bucaramanga site judge at the 40th edition (2026)' },
    date: '2024 · 2026',
    tone: 'rose',
    kind: { es: 'Programación competitiva', en: 'Competitive programming' },
    role: { es: 'Competidor en 2024 · veedor de la sede Bucaramanga en 2026', en: 'Competitor in 2024 · Bucaramanga site judge in 2026' },
    result: { es: 'De competir a dirigir la sede', en: 'From competing to running the site' },
    facts: [
      { k: { es: '2026 · fecha', en: '2026 · date' }, v: { es: 'Sábado 3 de octubre · competencia de 13:00 a 18:00', en: 'Saturday, October 3 · contest from 13:00 to 18:00' } },
      { k: { es: '2026 · tamaño', en: '2026 · size' }, v: { es: '114 equipos de 40 instituciones en 6 sedes; en Bucaramanga, 17 equipos (51 competidores) de 5 universidades', en: '114 teams from 40 institutions across 6 sites; in Bucaramanga, 17 teams (51 contestants) from 5 universities' } },
      { k: { es: 'Rol de veedor', en: 'Site judge role' }, v: { es: 'Representante de ACIS/REDIS y máxima autoridad de la sede: reglas, plataforma BOCA y discurso de apertura', en: 'ACIS/REDIS representative and top authority on site: rules, BOCA platform and opening speech' } },
      { k: { es: 'Clasifica a', en: 'Qualifies for' }, v: { es: 'Regional Latinoamericana ICPC 2026', en: 'ICPC Latin America Regional 2026' } },
      { k: { es: '2024', en: '2024' }, v: { es: 'XXXVIII edición, 19 de octubre: 120 equipos de 46 instituciones', en: '38th edition, October 19: 120 teams from 46 institutions' } },
    ],
    story: [
      { es: 'En 2024 competí en la maratón nacional. Dos años después, ACIS me nombró veedor de la sede Bucaramanga para la XL edición: la persona que representa a la organización en la sede, hace cumplir las reglas y responde por la competencia de 17 equipos de la región.', en: 'In 2024 I competed in the national marathon. Two years later, ACIS appointed me site judge for Bucaramanga at the 40th edition: the person who represents the organisation on site, enforces the rules and is accountable for a contest of 17 regional teams.' },
    ],
  },
];

export type Talk = { title: L; venue: L | string; date: L | string; type: L };

export const research = {
  lead: {
    es: 'Lo que hacemos en el semillero lo convertimos en investigación: cómo enseñar ciberseguridad con retos prácticos y gamificación. El mismo trabajo pasó en 2026 de la fase interna de la UPB al encuentro nacional de semilleros, y se presentó también en INNGENIATE-C.',
    en: 'We turn what we do in the research group into research: how to teach cybersecurity through hands-on challenges and gamification. In 2026 the same work went from UPB’s internal round to the national research-groups meeting, and was also presented at INNGENIATE-C.',
  } as L,
  talks: [
    {
      title: { es: 'Diseño iterativo de un entorno formativo gamificado basado en retos para la enseñanza práctica de la ciberseguridad', en: 'Iterative design of a gamified, challenge-based training environment for hands-on cybersecurity education' },
      venue: 'INNGENIATE-C 2026 · Universidad Autónoma de Bucaramanga',
      date: { es: 'oct. 2026', en: 'Oct 2026' },
      type: { es: 'Póster', en: 'Poster' },
    },
    {
      title: { es: 'MPABRG-C: método pedagógico híbrido basado en ABR y gamificación para competencias prácticas en ciberseguridad', en: 'MPABRG-C: a hybrid challenge-based and gamified teaching method for hands-on cybersecurity skills' },
      venue: { es: 'ENISI 2026 · RedCOLSI (nacional e internacional), Montería', en: 'ENISI 2026 · RedCOLSI (national & international), Montería' },
      date: { es: 'oct. 2026', en: 'Oct 2026' },
      type: { es: 'Ponencia', en: 'Talk' },
    },
    {
      title: { es: 'MPABRG-C (versión departamental)', en: 'MPABRG-C (regional edition)' },
      venue: { es: 'XXI Encuentro Departamental RedCOLSI · Nodo Santander, UIS', en: '21st RedCOLSI Regional Meeting · Santander node, UIS' },
      date: { es: 'jun. 2026', en: 'Jun 2026' },
      type: { es: 'Ponencia', en: 'Talk' },
    },
    {
      title: { es: 'MPABRG-C (versión interna)', en: 'MPABRG-C (internal edition)' },
      venue: { es: 'VIII EISIM · UPB multicampus', en: '8th EISIM · UPB multicampus' },
      date: { es: 'mar. 2026', en: 'Mar 2026' },
      type: { es: 'Ponencia', en: 'Talk' },
    },
  ] as Talk[],
  community: [
    {
      title: { es: 'Organizador del Hackathon UPB de ciberseguridad', en: 'Organizer of the UPB cybersecurity hackathon' },
      detail: { es: 'Jornada académica + competencia CTF · ediciones 2024, 2025 y 2026.', en: 'Academic day + CTF competition · 2024, 2025 and 2026 editions.' },
    },
    {
      title: { es: 'Semillero de Programación UPB', en: 'UPB Competitive Programming group' },
      detail: { es: 'Entrenamiento en algoritmos y estructuras de datos.', en: 'Training in algorithms and data structures.' },
    },
  ],
};

export type Cert = { name: string | L; issuer: string; year: string; area: L; verify?: string };

export const certs: Cert[] = [
  { name: 'AWS Academy Cloud Security Foundations', issuer: 'Amazon Web Services', year: '2026', area: { es: 'Nube · Seguridad', en: 'Cloud · Security' } },
  { name: 'AWS Academy Cloud Foundations', issuer: 'Amazon Web Services', year: '2025', area: { es: 'Nube', en: 'Cloud' } },
  { name: 'Google Cloud Computing Foundations', issuer: 'Google Cloud', year: '2024', area: { es: 'Nube', en: 'Cloud' } },
  { name: 'DragonJAR Security Conference', issuer: 'DragonJAR', year: '2025', area: { es: 'Seguridad', en: 'Security' } },
  { name: 'Java Spring', issuer: 'Platzi', year: '2023', area: { es: 'Backend', en: 'Backend' } },
  { name: { es: 'Diplomado en Desarrollo de Aplicaciones Móviles', en: 'Mobile App Development Diploma' }, issuer: 'OIT', year: '2023', area: { es: 'Móvil', en: 'Mobile' } },
];

export const skills: { group: L; items: string[] }[] = [
  { group: { es: 'Lenguajes', en: 'Languages' }, items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'Rust'] },
  { group: { es: 'Backend y frontend', en: 'Backend & frontend' }, items: ['Spring Boot', 'FastAPI', 'NestJS', 'Prisma', 'React', 'Next.js', 'Astro', 'Tauri'] },
  { group: { es: 'IA y automatización', en: 'AI & automation' }, items: ['Agentes LLM', 'RAG', 'pgvector', 'YOLO', 'CLIP', 'FiftyOne', 'Whisper', 'MCP', 'Power Automate', 'Zapier'] },
  { group: { es: 'Datos e infraestructura', en: 'Data & infrastructure' }, items: ['PostgreSQL', 'Docker', 'Nginx', 'GitHub Actions', 'Linux', 'Cloudflare', 'AWS', 'libvirt/KVM'] },
  { group: { es: 'Calidad', en: 'Quality' }, items: ['JUnit', 'pytest', 'Jest', 'Vitest', 'Playwright'] },
];
