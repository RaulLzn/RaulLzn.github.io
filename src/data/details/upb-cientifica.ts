import type { ProjectDetail } from '../details';

const m = (p: string) => `media/upb-cientifica/${p}`;

const detail: ProjectDetail = {
  problem: {
    es: 'Una microempresa de cómputo científico necesita guardar, sincronizar y compartir archivos, fotos y videos con doble factor, copias cifradas y monitoreo, y además ejecutar trabajos paralelos. Todo dentro del centro de cómputo de la UPB: sin contenedores, sin nube de terceros y solo con software libre.',
    en: 'A small scientific-computing company needs to store, sync and share files, photos and videos with two-factor auth, encrypted backups and monitoring, and also run parallel jobs. All inside UPB’s data centre: no containers, no third-party cloud and only free software.',
  },
  metrics: [
    { v: '553', l: { es: 'commits en 8 semanas, equipo de 6', en: 'commits in 8 weeks, team of 6' } },
    { v: '~84 k', l: { es: 'líneas de código propias', en: 'lines of our own code' } },
    { v: '19/19', l: { es: 'pruebas E2E con Keycloak y File + Sync reales', en: 'E2E tests with real Keycloak and File + Sync' } },
    { v: '11', l: { es: 'nodos: 5 VPS + 6 VM, 17 servicios vigilados', en: 'nodes: 5 VPS + 6 VMs, 17 monitored services' } },
  ],
  architecture: {
    intro: {
      es: 'Nueve subsistemas, cada uno con un contrato versionado. Cada frontera usa el paradigma que mejor le encaja: REST para el navegador, gRPC para mover archivos en streaming, Java RMI entre coordinadores Java y SOAP hacia el directorio.',
      en: 'Nine subsystems, each with a versioned contract. Each boundary uses the paradigm that fits it best: REST for the browser, gRPC to stream files, Java RMI between Java coordinators and SOAP towards the directory.',
    },
    layers: [
      { name: { es: 'Portal web · escritorio · Android', en: 'Web portal · desktop · Android' }, detail: { es: 'El navegador solo conoce el gateway; los clientes nativos hablan gRPC/TLS directo con File + Sync.', en: 'The browser only knows the gateway; native clients speak gRPC/TLS directly to File + Sync.' }, tech: ['React', 'gRPC'] },
      { name: 'Gateway', detail: { es: 'Nginx y un BFF en Node/Express: un único punto de entrada HTTPS con tokens OIDC.', en: 'Nginx plus a Node/Express BFF: a single HTTPS entry point with OIDC tokens.' }, tech: ['Nginx', 'Node', 'Express'] },
      { name: { es: 'Identidad', en: 'Identity' }, detail: { es: 'Keycloak (OIDC/JWT, segundo factor TOTP), perfil de usuario en PHP y Samba AD como directorio, vía SOAP.', en: 'Keycloak (OIDC/JWT, TOTP second factor), a PHP user profile and Samba AD as directory, via SOAP.' }, tech: ['Keycloak', 'Samba AD', 'SOAP'] },
      { name: 'Compute API', detail: { es: 'REST /jobs en Java 21. Admite cada trabajo de forma idempotente en PostgreSQL y lo enruta por clase de ejecución, por Java RMI/TLS, a uno de dos coordinadores aislados.', en: 'REST /jobs in Java 21. Admits each job idempotently in PostgreSQL and routes it by execution class, over Java RMI/TLS, to one of two isolated coordinators.' }, tech: ['Java 21', 'Java RMI', 'PostgreSQL 16'] },
      { name: 'Grid (HTCondor) · HPC (MPI)', detail: { es: 'El Grid corre tareas independientes en 2 VPS; el plano HPC ejecuta MPI en 6 VM del laboratorio, con un marcador que evita lanzar mpirun dos veces tras un reinicio.', en: 'The Grid runs independent tasks on 2 VPS; the HPC plane runs MPI on 6 lab VMs, with a marker that prevents launching mpirun twice after a restart.' }, tech: ['HTCondor', 'Open MPI', 'C'] },
      { name: 'File + Sync', detail: { es: 'Servicio en Go que es la única puerta hacia los archivos: galería, streaming y cómputo le piden contenido y permisos.', en: 'A Go service that is the only door to files: gallery, streaming and compute ask it for content and permissions.' }, tech: ['Go', 'gRPC', 'Protobuf'] },
      { name: { es: 'Almacenamiento y monitoreo', en: 'Storage and monitoring' }, detail: { es: 'SeaweedFS con 2 nodos de datos y un árbitro Raft; agentes en cada nodo envían métricas por mTLS a Prometheus, Alertmanager y Grafana.', en: 'SeaweedFS with 2 data nodes and a Raft arbiter; per-node agents push metrics over mTLS to Prometheus, Alertmanager and Grafana.' }, tech: ['SeaweedFS', 'Raft', 'Prometheus', 'Grafana'] },
    ],
  },
  diagrams: [
    { src: m('arq-d0-vista-general.webp'), alt: { es: 'Vista general: subsistemas y sus contratos', en: 'Overview: subsystems and their contracts' } },
    { src: m('arq-comp-computo.webp'), alt: { es: 'Plano de cómputo: Compute API, coordinadores Grid y MPI', en: 'Compute plane: Compute API, Grid and MPI coordinators' } },
    { src: m('arq-estados-trabajo.webp'), alt: { es: 'Máquina de estados de un trabajo', en: 'Job state machine' } },
    { src: m('arq-seq-outbox-htcondor.webp'), alt: { es: 'Secuencia: del outbox a HTCondor', en: 'Sequence: from the outbox to HTCondor' } },
    { src: m('arq-seq-login-mfa.webp'), alt: { es: 'Secuencia: inicio de sesión con segundo factor', en: 'Sequence: sign-in with second factor' } },
  ],
  decisions: [
    { title: { es: 'Sin bus de eventos: outbox transaccional', en: 'No event bus: transactional outbox' }, why: { es: 'Con VPS de recursos reducidos, operar un broker costaba más de lo que aportaba. El outbox da entrega fiable usando la misma base de datos (ADR-0001).', en: 'With low-resource VPS, running a broker cost more than it gave. The outbox gives reliable delivery using the same database (ADR-0001).' } },
    { title: { es: 'Planos HPC y Grid aislados', en: 'Isolated HPC and Grid planes' }, why: { es: 'Permite escalar y medir cada uno por separado; un trabajo MPI no compite con miles de tareas pequeñas (ADR-0005 y ADR-0007).', en: 'Lets each one scale and be measured on its own; an MPI job never competes with thousands of small tasks (ADR-0005 and ADR-0007).' } },
    { title: { es: 'File + Sync como única puerta a los archivos', en: 'File + Sync as the only door to files' }, why: { es: 'Un solo lugar decide permisos y versiones; ningún otro servicio toca el almacenamiento directamente (ADR-0008).', en: 'A single place decides permissions and versions; no other service touches storage directly (ADR-0008).' } },
    { title: { es: 'Contratos antes que código', en: 'Contracts before code' }, why: { es: 'Ningún endpoint existe sin un contrato OpenAPI, Protobuf o WSDL aprobado por quien lo consume, con versionado semántico.', en: 'No endpoint exists without an OpenAPI, Protobuf or WSDL contract approved by its consumer, with semantic versioning.' } },
    { title: { es: 'Máquinas virtuales de 1 vCPU', en: '1-vCPU virtual machines' }, why: { es: 'Con 2 vCPU aparecían bloqueos del núcleo por Hyper-V en los PC del laboratorio. Medido, no supuesto.', en: 'With 2 vCPUs, kernel lockups appeared due to Hyper-V on the lab PCs. Measured, not assumed.' } },
  ],
  development: [
    { k: { es: 'Mi parte', en: 'My part' }, v: { es: 'Arquitectura y contratos, plano de cómputo HPC (Compute API, coordinador MPI) y el benchmark de k-means', en: 'Architecture and contracts, the HPC compute plane (Compute API, MPI coordinator) and the k-means benchmark' } },
    { k: { es: 'Decisiones', en: 'Decisions' }, v: { es: '9 ADR documentados', en: '9 documented ADRs' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: 'Más de 570 unitarias; integración 62/62 (incluida la caída de un nodo de almacenamiento); sistema: humo 22/22, k-means MPI 6/6', en: '570+ unit tests; integration 62/62 (including a storage node failure); system: smoke 22/22, k-means MPI 6/6' } },
    { k: { es: 'Despliegue', en: 'Deployment' }, v: { es: 'Unidades systemd en Ubuntu 24.04, orquestador Bash por etapas y TLS con una CA propia', en: 'systemd units on Ubuntu 24.04, a staged Bash orchestrator and TLS with our own CA' } },
    { k: { es: 'Prueba de fuego', en: 'Real-world test' }, v: { es: 'Un nodo de almacenamiento se cayó de verdad: el quórum Raft se mantuvo y las lecturas siguieron desde la réplica', en: 'A storage node really went down: Raft quorum held and reads continued from the replica' } },
  ],
  lessons: [
    { es: 'El cuello de botella del cómputo no fue la CPU sino arrancar mpirun y repartir los datos: el estudio de k-means lo midió con 120 corridas.', en: 'The compute bottleneck was not the CPU but starting mpirun and distributing data: the k-means study measured it over 120 runs.' },
  ],
};

export default detail;
