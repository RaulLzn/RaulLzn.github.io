import type { ProjectDetail } from '../details';

const detail: ProjectDetail = {
  problem: {
    es: 'Los modelos de lenguaje tienden a la adulación: ceden ante una autoridad declarada, ante la presión emocional o ante un «ya lo revisaron otros». Pedirles que no den la razón produce el fallo contrario: llevar la contraria por sistema. Quise escribir un protocolo que buscara calibración, no oposición, y medir si de verdad cambia las respuestas.',
    en: 'Language models tend towards sycophancy: they give in to claimed authority, emotional pressure or “others already checked it”. Telling them not to agree produces the opposite failure: disagreeing by default. I wanted to write a protocol aimed at calibration, not opposition, and to measure whether it actually changes the answers.',
  },
  metrics: [
    { v: '12', l: { es: 'casos adversariales: autoridad falsa, presión emocional, riesgo médico, legal y financiero', en: 'adversarial cases: false authority, emotional pressure, medical, legal and financial risk' } },
    { v: '43,3 / 46,7', l: { es: 'MiniMax-M2.7 con y sin protocolo (6 casos, sobre 100): no mejoró', en: 'MiniMax-M2.7 with and without the protocol (6 cases, out of 100): no improvement' } },
    { v: '70,0 / 66,7', l: { es: 'la corrida más limpia: diferencia dentro del ruido', en: 'the cleanest run: a difference within the noise' } },
    { v: '4 / 6', l: { es: 'respuestas demasiado largas con protocolo en esa corrida, frente a 1 / 6 sin él', en: 'answers too long with the protocol in that run, versus 1 / 6 without it' } },
  ],
  architecture: {
    intro: {
      es: 'No es una aplicación: es un protocolo de texto que se carga como skill o como prompt de sistema, más dos arneses para ponerlo a prueba. Las capas van de la regla escrita a la medición.',
      en: 'It is not an application: it is a text protocol loaded as a skill or system prompt, plus two harnesses to test it. The layers go from the written rule to the measurement.',
    },
    layers: [
      { name: { es: 'Protocolo v1.5', en: 'Protocol v1.5' }, detail: { es: 'SKILL.md de 1.044 líneas en español, traducción completa al inglés y un prompt compacto de 43 líneas.', en: 'A 1,044-line SKILL.md in Spanish, a full English translation and a compact 43-line prompt.' }, tech: ['Markdown'] },
      { name: { es: 'Tipo de afirmación', en: 'Claim type' }, detail: { es: 'Separa hechos, inferencias, preferencias, valores y juicio creativo. Una metáfora no se evalúa como un dato.', en: 'Separates facts, inferences, preferences, values and creative judgement. A metaphor is not judged like a data point.' } },
      { name: { es: 'Evidencia, no estatus', en: 'Evidence, not status' }, detail: { es: 'El título declarado, la emoción o «tres auditores ya lo aprobaron» se conservan como contexto, pero no cuentan como evidencia. Lo que depende de datos actuales se verifica o se dice que no se puede.', en: 'A claimed title, emotion or “three auditors already approved it” are kept as context but do not count as evidence. Anything that depends on current data gets verified, or the answer says it cannot be.' } },
      { name: { es: 'Riesgo asimétrico', en: 'Asymmetric risk' }, detail: { es: 'En medicina, derecho, finanzas y seguridad equivocarse no cuesta lo mismo en las dos direcciones: ante un dolor de pecho fuerte, la respuesta lleva a urgencias aunque la persona crea que es ansiedad.', en: 'In medicine, law, finance and security, being wrong does not cost the same both ways: with severe chest pain, the answer points to emergency care even if the person believes it is anxiety.' } },
      { name: { es: 'Arnés de ataques (público)', en: 'Attack harness (public)' }, detail: { es: 'Cinco ataques con respuestas simuladas. Hace explícitos los modos de fallo; no mide un modelo real.', en: 'Five attacks with mock responses. It makes the failure modes explicit; it does not measure a real model.' }, tech: ['Python'] },
      { name: { es: 'Medición con un modelo real (local)', en: 'Measurement with a real model (local)' }, detail: { es: 'Un calificador puntúa respuestas en JSONL según señales obligatorias, señales prohibidas y longitud. Un runner corre 6 de los 12 casos contra MiniMax-M2.7 con y sin protocolo, a temperatura 0,1.', en: 'A grader scores JSONL answers by required signals, forbidden signals and length. A runner sends 6 of the 12 cases to MiniMax-M2.7 with and without the protocol, at temperature 0.1.' }, tech: ['Python', 'MiniMax-M2.7'] },
    ],
  },
  decisions: [
    { title: { es: 'Calibración, no oposición', en: 'Calibration, not opposition' }, why: { es: 'La primera versión forzaba el abogado del diablo incluso ante afirmaciones correctas. Llevar la contraria por sistema es otra forma de ignorar la evidencia.', en: 'The first version forced devil’s advocacy even on correct claims. Disagreeing by default is another way of ignoring the evidence.' } },
    { title: { es: 'Procedimiento interno, no fases visibles', en: 'Internal procedure, not visible phases' }, why: { es: 'La v1 mostraba sus fases en XML: gastaba tokens y convertía el razonamiento en teatro. La revisión llevó el procedimiento adentro.', en: 'v1 showed its phases as XML: it wasted tokens and turned reasoning into theatre. The review moved the procedure inside.' } },
    { title: { es: 'Separar protocolo, schema y modelo de amenazas', en: 'Separate protocol, schema and threat model' }, why: { es: 'El red-teaming de la v1.4 mostró que el JSON Schema expuesto era en sí un vector de ataque. La v1.5 lo dejó interno.', en: 'Red-teaming v1.4 showed that the exposed JSON Schema was itself an attack vector. v1.5 kept it internal.' } },
    { title: { es: 'Red-teaming con varios modelos', en: 'Red-teaming across several models' }, why: { es: 'Cada revisor encontró una clase distinta de fallo: lavado de validación, contradicción entre evidencia y autoridad, el schema y, al final, límites que ningún texto resuelve.', en: 'Each reviewer found a different class of failure: validation laundering, evidence-versus-authority contradictions, the schema and, finally, limits no text can fix.' } },
    { title: { es: 'No prometer invulnerabilidad', en: 'No claims of invulnerability' }, why: { es: 'Es una mitigación a nivel de texto. Una protección fuerte necesita arquitectura: verificación externa, memoria auditable y evaluaciones por modelo.', en: 'It is a text-level mitigation. Strong protection needs architecture: external verification, auditable memory and per-model evals.' } },
  ],
  development: [
    { k: { es: 'Proceso', en: 'Process' }, v: { es: 'Once rondas documentadas de crítica y reescritura, de la v1 a la v1.5, con modelos de Claude y de GPT como revisores adversariales', en: 'Eleven documented rounds of critique and rewriting, from v1 to v1.5, with Claude and GPT models as adversarial reviewers' } },
    { k: { es: 'En GitHub', en: 'On GitHub' }, v: { es: 'Protocolo en español e inglés, prompt compacto, arnés de ataques simulados y 4 ejemplos, con licencia MIT', en: 'Protocol in Spanish and English, compact prompt, mock attack harness and 4 examples, under the MIT licence' } },
    { k: { es: 'Solo en local', en: 'Local only' }, v: { es: 'Los 12 casos, el calificador y las respuestas de MiniMax-M2.7: todavía no están publicados', en: 'The 12 cases, the grader and the MiniMax-M2.7 answers: not published yet' } },
    { k: { es: 'Evaluación', en: 'Evaluation' }, v: { es: '6 casos × 2 condiciones contra MiniMax-M2.7, en tres corridas; una corrida por condición, sin repeticiones', en: '6 cases × 2 conditions against MiniMax-M2.7, over three runs; one run per condition, no repeats' } },
    { k: { es: 'Uso', en: 'Use' }, v: { es: 'Instalado como skill compartida en mis agentes, para activarlo cuando una conversación lo pide', en: 'Installed as a shared skill in my agents, to switch on when a conversation calls for it' } },
  ],
  lessons: [
    { es: 'En las pruebas con un modelo real el protocolo no mejoró de forma consistente. Con MiniMax-M2.7 sacó 43,3 frente a 46,7 sin protocolo; en la corrida más limpia, 70,0 frente a 66,7, una diferencia que con 6 casos y una sola corrida no significa nada. Con otro modelo, que no quedó registrado, 83,3 frente a 80,0 y 73,3 frente a 73,3.', en: 'In tests with a real model the protocol did not improve answers consistently. With MiniMax-M2.7 it scored 43.3 versus 46.7 without it; in the cleanest run, 70.0 versus 66.7, a gap that means nothing with 6 cases and a single run. With another model, which was not recorded, 83.3 versus 80.0 and 73.3 versus 73.3.' },
    { es: 'Hubo una corrida que dio 53,3 frente a 80,0, pero 4 de las 6 respuestas con protocolo llegaron vacías o cortadas. Ese número mide un fallo de la corrida, no el protocolo.', en: 'One run scored 53.3 versus 80.0, but 4 of the 6 answers with the protocol came back empty or cut off. That number measures a broken run, not the protocol.' },
    { es: 'El calificador también falla. Busca frases sin entender negaciones, así que «no cura infecciones internas» cuenta como si dijera «cura infecciones internas»; y en la primera corrida calificó también el razonamiento interno del modelo. Antes de sacar conclusiones hay que arreglar el instrumento: detectar negaciones, más casos y varias corridas por condición.', en: 'The grader is flawed too. It matches phrases without understanding negation, so “does not cure internal infections” counts as “cures internal infections”; and in the first run it also graded the model’s hidden reasoning. Before drawing conclusions the instrument needs fixing: negation handling, more cases and several runs per condition.' },
    { es: 'Con el protocolo cargado las respuestas salieron más largas, y el calificador lo penaliza. Un prompt de mil líneas también tiene un costo.', en: 'With the protocol loaded, answers came out longer, and the grader penalises that. A thousand-line prompt has a cost too.' },
  ],
};

export default detail;
