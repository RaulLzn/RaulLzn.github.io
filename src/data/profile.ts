import type { L } from '../i18n';

export const profile = {
  name: 'Raúl Lozano',
  fullName: 'Raúl Ferney Lozano Navarro',
  role: {
    es: 'Desarrollador de software · Backend, Full-Stack y Automatización con IA',
    en: 'Software developer · Backend, Full-Stack & AI Automation',
  } as L,
  location: 'Santander · Colombia',
  email: 'raferney2005@gmail.com',
  github: 'https://github.com/RaulLzn',
  linkedin: 'https://www.linkedin.com/in/raul-lozano027/',
  // CV descargable: desactivado hasta decidir si se publica (el PDF trae teléfono y nombres de clientes).
  cv: null as null | { es: string; en: string },
  roles: {
    es: ['sistemas de punta a punta', 'agentes de IA', 'plataformas en producción', 'automatización', 'laboratorios de ciberseguridad'],
    en: ['end-to-end systems', 'AI agents', 'production platforms', 'automation', 'cybersecurity labs'],
  },
  intro: {
    es: 'Construyo software de punta a punta —del modelo de datos y las APIs a la interfaz, las pruebas y el despliegue— para empresas de Colombia y clientes internacionales. Lidero un semillero de investigación en ciberseguridad y estudio Ingeniería de Sistemas en la UPB.',
    en: 'I build software end to end —from data model and APIs to UI, testing and deployment— for companies in Colombia and international clients. I lead a cybersecurity research group and study Systems Engineering at UPB.',
  } as L,
};

export type Stat = { value: number; suffix?: string; label: L };

export const stats: Stat[] = [
  { value: 1, suffix: '°', label: { es: 'lugar · reto Voxel51 (hackathon IA)', en: 'place · Voxel51 challenge (AI hackathon)' } },
  { value: 4, label: { es: 'ponencias y pósters de investigación', en: 'research talks & posters' } },
  { value: 8.7, suffix: 'M', label: { es: 'registros públicos auditados con IA', en: 'public records audited with AI' } },
  { value: 2, label: { es: 'países con clientes en producción', en: 'countries with clients in production' } },
];

export type Job = { org: L | string; role: L; place: L | string; period: L | string; points: L[]; confidential?: boolean };

