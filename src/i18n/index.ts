export type Lang = 'es' | 'en';
export type L = { es: string; en: string };
export type Loc = string | L;

/** Devuelve el texto en el idioma pedido; acepta string plano (igual en ambos). */
/** Cifras escritas en formato colombiano ("1,42×", "300.404", "97 %"): en inglés intercambia separadores y pega el %. */
export const num = (v: string, lang: Lang): string =>
  lang === 'es' ? v : v.replace(/\d[\d.,]*\d/g, (m) => m.replace(/[.,]/g, (c) => (c === ',' ? '.' : ','))).replace(/(\d) %/g, '$1%');
export const t = (v: Loc | undefined, lang: Lang): string =>
  v == null ? '' : typeof v === 'string' ? v : v[lang];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Ruta interna respetando el `base` del despliegue. */
export const url = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;

export const homePath = (lang: Lang) => (lang === 'es' ? url('/') : url('/en/'));
export const awardPath = (lang: Lang, slug: string) =>
  lang === 'es' ? url(`/logros/${slug}/`) : url(`/en/awards/${slug}/`);
export const labPath = (lang: Lang, slug: string) =>
  lang === 'es' ? url(`/investigacion/${slug}/`) : url(`/en/research/${slug}/`);
export const projectPath = (lang: Lang, slug: string) =>
  lang === 'es' ? url(`/proyectos/${slug}/`) : url(`/en/projects/${slug}/`);

export const ui = {
  nav: {
    work: { es: 'Proyectos', en: 'Work' },
    awards: { es: 'Logros', en: 'Awards' },
    community: { es: 'Comunidad', en: 'Community' },
    research: { es: 'Investigación', en: 'Research' },
    experience: { es: 'Experiencia', en: 'Experience' },
    certs: { es: 'Certificaciones', en: 'Certifications' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  hero: {
    status: { es: 'Disponible para nuevos retos', en: 'Open to new challenges' },
    cvEs: { es: 'Descargar CV', en: 'Download CV (ES)' },
    cvEn: { es: 'CV en inglés', en: 'Download CV' },
    seeWork: { es: 'Ver proyectos', en: 'See the work' },
  },
  work: {
    eyebrow: { es: 'Trabajo seleccionado', en: 'Selected work' },
    title: { es: 'Cosas que <em>construí</em>', en: 'Things I <em>built</em>' },
    lede: {
      es: 'Del modelo de datos al despliegue: plataformas en producción, agentes de IA, librerías y laboratorios. Cada tarjeta trae su mini demo: video real, recorrido o terminal.',
      en: 'From data model to deployment: production platforms, AI agents, libraries and labs. Every card carries a mini demo: real footage, a walkthrough or a terminal.',
    },
    more: { es: 'Más proyectos', en: 'More projects' },
    all: { es: 'Todos', en: 'All' },
    details: { es: 'Ver caso', en: 'Read case' },
    code: { es: 'Código', en: 'Code' },
    live: { es: 'En vivo', en: 'Live' },
    role: { es: 'Rol', en: 'Role' },
    stack: { es: 'Stack', en: 'Stack' },
    year: { es: 'Año', en: 'Year' },
    status: { es: 'Estado', en: 'Status' },
    back: { es: 'Volver a proyectos', en: 'Back to work' },
    highlights: { es: 'Lo destacado', en: 'Highlights' },
    gallery: { es: 'Galería', en: 'Gallery' },
    next: { es: 'Siguiente proyecto', en: 'Next project' },
    confidential: {
      es: 'Proyecto para cliente: se describe de forma anónima, sin datos ni capturas reales.',
      en: 'Client project: described anonymously, without real data or screenshots.',
    },
  },
  awards: {
    eyebrow: { es: 'Reconocimientos', en: 'Recognition' },
    title: { es: 'Premios y <em>competencias</em>', en: 'Awards & <em>competitions</em>' },
  },
  community: {
    eyebrow: { es: 'Comunidad', en: 'Community' },
    title: { es: 'Semillero y <em>hackathons</em>', en: 'Research group & <em>hackathons</em>' },
  },
  research: {
    eyebrow: { es: 'Investigación', en: 'Research' },
    title: { es: 'Ciencia que nace en el <em>aula</em>', en: 'Research born in the <em>classroom</em>' },
  },
  experience: {
    eyebrow: { es: 'Trayectoria', en: 'Career' },
    title: { es: 'Experiencia y <em>formación</em>', en: 'Experience & <em>education</em>' },
    work: { es: 'Experiencia', en: 'Experience' },
    edu: { es: 'Educación', en: 'Education' },
  },
  certs: {
    eyebrow: { es: 'Credenciales', en: 'Credentials' },
    title: { es: 'Certificaciones y <em>formación</em>', en: 'Certifications & <em>training</em>' },
  },
  content: {
    eyebrow: { es: 'Divulgación', en: 'Content' },
  },
  stack: {
    eyebrow: { es: 'Herramientas', en: 'Toolbox' },
    title: { es: 'Con qué <em>trabajo</em>', en: 'What I <em>work with</em>' },
  },
  contact: {
    eyebrow: { es: 'Contacto', en: 'Contact' },
    title: { es: '¿Construimos <em>algo</em>?', en: 'Shall we build <em>something</em>?' },
    lede: {
      es: 'Backend, full-stack, automatización con IA o seguridad: si tienes un problema real, hablemos.',
      en: 'Backend, full-stack, AI automation or security: if you have a real problem, let’s talk.',
    },
    copy: { es: 'Copiar correo', en: 'Copy email' },
    copied: { es: '¡Copiado!', en: 'Copied!' },
  },
  footer: {
    built: { es: 'Hecho a mano con Astro. Sin trackers.', en: 'Handmade with Astro. No trackers.' },
  },
} as const;
