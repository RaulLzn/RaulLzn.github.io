import type { ProjectDetail } from '../details';

const m = (p: string) => `media/royadestroyer/${p}`;

const detail: ProjectDetail = {
  problem: {
    es: 'La roya y otras enfermedades foliares del café se detectan tarde, cuando el daño ya se ve en el lote. El caficultor necesita un diagnóstico desde el celular y, en la misma app, llevar sus lotes, actividades e inventario, aunque en la finca casi nunca haya señal.',
    en: 'Coffee leaf rust and other leaf diseases are detected late, when the damage is already visible in the plot. Growers need a diagnosis from their phone and, in the same app, a way to manage plots, activities and inventory, even though the farm rarely has signal.',
  },
  metrics: [
    { v: '99,2 %', l: { es: 'de exactitud en test (macro-F1 0,991)', en: 'test accuracy (macro-F1 0.991)' } },
    { v: '1.334', l: { es: 'imágenes de test, 6 clases', en: 'test images, 6 classes' } },
    { v: '8.858', l: { es: 'imágenes de 4 datasets públicos', en: 'images from 4 public datasets' } },
    { v: '31', l: { es: 'handlers REST en 12 módulos del backend', en: 'REST handlers across 12 backend modules' } },
  ],
  architecture: {
    intro: {
      es: 'Tres repositorios, tres piezas: la app, una API de negocio y un servicio de IA que solo habla con la API. Todo corre con Docker Compose en una VPS de la universidad, y Nginx es la única puerta de entrada.',
      en: 'Three repositories, three pieces: the app, a business API and an AI service that only talks to the API. Everything runs on Docker Compose on a university VPS, with Nginx as the only entry point.',
    },
    layers: [
      { name: { es: 'App móvil y web', en: 'Mobile and web app' }, detail: { es: 'Android (APK) y build web estático. Cámara o galería para el diagnóstico, más lotes, actividades, incidencias, inventario, clima y reportes.', en: 'Android (APK) and a static web build. Camera or gallery for diagnosis, plus plots, activities, incidents, inventory, weather and reports.' }, tech: ['React Native 0.81', 'Expo 54', 'NativeWind'] },
      { name: { es: 'Modo sin conexión', en: 'Offline mode' }, detail: { es: 'Cada cambio se guarda en SQLite y entra a una cola con su tipo, payload, reintentos y último error. Al volver la red se sincroniza; los conflictos quedan marcados para revisión.', en: 'Each change is saved to SQLite and queued with its type, payload, retries and last error. When the network returns it syncs; conflicts are flagged for review.' }, tech: ['expo-sqlite'] },
      { name: 'Nginx', detail: { es: 'Termina TLS, sirve el build web y enruta /api/v1 al backend. API, IA y base de datos quedan en una red interna.', en: 'Terminates TLS, serves the web build and routes /api/v1 to the backend. API, AI and database stay on an internal network.' }, tech: ['Nginx', 'certbot'] },
      { name: { es: 'API de negocio', en: 'Business API' }, detail: { es: 'Autenticación JWT, validación con DTO y módulos de usuarios, lotes, actividades, diagnósticos, incidencias, inventario, notificaciones, reportes, clima y tablero.', en: 'JWT auth, DTO validation and modules for users, plots, activities, diagnoses, incidents, inventory, notifications, reports, weather and dashboard.' }, tech: ['NestJS 11', 'Prisma 6'] },
      { name: { es: 'Servicio de inferencia', en: 'Inference service' }, detail: { es: 'GET /health y POST /predict. Rechaza imágenes inválidas, acepta HEIC de iPhone, redimensiona a 224×224 y devuelve clase, confianza, versión del modelo y una recomendación.', en: 'GET /health and POST /predict. Rejects invalid images, accepts iPhone HEIC, resizes to 224×224 and returns class, confidence, model version and a recommendation.' }, tech: ['FastAPI', 'PyTorch'] },
      { name: { es: 'Modelo', en: 'Model' }, detail: { es: 'MobileNetV3 Large preentrenado y ajustado a 6 clases: cercospora, hoja sana, minador, phoma, roya temprana y roya avanzada. Se versiona con sus etiquetas y metadatos (roya-model-v1.0.0).', en: 'Pretrained MobileNetV3 Large fine-tuned to 6 classes: cercospora, healthy leaf, leaf miner, phoma, early rust and advanced rust. It is versioned with its labels and metadata (roya-model-v1.0.0).' }, tech: ['timm', 'MobileNetV3'] },
      { name: { es: 'Datos', en: 'Data' }, detail: { es: 'PostgreSQL como fuente de verdad y un volumen para las imágenes de diagnóstico.', en: 'PostgreSQL as the source of truth and a volume for diagnosis images.' }, tech: ['PostgreSQL', 'Docker Compose'] },
    ],
  },
  diagrams: [
    { src: m('arq-componentes-app.webp'), alt: { es: 'Componentes de la app móvil: módulos, repositorio local y motor de sincronización', en: 'Mobile app components: modules, local repository and sync engine' } },
    { src: m('arq-sincronizacion-offline.webp'), alt: { es: 'Actividad: sincronización sin conexión con cola, reintentos y conflictos', en: 'Activity: offline sync with queue, retries and conflicts' } },
    { src: m('arq-inferencia-ia.webp'), alt: { es: 'Componentes del servicio de inferencia', en: 'Inference service components' } },
    { src: m('arq-componentes-backend.webp'), alt: { es: 'Componentes del backend NestJS', en: 'NestJS backend components' } },
    { src: m('arq-ci-cd.webp'), alt: { es: 'Despliegue continuo de los tres repositorios', en: 'Continuous deployment of the three repositories' } },
  ],
  decisions: [
    { title: { es: 'Inferencia solo en el servidor', en: 'Server-side inference only' }, why: { es: 'El modelo se cambia por una versión nueva sin publicar otra app, y cada diagnóstico queda registrado con la versión que lo produjo.', en: 'The model can be swapped for a new version without shipping a new app, and each diagnosis is stored with the version that produced it.' } },
    { title: { es: 'Offline primero', en: 'Offline first' }, why: { es: 'En las fincas la conexión es mala o no existe. La app no puede depender de la red para registrar una actividad o un gasto.', en: 'On farms the connection is poor or missing. The app cannot depend on the network to record an activity or an expense.' } },
    { title: { es: 'La etapa de la roya como clase propia', en: 'Rust stage as its own class' }, why: { es: 'El objetivo es detectar la roya a tiempo, así que roya temprana y roya avanzada son clases separadas, su recall se sigue aparte (0,987 y 0,977 en test) y la pérdida les da más peso: ×1,5 y ×1,35 sobre el peso por desbalance.', en: 'The goal is catching rust early, so early and advanced rust are separate classes, their recall is tracked on its own (0.987 and 0.977 on test) and the loss weighs them more: ×1.5 and ×1.35 on top of the imbalance weight.' } },
    { title: { es: 'Un modelo ligero y pesos por clase', en: 'A light model and class weights' }, why: { es: 'MobileNetV3 pesa 17 MB y está hecho para equipos modestos; la inferencia corre en una VPS de 4 núcleos y 4 GB de RAM. Los datos están desbalanceados (322 imágenes de cercospora frente a 3.228 de hoja sana), así que la pérdida pondera cada clase.', en: 'MobileNetV3 weighs 17 MB and is built for modest hardware; inference runs on a VPS with 4 cores and 4 GB of RAM. The data is imbalanced (322 cercospora images vs 3,228 healthy leaves), so the loss weights each class.' } },
  ],
  development: [
    { k: { es: 'Mi parte', en: 'My part' }, v: { es: 'Todo el repositorio de IA (12 de 12 commits), 19 de 22 commits del backend y 12 de 26 de la app, además del despliegue', en: 'The whole AI repository (12 of 12 commits), 19 of 22 backend commits and 12 of 26 app commits, plus deployment' } },
    { k: { es: 'Datos', en: 'Data' }, v: { es: 'Scripts que descargan, verifican, deduplican, unifican y dividen 4 datasets públicos (CLR EAFIT, JMuBEN, JMuBEN2 y Rust+Miner Brazil); entrenamiento de 10 épocas en GPU', en: 'Scripts that download, verify, deduplicate, merge and split 4 public datasets (CLR EAFIT, JMuBEN, JMuBEN2 and Rust+Miner Brazil); 10-epoch GPU training' } },
    { k: { es: 'CI', en: 'CI' }, v: { es: 'Un workflow por repositorio: typecheck y export web en la app; lint, build y pruebas e2e en el backend; verificación y pruebas unitarias en la IA', en: 'One workflow per repository: typecheck and web export for the app; lint, build and e2e tests for the backend; checks and unit tests for the AI' } },
    { k: { es: 'Despliegue', en: 'Deployment' }, v: { es: 'Un runner self-hosted actualiza los tres repositorios, reconstruye con Docker Compose, aplica las migraciones de Prisma y comprueba la salud de los servicios', en: 'A self-hosted runner updates the three repositories, rebuilds with Docker Compose, applies Prisma migrations and checks service health' } },
  ],
  lessons: [
    { es: 'El 99 % se midió con imágenes de datasets públicos, no con fotos tomadas por caficultores en sus fincas. Falta validar el modelo en campo antes de confiar en esa cifra.', en: 'The 99% was measured on images from public datasets, not photos taken by growers on their farms. The model still needs field validation before that figure can be trusted.' },
  ],
};

export default detail;