export const experience: Job[] = [
  {
    org: { es: 'Clientes internacionales', en: 'International clients' },
    role: { es: 'Desarrollador de Software, Automatización e IA', en: 'Software, Automation & AI Developer' },
    place: { es: 'Remoto · Freelance recurrente', en: 'Remote · Ongoing freelance' },
    period: { es: '2025 – hoy', en: '2025 – now' },
    confidential: true,
    points: [
      { es: 'Migré la plataforma de trading de un club de inversión de Notion a una app web en producción: ingeniería inversa de 8 bases y 107 fórmulas con 0 discrepancias, y un motor de dimensionamiento por riesgo y P&L para tres carteras. Hoy lleva más de 530 operaciones.', en: 'Migrated an investment club’s trading platform from Notion to a production web app: reverse-engineered 8 databases and 107 formulas with zero discrepancies, plus a risk-sizing and P&L engine for three portfolios. It now holds 530+ trades.' },
      { es: 'Publicación automática de cada operación en la comunidad de miembros y el CRM, con webhooks firmados, Zapier y precios actualizados cada hora. En producción desde agosto de 2026.', en: 'Automatic publishing of every trade to the member community and the CRM, with signed webhooks, Zapier and hourly price refresh. In production since August 2026.' },
      { es: 'API para agentes de IA y una skill de Claude Code: un agente opera la mesa de trading con las mismas validaciones que la interfaz, con simulación previa y confirmación obligatoria.', en: 'An API for AI agents plus a Claude Code skill: an agent runs the trading desk with the same validations as the UI, with dry-run and mandatory confirmation.' },
      { es: 'Distribución de señales a las apps de los suscriptores con webhooks firmados y reintentos (100 suscriptores en 7,6 s), y un agente de IA de solo lectura sobre la cuenta del exchange, con reglas contra alucinaciones.', en: 'Signal distribution to subscriber apps with signed webhooks and retries (100 subscribers in 7.6 s), and a read-only AI agent over the exchange account, with anti-hallucination rules.' },
      { es: '«Second brains» con agentes: memoria por espacios con índices vectoriales (unos 12.000 fragmentos), búsqueda sobre todos a la vez, wikis compiladas con LLM de casi 1.900 páginas y acceso por Telegram. Antes de elegir modelo comparé 5 LLM con una evaluación ciega.', en: 'Agent-powered “second brains”: per-space memory with vector indexes (~12,000 chunks), search across all of them, LLM-compiled wikis of nearly 1,900 pages and Telegram access. I benchmarked 5 LLMs in a blind evaluation before picking one.' },
      { es: 'Pipelines de conocimiento a escala: 184 horas de video transcritas en local con Whisper (1,68 M de palabras) y convertidas en wikis de más de 2.500 páginas con Claude Code en modo headless.', en: 'Knowledge pipelines at scale: 184 hours of video transcribed locally with Whisper (1.68M words) and turned into 2,500+-page wikis with headless Claude Code.' },
      { es: 'Migración de los miembros de pago de una academia de trading a una nueva plataforma de pagos con OAuth y periodo de gracia, sin cortar el servicio; infraestructura remota con Tailscale, servicios programados y recuperación de datos verificada con SHA-256.', en: 'Moved a trading academy’s paying members to a new payments platform with OAuth and a grace period, without service interruption; remote infrastructure over Tailscale, scheduled services and SHA-256-verified data recovery.' },
    ],
  },
  {
    org: { es: 'Empresa del sector energético y otras organizaciones', en: 'Energy-sector company and other organisations' },
    role: { es: 'Consultor de Automatización de Procesos e IA', en: 'Process Automation & AI Consultant' },
    place: { es: 'Santander · Híbrido', en: 'Santander · Hybrid' },
    period: '2026',
    confidential: true,
    points: [
      { es: 'Automatización de la cadena de abastecimiento con Power Automate y consultas DAX sobre Power BI: alertas de contratos a 30, 60 y 90 días de vencer, alertas de materiales y evaluación automática de proveedores.', en: 'Supply-chain automation with Power Automate and DAX queries over Power BI: alerts for contracts 30, 60 and 90 days from expiry, materials alerts and automated supplier evaluation.' },
      { es: 'Diseño de un asistente financiero con IA conectado a Power BI por MCP: el modelo solo escribe DAX y Power BI calcula cada cifra, con trazabilidad, preguntas de control con respuesta conocida y cuadres automáticos.', en: 'Design of an AI financial assistant connected to Power BI through MCP: the model only writes DAX and Power BI computes every figure, with traceability, control questions with known answers and automatic reconciliations.' },
      { es: 'Sistema de conciliación ETL (FastAPI y React) entre los registros internos de una institución y las exportaciones de un sistema nacional de investigación.', en: 'An ETL reconciliation system (FastAPI and React) between an institution’s internal records and exports from a national research system.' },
      { es: 'Levantamiento de requerimientos con usuarios y gerencia, propuestas técnicas, documentación y soporte de cada entrega.', en: 'Requirements gathering with users and management, technical proposals, documentation and support for every delivery.' },
    ],
  },
];

export const education = [
  {
    org: 'Universidad Pontificia Bolivariana',
    title: { es: 'Ingeniería de Sistemas e Informática', en: 'Systems & Computer Engineering' },
    detail: { es: 'Ciclo de integración con la Especialización en Seguridad Informática. Grado previsto: jul. 2027.', en: 'Integrated track with the Information Security specialization. Expected graduation: Jul 2027.' },
    period: { es: '2023 – hoy', en: '2023 – now' },
  },
  {
    org: 'Universidad Industrial de Santander',
    title: { es: 'Inglés conversacional · B2', en: 'Conversational English · B2' },
    detail: { es: 'Instituto de Lenguas.', en: 'Language Institute.' },
    period: '2016 – 2021',
  },
  {
    org: { es: 'Formación técnica', en: 'Technical training' },
    title: { es: 'Técnico en Contabilidad y Comercio', en: 'Accounting & Commerce Technician' },
    detail: { es: 'La base de finanzas que hoy aplico en el software y las automatizaciones que construyo.', en: 'The finance foundation I now apply in the software and automations I build.' },
    period: '2017 – 2022',
  },
];
