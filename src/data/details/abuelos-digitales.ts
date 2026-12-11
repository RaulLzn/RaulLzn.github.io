import type { ProjectDetail } from '../details';

const detail: ProjectDetail = {
  problem: {
    es: 'Las personas mayores son blanco de estafas por teléfono y por chat: piden el código de WhatsApp, se hacen pasar por el banco o por un familiar y meten prisa. En Colombia las denuncias por delitos informáticos subieron 23 % en 2024. El reto era ayudar a reconocer las señales y a saber qué hacer, sin quitarle autonomía a la persona ni prometerle una seguridad que nadie puede dar.',
    en: 'Older adults are targeted by phone and chat scams: someone asks for the WhatsApp code, poses as the bank or a relative, and creates urgency. In Colombia, cybercrime reports rose 23 % in 2024. The challenge was to help people recognise the signs and know what to do, without taking away their autonomy or promising a safety nobody can guarantee.',
  },
  metrics: [
    { v: '7,6 M', l: { es: 'personas de 60 años o más en Colombia (MinSalud, 2023)', en: 'people aged 60+ in Colombia (Health Ministry, 2023)' } },
    { v: '+23 %', l: { es: 'denuncias por delitos informáticos en 2024: 77.866 (Policía Nacional)', en: 'cybercrime reports in 2024: 77,866 (National Police)' } },
    { v: '3', l: { es: 'verificadores por reglas: mensaje, enlace y llamada', en: 'rule-based checkers: message, link and call' } },
    { v: '~79 KB', l: { es: 'todo el prototipo, sin frameworks ni backend', en: 'the whole prototype, no frameworks, no backend' } },
  ],
  architecture: {
    intro: {
      es: 'El prototipo es una PWA estática: todo corre en el navegador y la persistencia se simula con localStorage. La versión con backend existe solo como propuesta en el documento de producto, y aquí se presenta así.',
      en: 'The prototype is a static PWA: everything runs in the browser and persistence is simulated with localStorage. The backend version exists only as a proposal in the product document, and is presented here as such.',
    },
    layers: [
      { name: { es: 'Interfaz accesible', en: 'Accessible interface' }, detail: { es: 'Seis secciones: inicio, aprender, verificar, actuar, familia e incidentes. Texto ampliable, tipografía Atkinson Hyperlegible (diseñada para baja visión) y lectura en voz alta de la pantalla actual.', en: 'Six sections: home, learn, check, act, family and incidents. Scalable text, Atkinson Hyperlegible (a typeface designed for low vision) and read-aloud of the current screen.' }, tech: ['HTML', 'CSS', 'Web Speech API'] },
      { name: { es: 'Verificador por reglas', en: 'Rule-based checker' }, detail: { es: 'En mensajes busca siete señales (urgencia, bloqueo, código, contraseña, transferencia, secreto, enlace). En enlaces mira si falta HTTPS, si el dominio usa extensiones típicas de páginas temporales o si nombra un banco sin ser su dominio oficial. Cada señal suma puntos y se explica en palabras; desde 45 el riesgo es alto.', en: 'For messages it looks for seven signals (urgency, account lock, code, password, transfer, secrecy, link). For links it checks for missing HTTPS, domain endings common in throwaway pages, or a bank name on a domain that is not the official one. Each signal adds points and is explained in plain words; 45 and above is high risk.' }, tech: ['JavaScript'] },
      { name: { es: 'Centro «¿qué hago?»', en: '“What now?” centre' }, detail: { es: 'Seis guías paso a paso según lo que pasó (me pidieron un código, transferí dinero, abrí un enlace extraño, perdí una cuenta, suplantaron a un familiar, entregué datos) que terminan en la ruta oficial. Cinco lecciones cortas con una pregunta práctica cada una.', en: 'Six step-by-step guides by what happened (asked for a code, sent money, opened a strange link, lost an account, a relative was impersonated, gave away data), each ending in the official route. Five short lessons with a practical question each.' } },
      { name: { es: 'Red de confianza', en: 'Trusted network' }, detail: { es: 'La persona invita a un familiar y comparte casos concretos con él. La invitación no da acceso automático a nada, y la frase de confianza se acuerda en persona: la app nunca la guarda.', en: 'The person invites a relative and shares specific cases with them. The invitation grants no automatic access, and the trust phrase is agreed in person: the app never stores it.' } },
      { name: { es: 'Persistencia local', en: 'Local persistence' }, detail: { es: 'Lecciones, casos y preferencias de privacidad en localStorage. Un service worker guarda en caché los archivos de la app para que funcione sin conexión.', en: 'Lessons, cases and privacy preferences in localStorage. A service worker caches the app files so it works offline.' }, tech: ['localStorage', 'Service Worker'] },
      { name: { es: 'Backend propuesto (no implementado)', en: 'Proposed backend (not built)' }, detail: { es: 'PWA → API → usuarios, familias, análisis e incidentes → motor de reglas + IA → resultado explicable. Catorce entidades de datos, entre ellas consentimientos y bitácora de auditoría.', en: 'PWA → API → users, families, analyses and incidents → rules engine + AI → explainable result. Fourteen data entities, including consents and an audit log.' } },
    ],
  },
  decisions: [
    { title: { es: 'El análisis orienta, nunca certifica', en: 'The analysis guides, it never certifies' }, why: { es: 'Un «es seguro» equivocado deja a la persona más expuesta que no decir nada. Por eso el resultado es un nivel de riesgo con sus razones, y siempre hay una alternativa humana y una ruta oficial.', en: 'A wrong “it’s safe” leaves the person more exposed than saying nothing. So the result is a risk level with its reasons, and there is always a human alternative and an official route.' } },
    { title: { es: 'Reglas explicables antes que IA', en: 'Explainable rules before AI' }, why: { es: 'Sin casos reales no hay con qué evaluar un modelo, y una regla se puede explicar en una frase. El documento de producto deja la IA y el análisis de voz para cuando existan usuarios, casos de prueba y criterios de evaluación.', en: 'Without real cases there is nothing to evaluate a model against, and a rule can be explained in one sentence. The product document leaves AI and voice analysis for when there are users, test cases and evaluation criteria.' } },
    { title: { es: 'No pedir ni guardar códigos, contraseñas ni datos financieros', en: 'Never ask for or store codes, passwords or financial data' }, why: { es: 'Es justo lo que busca el estafador. La app no puede convertirse en otro lugar del que se filtre.', en: 'That is exactly what the scammer wants. The app must not become one more place for it to leak from.' } },
    { title: { es: 'La persona mayor es la usuaria principal', en: 'The older adult is the main user' }, why: { es: 'No el familiar. Compartir es por caso y con permiso, para proteger sin tutelar.', en: 'Not the relative. Sharing is per case and with consent, to protect without taking over.' } },
    { title: { es: 'Prototipo estático, sin presentarlo como servicio', en: 'A static prototype, not presented as a service' }, why: { es: 'Simula persistencia y coordinación con la familia, y se dice. Sin métricas inventadas ni promesas de seguridad absoluta.', en: 'It simulates persistence and family coordination, and says so. No invented metrics and no promises of absolute safety.' } },
  ],
  development: [
    { k: { es: 'Contexto', en: 'Context' }, v: { es: 'Curso de Emprendimiento, equipo de 5. Fui el vocero del equipo en el pitch', en: 'Entrepreneurship course, team of 5. I was the team’s speaker in the pitch' } },
    { k: { es: 'Mi parte', en: 'My part' }, v: { es: 'Diseño y desarrollo del prototipo web: los 34 commits del repositorio, entre septiembre y noviembre de 2026', en: 'Design and development of the web prototype: all 34 commits in the repository, between September and November 2026' } },
    { k: { es: 'Investigación', en: 'Research' }, v: { es: 'Fuentes oficiales y académicas: balances de la Policía Nacional 2023-2024, DANE, ENTIC 2024, MinSalud, Superfinanciera, el informe IC3 de 2024 sobre personas mayores, las leyes 1273 y 1581, y estudios de intervención educativa', en: 'Official and academic sources: National Police reports 2023-2024, DANE, ENTIC 2024, Health Ministry, the financial regulator, the 2024 IC3 elder fraud report, Colombian laws 1273 and 1581, and studies on educational interventions' } },
    { k: { es: 'Pruebas', en: 'Testing' }, v: { es: 'Interacciones principales verificadas a mano en el navegador; no hay pruebas automatizadas', en: 'Main interactions checked by hand in the browser; there are no automated tests' } },
    { k: { es: 'Entregables', en: 'Deliverables' }, v: { es: 'Documento de producto, ficha del proyecto y pitch de 3 minutos', en: 'Product document, project sheet and a 3-minute pitch' } },
  ],
  lessons: [
    { es: 'Falta lo más importante: probarlo con personas mayores y sus familias. Hasta entonces, el diseño accesible es una hipótesis.', en: 'The most important part is still missing: testing it with older adults and their families. Until then, the accessible design is a hypothesis.' },
    { es: 'Una lista de palabras señal es fácil de esquivar: un estafador que no diga «urgente» ni «código» pasa sin alertas. Sirve para enseñar a reconocer señales, no para filtrar mensajes.', en: 'A list of signal words is easy to dodge: a scammer who never says “urgent” or “code” gets through with no alert. It works for teaching people to spot signs, not for filtering messages.' },
  ],
};

export default detail;
