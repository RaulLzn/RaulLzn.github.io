import type { ProjectDetail } from '../details';

const m = (p: string) => `media/learnia/${p}`;

const detail: ProjectDetail = {
  problem: {
    es: 'Quien aprende por su cuenta encuentra miles de cursos repartidos en varias plataformas, pero ningún orden. Elegir qué tomar y en qué secuencia, según el nivel y el tiempo disponible, es justo la parte que nadie resuelve. Así se pierde tiempo y se abandona.',
    en: 'Self-learners find thousands of courses spread across several platforms, but no order. Choosing what to take and in which sequence, given their level and available time, is exactly the part nobody solves. Time is wasted and people quit.',
  },
  metrics: [
    { v: '259/297', l: { es: 'commits míos en los repositorios del proyecto', en: 'of the project’s commits are mine' } },
    { v: '67', l: { es: 'historias de usuario en 3 sprints de 3 semanas', en: 'user stories over three 3-week sprints' } },
    { v: '1.024', l: { es: 'dimensiones por embedding (Titan Text v2)', en: 'dimensions per embedding (Titan Text v2)' } },
    { v: '6', l: { es: 'pipelines de despliegue, uno por servicio', en: 'deployment pipelines, one per service' } },
  ],
  architecture: {
    intro: {
      es: 'Serverless y guiada por eventos: cada capacidad es una Lambda con su propia API, plantilla SAM y pipeline. Los datos se reparten por patrón de acceso.',
      en: 'Serverless and event-driven: each capability is a Lambda with its own API, SAM template and pipeline. Data is split by access pattern.',
    },
    layers: [
      { name: 'Frontend', detail: { es: 'SPA en S3 servida por CloudFront con certificado de ACM: landing, generador de rutas, mis rutas con el tutor, favoritos y perfil.', en: 'SPA on S3 served by CloudFront with an ACM certificate: landing, path generator, my paths with the tutor, favourites and profile.' }, tech: ['React 19', 'React Router', 'S3', 'CloudFront'] },
      { name: 'API Gateway', detail: { es: 'Una API REST por servicio, con CORS limitado al dominio del frontend.', en: 'One REST API per service, with CORS restricted to the frontend domain.' }, tech: ['API Gateway'] },
      { name: { es: 'Lambdas de producto', en: 'Product Lambdas' }, detail: { es: 'Usuarios (Node.js 20, dentro de la VPC para llegar a RDS), búsqueda semántica, generador de rutas y tutor conversacional (Python).', en: 'Users (Node.js 20, inside the VPC to reach RDS), semantic search, path generator and conversational tutor (Python).' }, tech: ['AWS Lambda', 'Node.js 20', 'Python 3.11/3.12'] },
      { name: { es: 'IA generativa', en: 'Generative AI' }, detail: { es: 'Titan Text Embeddings v2 vectoriza cursos y consultas; Nova Lite arma la ruta y Nova Pro conversa como tutor.', en: 'Titan Text Embeddings v2 vectorises courses and queries; Nova Lite builds the path and Nova Pro chats as the tutor.' }, tech: ['Amazon Bedrock', 'Titan v2', 'Nova Lite', 'Nova Pro'] },
      { name: { es: 'Ingesta', en: 'Ingestion' }, detail: { es: 'Scrapers en Python, programados en EC2, dejan JSON en S3; cada archivo nuevo dispara la Lambda que limpia, clasifica, vectoriza e inserta los cursos.', en: 'Python scrapers scheduled on EC2 drop JSON into S3; each new file triggers the Lambda that cleans, classifies, vectorises and inserts the courses.' }, tech: ['EC2', 'S3', 'EventBridge', 'Lambda'] },
      { name: { es: 'Datos', en: 'Data' }, detail: { es: 'MongoDB Atlas con Vector Search para el catálogo, RDS PostgreSQL para usuarios, rutas y progreso, y DynamoDB para el historial del chat.', en: 'MongoDB Atlas with Vector Search for the catalogue, RDS PostgreSQL for users, paths and progress, and DynamoDB for chat history.' }, tech: ['MongoDB Atlas', 'RDS PostgreSQL', 'DynamoDB'] },
      { name: { es: 'Red, identidad y operación', en: 'Network, identity and operations' }, detail: { es: 'VPC con subredes privadas en dos zonas, roles IAM de mínimo privilegio, despliegue por OIDC y métricas propias en CloudWatch.', en: 'VPC with private subnets in two zones, least-privilege IAM roles, OIDC deployment and custom CloudWatch metrics.' }, tech: ['VPC', 'IAM', 'SAM', 'CloudWatch'] },
    ],
  },
  diagrams: [
    { src: m('arq-secuencia-scraping-embeddings.webp'), alt: { es: 'Secuencia: del scraper a los embeddings en MongoDB Atlas', en: 'Sequence: from the scraper to embeddings in MongoDB Atlas' } },
    { src: m('arq-modelo-relacional.webp'), alt: { es: 'Modelo relacional de usuarios, rutas y progreso', en: 'Relational model for users, paths and progress' } },
    { src: m('arq-ci-cd-lambda.webp'), alt: { es: 'Pipeline de CI/CD de cada Lambda', en: 'CI/CD pipeline for each Lambda' } },
  ],
  decisions: [
    { title: { es: 'Serverless en lugar de servidores', en: 'Serverless instead of servers' }, why: { es: 'El uso de un proyecto que arranca es irregular. Con Lambdas y DynamoDB bajo demanda, el sistema escala solo y casi no cuesta mientras nadie lo usa.', en: 'A young product has irregular traffic. With Lambdas and on-demand DynamoDB, the system scales on its own and costs almost nothing while nobody uses it.' } },
    { title: { es: 'El modelo solo ordena cursos que existen', en: 'The model only orders courses that exist' }, why: { es: 'Primero la búsqueda vectorial trae los candidatos y después Nova arma la ruta con ellos. Si devuelve un curso que no vino de la búsqueda, la ruta se rechaza: no se puede inventar un curso.', en: 'Vector search fetches the candidates first, then Nova builds the path from them. If it returns a course that did not come from the search, the path is rejected: it cannot invent a course.' } },
    { title: { es: 'Un tutor con contexto', en: 'A tutor with context' }, why: { es: 'Antes de cada respuesta se lee de PostgreSQL la ruta de la persona, su progreso y el curso actual y el siguiente. Así el tutor habla de su ruta y no da consejos genéricos.', en: 'Before each answer, the person’s path, progress, current and next course are read from PostgreSQL. So the tutor talks about their path, not generic advice.' } },
    { title: { es: 'Ingesta desacoplada por eventos', en: 'Event-driven ingestion' }, why: { es: 'Los scrapers solo dejan archivos en S3. Procesar y vectorizar ocurre aparte, así que agregar una plataforma nueva no toca el resto del sistema.', en: 'Scrapers only drop files into S3. Processing and vectorising happen separately, so adding a new platform does not touch the rest of the system.' } },
    { title: { es: 'Historial del chat que expira solo', en: 'Chat history that expires on its own' }, why: { es: 'Las conversaciones van a DynamoDB con un TTL de 30 días: no crecen sin límite y no hay que programar limpiezas.', en: 'Conversations go to DynamoDB with a 30-day TTL: they do not grow without bound and no clean-up jobs are needed.' } },
  ],
  development: [
    { k: { es: 'Equipo', en: 'Team' }, v: { es: 'Equipo de cuatro; Scrum con roles definidos', en: 'Team of four; Scrum with defined roles' } },
    { k: { es: 'Mi parte', en: 'My part' }, v: { es: 'Product Owner y desarrollador principal: toda la infraestructura en AWS, las cuatro Lambdas en Python y la mayor parte de la Lambda de usuarios y del frontend', en: 'Product Owner and lead developer: all the AWS infrastructure, the four Python Lambdas and most of the users Lambda and the frontend' } },
    { k: { es: 'Despliegue', en: 'Deployment' }, v: { es: 'GitHub Actions asume un rol de IAM por OIDC y despliega cada Lambda con SAM; el frontend se sube a S3 y se invalida la caché de CloudFront', en: 'GitHub Actions assumes an IAM role via OIDC and deploys each Lambda with SAM; the frontend is uploaded to S3 and the CloudFront cache is invalidated' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: 'Casos de prueba de infraestructura documentados (CDN, TLS, CORS, conexión a RDS, arranque en frío); pocas pruebas automáticas en el código', en: 'Documented infrastructure test cases (CDN, TLS, CORS, RDS connection, cold start); few automated tests in the code' } },
  ],
  lessons: [
    { es: 'La infraestructura quedó sólida antes que las pruebas: un pipeline seguía desplegando aunque fallaran los tests. Hoy pondría las pruebas automáticas como condición para desplegar desde el primer sprint.', en: 'The infrastructure became solid before the tests did: one pipeline kept deploying even when tests failed. Today I would make automated tests a deploy gate from the first sprint.' },
  ],
};

export default detail;
