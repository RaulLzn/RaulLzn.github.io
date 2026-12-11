import type { L } from '../i18n';

const c = (f: string) => `media/comunidad/${f}`;

export type Poster = {
  title: L;
  event: L | string;
  place: L | string;
  date: L;
  role: L;
  result?: L;
  summary: L;
  poster: string;
  photo?: string;
  photoAlt?: L;
};

/** Línea de investigación MPABRG-C → CiberRetos SIINFO, en orden cronológico. */
export const posters: Poster[] = [
  {
    title: { es: 'MPABRG-C: método pedagógico híbrido con retos y gamificación para la ciberseguridad', en: 'MPABRG-C: a hybrid challenge-based and gamified method for cybersecurity education' },
    event: { es: 'VIII EISIM · Encuentro Interno de Semilleros', en: 'VIII EISIM · UPB Internal Research Groups Meeting' },
    place: { es: 'UPB multicampus', en: 'UPB multicampus' },
    date: { es: 'mar. 2026', en: 'Mar 2026' },
    role: { es: 'Coautor', en: 'Co-author' },
    result: { es: '76 puntos · pasa a la fase departamental', en: '76 points · advances to regional round' },
    summary: {
      es: 'Propuesta para cerrar la brecha entre teoría y práctica y la baja motivación en ciberseguridad: Aprendizaje Basado en Retos con puntos, insignias, rankings, CTF y simulaciones de ataque y defensa, y los hackatones como espacio de consolidación.',
      en: 'A proposal to close the theory–practice gap and low motivation in cybersecurity: Challenge-Based Learning with points, badges, rankings, CTFs and attack/defense simulations, with hackathons as the consolidation space.',
    },
    poster: c('poster-eisim.webp'),
  },
  {
    title: { es: 'MPABRG-C · versión departamental', en: 'MPABRG-C · regional edition' },
    event: { es: 'XXI Encuentro Departamental RedCOLSI · VI Internacional', en: '21st RedCOLSI Regional Meeting · 6th International' },
    place: { es: 'Nodo Santander · UIS', en: 'Santander node · UIS' },
    date: { es: 'jun. 2026', en: 'Jun 2026' },
    role: { es: 'Coautor', en: 'Co-author' },
    result: { es: '95 puntos · seleccionado para el encuentro nacional', en: '95 points · selected for the national meeting' },
    summary: {
      es: 'Investigación-acción en tres fases (diseño, implementación con TryHackMe y Hack The Box, validación) frente al déficit global de 4,8 millones de especialistas. Resultados parciales: registro de sesiones y plataforma de seguimiento gamificada.',
      en: 'Three-phase action research (design, implementation with TryHackMe and Hack The Box, validation) against a global shortage of 4.8 million specialists. Partial results: session logging and a gamified tracking platform.',
    },
    poster: c('poster-redcolsi.webp'),
  },
  {
    title: { es: 'MPABRG-C · versión nacional', en: 'MPABRG-C · national edition' },
    event: { es: 'ENISI 2026 · XXIX Nacional y XXIII Internacional de Semilleros (RedCOLSI)', en: 'ENISI 2026 · 29th National & 23rd International Research Groups Meeting (RedCOLSI)' },
    place: 'Montería',
    date: { es: 'oct. 2026', en: 'Oct 2026' },
    role: { es: 'Ponente', en: 'Speaker' },
    result: { es: 'Encuentro nacional', en: 'National meeting' },
    summary: {
      es: 'Estudio de caso mixto sobre 6 bitácoras y 20 retos. En la encuesta (30 de 50 integrantes) la competencia autopercibida pasó de 1,88 a 3,01 sobre 5, y el 93 % recomendaría el semillero y dice que los retos mantuvieron su motivación.',
      en: 'Mixed-methods case study over 6 session logs and 20 challenges. In the survey (30 of 50 members) self-perceived competence rose from 1.88 to 3.01 out of 5, and 93% would recommend the group and say the challenges kept them motivated.',
    },
    poster: c('poster-enisi.webp'),
    photo: c('foto-enisi.webp'),
    photoAlt: { es: 'Con el póster en Montería', en: 'With the poster in Montería' },
  },
  {
    title: { es: 'Diseño iterativo de un entorno formativo gamificado basado en retos: el caso CiberRetos SIINFO', en: 'Iterative design of a gamified, challenge-based learning environment: the CiberRetos SIINFO case' },
    event: 'INNGENIATE-C 2026',
    place: { es: 'Universidad Autónoma de Bucaramanga', en: 'Universidad Autónoma de Bucaramanga' },
    date: { es: 'oct. 2026', en: 'Oct 2026' },
    role: { es: 'Ponente', en: 'Speaker' },
    summary: {
      es: 'Replantea el trabajo como Investigación Basada en Diseño: reconstruye tres ciclos (2023–2026) y propone un cuarto con pretest y postest. Entre el Hackathon Vol. 2 y el Vol. 3 los asistentes pasaron de 97 a 115 y los equipos CTF de 12 a 21.',
      en: 'Reframes the work as Design-Based Research: it reconstructs three cycles (2023–2026) and proposes a fourth with pre- and post-tests. Between Hackathon Vol. 2 and Vol. 3, attendance grew from 97 to 115 and CTF teams from 12 to 21.',
    },
    poster: c('poster-inngeniate.webp'),
    photo: c('foto-inngeniate.webp'),
    photoAlt: { es: 'Exponiendo en la UNAB', en: 'Presenting at UNAB' },
  },
];


