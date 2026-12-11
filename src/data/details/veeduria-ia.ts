import type { ProjectDetail } from '../details';

const m = (p: string) => `media/veeduria-ia/${p}`;

const detail: ProjectDetail = {
  problem: {
    es: 'Un modelo de lenguaje que responde sobre millones de filas tiende a inventar cifras. Además, las bases abiertas traen sus propios errores: montos en centavos, precios base que no son contratos y cifras municipales que parecen nacionales. El reto era que cada número saliera de una consulta verificable y que el sistema dijera qué no sabe.',
    en: 'A language model answering over millions of rows tends to make up figures. On top of that, open datasets carry their own errors: amounts in cents, base prices that are not contracts, and municipal figures that look national. The challenge was to make every number come from a verifiable query, and to have the system say what it does not know.',
  },
  metrics: [
    { v: '157', l: { es: 'bases públicas en el catálogo, 24,5 M filas', en: 'public datasets in the catalogue, 24.5M rows' } },
    { v: '7 min 45 s', l: { es: 'para cargar SECOP: 9,4 GB y 8,73 M filas', en: 'to load SECOP: 9.4 GB and 8.73M rows' } },
    { v: '26/30', l: { es: 'preguntas con la base correcta en primer lugar (antes 18/30)', en: 'questions with the right dataset ranked first (was 18/30)' } },
    { v: '428', l: { es: 'pruebas en Python en 6 servicios, más las de la interfaz', en: 'Python tests across 6 services, plus the frontend’s' } },
  ],
  architecture: {
    intro: {
      es: 'Un orquestador propio pasa la pregunta por cuatro agentes con un estado compartido. El modelo de lenguaje elige bases y escribe SQL; PostgreSQL hace todos los cálculos, y las filas masivas nunca llegan al modelo.',
      en: 'A custom orchestrator passes the question through four agents that share state. The language model picks datasets and writes SQL; PostgreSQL does every calculation, and bulk rows never reach the model.',
    },
    layers: [
      { name: { es: 'Interfaz conversacional', en: 'Conversational interface' }, detail: { es: 'React servido por FastAPI en el mismo origen. Muestra el reporte, la gráfica, la fuente y las advertencias de cada cifra.', en: 'React served by FastAPI from the same origin. Shows the report, the chart, the source and the caveats of each figure.' }, tech: ['React', 'Vite'] },
      { name: { es: 'API y orquestador', en: 'API and orchestrator' }, detail: { es: 'POST /query con trabajos asíncronos. Antes de gastar una consulta, rechaza las preguntas que piden datos personales.', en: 'POST /query with asynchronous jobs. Before spending a query, it rejects questions that ask for personal data.' }, tech: ['FastAPI', 'Python'] },
      { name: { es: 'Recuperador', en: 'Retriever' }, detail: { es: 'Búsqueda semántica sobre el catálogo con embeddings bge-m3 (1024 dimensiones), más coincidencia por nombre y un bono a fuentes verificadas.', en: 'Semantic search over the catalogue with bge-m3 embeddings (1024 dimensions), plus name matching and a boost for verified sources.' }, tech: ['pgvector', 'bge-m3'] },
      { name: { es: 'Analista SQL', en: 'SQL analyst' }, detail: { es: 'Escribe la consulta sobre las vistas tipadas. SQLGlot valida el árbol sintáctico (una sola sentencia de lectura, tabla autorizada) y se ejecuta con un rol de solo lectura.', en: 'Writes the query over the typed views. SQLGlot validates the syntax tree (a single read statement, an authorised table) and it runs under a read-only role.' }, tech: ['SQLGlot'] },
      { name: { es: 'Auditor y sintetizador', en: 'Auditor and synthesiser' }, detail: { es: 'El auditor marca atípicos y emite un descargo obligatorio. El sintetizador arma la respuesta desde la evidencia tipada, sin modelo por defecto.', en: 'The auditor flags outliers and issues a mandatory disclaimer. The synthesizer builds the answer from typed evidence, with no model by default.' }, tech: ['Pydantic'] },
      { name: { es: 'Modelo de lenguaje', en: 'Language model' }, detail: { es: 'Claude Haiku vía el CLI de Claude Code, aislado: sin herramientas ni configuración del usuario, unos 600 tokens de sistema por llamada en lugar de 78.000. MiniMax queda como alternativa.', en: 'Claude Haiku through the Claude Code CLI, isolated: no tools and no user config, about 600 system tokens per call instead of 78,000. MiniMax remains as an alternative.' }, tech: ['Claude Haiku', 'MiniMax'] },
      { name: { es: 'Ingesta y datos', en: 'Ingestion and data' }, detail: { es: 'Descarga por la API Socrata y carga en streaming a tablas raw de texto. Un modelo mapea las columnas al esquema canónico una sola vez por base; de ahí salen las vistas silver y el catálogo con sus embeddings.', en: 'Downloads through the Socrata API and streams into raw text tables. A model maps the columns to the canonical schema once per dataset; that produces the silver views and the catalogue with its embeddings.' }, tech: ['PostgreSQL 16', 'pyarrow', 'Docker'] },
    ],
  },
  diagrams: [
    { src: m('arq-secuencia-consulta.webp'), alt: { es: 'Secuencia de una consulta por los cuatro agentes (muestra MiniMax, el modelo de la versión del concurso)', en: 'Sequence of a query through the four agents (shows MiniMax, the model used in the contest version)' } },
  ],
  decisions: [
    { title: { es: 'El modelo explica; no calcula', en: 'The model explains; it does not calculate' }, why: { es: 'Rankings, sumas y agrupaciones salen de PostgreSQL y se renderizan desde la evidencia. La redacción del modelo quedó apagada por defecto: sumaba unos 10 s y reescribía las categorías.', en: 'Rankings, sums and groupings come from PostgreSQL and are rendered from the evidence. The model’s wording is off by default: it added about 10 s and rewrote the categories.' } },
    { title: { es: 'Validar el SQL sin reescribirlo', en: 'Validate the SQL without rewriting it' }, why: { es: 'Recortar consultas con expresiones regulares las rompía. El árbol sintáctico valida la estructura, y el rol de solo lectura es una segunda capa independiente.', en: 'Trimming queries with regular expressions broke them. The syntax tree validates the structure, and the read-only role is a second, independent layer.' } },
    { title: { es: 'Claude Haiku por CLI, solo para una demo de un usuario', en: 'Claude Haiku through the CLI, only for a single-user demo' }, why: { es: 'Usa una suscripción y no exige clave de API. Como una llamada puede colgarse, a los 9 s se lanza otra en paralelo y gana la primera. Para más usuarios habría que pasar a la API.', en: 'It uses a subscription and needs no API key. Since a call can hang, a second one starts in parallel after 9 s and the first to finish wins. Serving more users would require the API.' } },
    { title: { es: 'El buscador no pondera la calidad del portal', en: 'Search ignores the portal’s quality score' }, why: { es: 'Esa nota mide metadatos, no datos, y bajaba a SECOP del puesto 1 al 11. Sin ella, la base correcta quedó primera en 26 de 30 preguntas, frente a 18.', en: 'That score measures metadata, not data, and pushed SECOP from rank 1 down to 11. Without it, the right dataset ranked first in 26 of 30 questions, up from 18.' } },
    { title: { es: 'Datos personales bloqueados en tres capas', en: 'Personal data blocked in three layers' }, why: { es: 'Una prueba expuso nombres y consultó cédulas. Ahora se bloquean al preguntar, en el analista y con permisos por columna en la base. El límite: el bloqueo va por nombre de columna y no cubre texto libre.', en: 'A test exposed names and queried national ID numbers. They are now blocked at the question, in the analyst and with column permissions in the database. The limit: the block works by column name and does not cover free text.' } },
  ],
  development: [
    { k: { es: 'Equipo', en: 'Team' }, v: { es: 'Cuatro personas. Mi parte: arquitectura, ingesta masiva y orquestador, y después del concurso la validación, la privacidad y el rendimiento; 110 de 167 commits', en: 'Four people. My part: architecture, bulk ingestion and the orchestrator, and after the contest the validation, privacy and performance work; 110 of 167 commits' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: '428 funciones de prueba en Python y pruebas de componentes en la interfaz. Usan dobles: no necesitan PostgreSQL, modelo de embeddings ni LLM', en: '428 Python test functions plus component tests in the frontend. They use doubles: no PostgreSQL, embedding model or LLM needed' } },
    { k: { es: 'CI', en: 'CI' }, v: { es: 'GitHub Actions corre en cada push y PR las suites de los seis servicios Python y de la interfaz', en: 'GitHub Actions runs the suites of the six Python services and the frontend on every push and PR' } },
    { k: { es: 'Validación', en: 'Validation' }, v: { es: 'Rondas con preguntas reales comparadas con la fuente original; en la séptima, 88 de 108 superadas', en: 'Rounds of real questions checked against the original source; in the seventh, 88 of 108 passed' } },
    { k: { es: 'Despliegue', en: 'Deployment' }, v: { es: 'Docker Compose. En el concurso corrió en una VPS con construcción y arranque separados; hoy es una demo local de un usuario', en: 'Docker Compose. During the contest it ran on a VPS with separate build and start phases; today it is a single-user local demo' } },
    { k: { es: 'Repositorio', en: 'Repository' }, v: { es: 'Privado: monorepo con los 7 servicios y la historia de cada uno', en: 'Private: a monorepo with the 7 services and each one’s history' } },
  ],
  lessons: [
    { es: 'El mayor riesgo no fue el modelo sino los datos. El precio base sumaba todos los procesos, aunque solo 540.002 de 9,09 M estaban adjudicados, y una base de campañas venía en centavos. Los controles prueban que leímos bien la fuente, no que la fuente esté bien.', en: 'The biggest risk was not the model but the data. The base price added up every procurement process, although only 540,002 of 9.09M had been awarded, and a campaign dataset came in cents. Our checks prove we read the source correctly, not that the source is correct.' },
    { es: 'Un percentil por grupo sobre millones de filas tumbó una consulta a los 90 s. Desde entonces, las métricas que nadie pidió solo se calculan cuando salen baratas.', en: 'A per-group percentile over millions of rows killed a query at 90 s. Since then, metrics nobody asked for are only computed when they are cheap.' },
  ],
};

export default detail;