export type Edition = { name: L | string; date: L | string; place: L | string; stats: { v: string; l: L }[]; detail: L; photos: { src: string; alt: L }[]; video?: { src: string; poster: string; caption: L } };

export const hackathons: Edition[] = [
  {
    name: 'Hackathon UPB Vol. 3',
    date: { es: '23 oct. 2026', en: 'Oct 23, 2026' },
    place: { es: 'Auditorio Mayor Juan Pablo II', en: 'Juan Pablo II Main Auditorium' },
    stats: [
      { v: '180', l: { es: 'inscritos', en: 'registered' } },
      { v: '115', l: { es: 'asistentes', en: 'attendees' } },
      { v: '21', l: { es: 'equipos en el CTF', en: 'CTF teams' } },
      { v: '8 h', l: { es: 'de jornada', en: 'event' } },
    ],
    detail: {
      es: 'Charlas de la industria (Truora, Fortinet, Baker Tilly), un conversatorio sobre auditoría de TI y un CTF por equipos. Fui el presentador de la jornada, di la charla «¿Por qué ser parte de SIINFO?» y entregué la premiación del CTF.',
      en: 'Industry talks (Truora, Fortinet, Baker Tilly), an IT audit panel and a team CTF. I hosted the day, gave the talk “Why join SIINFO?” and presented the CTF awards.',
    },
    video: {
      src: c('hack3-presentando.mp4'),
      poster: c('hack3-presentando-poster.webp'),
      caption: { es: '«La universidad es el trayecto que nos lleva a la vida laboral: si no están haciendo contactos, la están desaprovechando.»', en: '“University is the path into working life: if you are not making connections, you are wasting it.” (Spanish)' },
    },
    photos: [],
  },
  {
    name: 'Hackathon UPB Vol. 2',
    date: { es: '21 oct. 2025', en: 'Oct 21, 2025' },
    place: { es: 'Auditorio y salas de cómputo UPB', en: 'UPB auditorium and computer labs' },
    stats: [
      { v: '179', l: { es: 'inscritos', en: 'registered' } },
      { v: '97', l: { es: 'asistentes', en: 'attendees' } },
      { v: '12', l: { es: 'equipos en el CTF', en: 'CTF teams' } },
      { v: '12', l: { es: 'organizaciones externas', en: 'external organizations' } },
    ],
    detail: {
      es: 'Charlas, networking y un CTF sobre infraestructura vulnerable diseñada por el propio semillero: «BlackIce», una cadena de ejecución remota, escape de contenedor Docker y escalamiento a root.',
      en: 'Talks, networking and a CTF on vulnerable infrastructure built by the group itself: “BlackIce”, a chain of remote code execution, Docker container escape and privilege escalation to root.',
    },
    photos: [],
  },
];


export const semillero = {
  lead: {
    es: 'Desde 2024 lidero SIINFO, el semillero de ciberseguridad de Ingeniería de Sistemas e Informática de la UPB: sesiones prácticas, retos tipo CTF, talleres y el hackathon anual. Lo que hacemos en el aula es también nuestro objeto de investigación.',
    en: 'Since 2024 I have led SIINFO, the cybersecurity research group of UPB’s Systems Engineering school: hands-on sessions, CTF-style challenges, workshops and the yearly hackathon. What we do in the classroom is also what we research.',
  } as L,
  stats: [
    { v: '50', l: { es: 'integrantes activos', en: 'active members' } },
    { v: '20', l: { es: 'retos documentados', en: 'documented challenges' } },
    { v: '1,88 → 3,01', l: { es: 'competencia autopercibida (1–5)', en: 'self-perceived skill (1–5)' } },
    { v: '93 %', l: { es: 'recomendaría el semillero', en: 'would recommend the group' } },
  ],
  photos: [
    { src: c('reconocimiento.webp'), alt: { es: 'Reconocimiento al semillero SIINFO', en: 'Recognition for the SIINFO group' } },
  ],
};
