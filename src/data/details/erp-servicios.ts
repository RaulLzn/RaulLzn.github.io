import type { ProjectDetail } from '../details';

const detail: ProjectDetail = {
  problem: {
    es: 'Un negocio de servicios con agenda por profesional llevaba citas, clientes, caja, inventario y proveedores en hojas de cálculo y cuadernos. Necesitaba un solo sistema, con permisos por rol, que el equipo use todos los días sin perder datos ni cuadrar la caja a mano.',
    en: 'A service business with per-professional schedules kept appointments, customers, cash, inventory and suppliers in spreadsheets and notebooks. It needed a single system, with role-based permissions, that the staff use every day without losing data or reconciling the till by hand.',
  },
  metrics: [
    { v: '59', l: { es: 'handlers REST en el backend', en: 'REST handlers in the backend' } },
    { v: '11', l: { es: 'modelos de datos en Prisma', en: 'Prisma data models' } },
    { v: '34 + 7', l: { es: 'pruebas de backend (Jest) y frontend (Vitest)', en: 'backend (Jest) and frontend (Vitest) tests' } },
    { v: '4', l: { es: 'escáneres de seguridad que deben pasar antes de cada despliegue', en: 'security scanners that must pass before each deploy' } },
  ],
  architecture: {
    intro: {
      es: 'Un monorepo con una SPA en React y una API modular en NestJS, empacadas en contenedores en un servidor físico. La API y la base de datos solo escuchan en localhost.',
      en: 'A monorepo with a React SPA and a modular NestJS API, packaged in containers on a physical server. The API and the database only listen on localhost.',
    },
    layers: [
      { name: { es: 'Personal y reserva pública', en: 'Staff and public booking' }, detail: { es: '12 páginas: agenda, clientes, caja y finanzas, inventario, proveedores, equipo, reportes y marketing; más un calendario público para reservar con cada profesional.', en: '12 pages: schedule, customers, cash and finance, inventory, suppliers, team, reports and marketing; plus a public calendar to book with each professional.' }, tech: ['React 19', 'Vite', 'React Router 7', 'Recharts'] },
      { name: { es: 'Entrada', en: 'Input' }, detail: { es: 'Un túnel de Cloudflare publica el sitio y la API sin abrir puertos hacia internet; Nginx sirve la SPA con cabeceras de seguridad.', en: 'A Cloudflare tunnel publishes the site and the API without opening ports to the internet; Nginx serves the SPA with security headers.' }, tech: ['cloudflared', 'Nginx'] },
      { name: 'API NestJS', detail: { es: 'Módulos de autenticación, usuarios, citas, servicios, clientes, finanzas, inventario, proveedores y marketing. JWT con Passport, contraseñas con Argon2, RolesGuard con 4 roles y límite de 120 peticiones por minuto.', en: 'Modules for auth, users, appointments, services, customers, finance, inventory, suppliers and marketing. JWT with Passport, Argon2 passwords, a RolesGuard with 4 roles and a 120-requests-per-minute limit.' }, tech: ['NestJS 10', 'Passport JWT', 'Argon2', 'class-validator'] },
      { name: { es: 'Finanzas y auditoría', en: 'Finance and audit' }, detail: { es: 'Cada movimiento de caja se escribe en una transacción junto con su registro en AuditLog.', en: 'Each cash movement is written in a transaction together with its AuditLog entry.' }, tech: ['Prisma'] },
      { name: { es: 'Textos de marketing', en: 'Marketing copy' }, detail: { es: 'El backend llama a Gemini con un prompt de marca y un tope de tokens; la clave nunca llega al navegador.', en: 'The backend calls Gemini with a brand prompt and a token cap; the key never reaches the browser.' }, tech: ['@google/genai'] },
      { name: { es: 'Datos', en: 'Data' }, detail: { es: 'PostgreSQL 15 con 11 modelos y 5 enums, migraciones versionadas con Prisma.', en: 'PostgreSQL 15 with 11 models and 5 enums, versioned Prisma migrations.' }, tech: ['PostgreSQL 15', 'Prisma 5'] },
      { name: { es: 'Infraestructura', en: 'Infrastructure' }, detail: { es: 'Docker Compose con base de datos, backend y frontend en un servidor físico; administración remota por Tailscale.', en: 'Docker Compose with database, backend and frontend on a physical server; remote administration over Tailscale.' }, tech: ['Docker Compose', 'Tailscale'] },
    ],
  },
  decisions: [
    { title: { es: 'Desplegar solo lo que pasó la seguridad', en: 'Deploy only what passed security' }, why: { es: 'El despliegue se dispara con workflow_run cuando termina el escaneo (Semgrep, Trivy, Gitleaks, npm audit, typecheck y pruebas). Fija el SHA validado y aborta si master ya avanzó, para no publicar un commit que nadie revisó.', en: 'Deployment fires via workflow_run when the scan finishes (Semgrep, Trivy, Gitleaks, npm audit, typecheck and tests). It pins the validated SHA and aborts if master moved on, so no unreviewed commit ships.' } },
    { title: { es: 'Respaldo y reversión dentro del pipeline', en: 'Backup and rollback inside the pipeline' }, why: { es: 'Antes de migrar se hace pg_dump; si el backend no responde a /health en 60 s, vuelve al commit anterior y marca como revertida la migración fallida, que de otro modo bloquearía también la versión anterior.', en: 'A pg_dump runs before migrating; if the backend does not answer /health within 60 s, it returns to the previous commit and marks the failed migration as rolled back, which would otherwise block the previous version too.' } },
    { title: { es: 'Una sola caja abierta, garantizada por la base', en: 'One open till, enforced by the database' }, why: { es: 'Seis peticiones simultáneas abrieron seis cajas en el mismo segundo: validar y luego insertar no resiste concurrencia. Un índice único parcial (status = OPEN) sí, y el pipeline revisa los datos antes de aplicarlo.', en: 'Six concurrent requests opened six tills in the same second: check-then-insert does not survive concurrency. A partial unique index (status = OPEN) does, and the pipeline checks the data before applying it.' } },
    { title: { es: 'Publicar por túnel, no por puertos', en: 'Publish through a tunnel, not ports' }, why: { es: 'El servidor sale a internet por un túnel saliente, sin abrir puertos ni depender de una IP pública. La API y PostgreSQL solo escuchan en localhost.', en: 'The server reaches the internet through an outbound tunnel, without opening ports or relying on a public IP. The API and PostgreSQL only listen on localhost.' } },
    { title: { es: 'Llave de Tailscale sin expiración', en: 'Non-expiring Tailscale key' }, why: { es: 'Es un servidor físico remoto: si la llave caduca, queda inalcanzable hasta que alguien vaya hasta él.', en: 'It is a remote physical server: if the key expires, it is unreachable until someone goes there in person.' } },
  ],
  development: [
    { k: { es: 'Equipo', en: 'Team' }, v: { es: 'Desarrollo individual: requisitos, modelo de datos, backend, frontend, despliegue y operación', en: 'Solo: requirements, data model, backend, frontend, deployment and operations' } },
    { k: { es: 'Historial', en: 'History' }, v: { es: '86 commits entre febrero y septiembre de 2026; las dependencias las propone Dependabot y los arreglos sensibles van en PR separados', en: '86 commits between February and September 2026; Dependabot proposes dependency bumps and sensitive fixes ship in separate PRs' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: '34 casos en 14 archivos de Jest (incluido el guard de roles) y 7 en Vitest para el frontend', en: '34 cases in 14 Jest files (including the roles guard) and 7 Vitest cases for the frontend' } },
    { k: { es: 'CI/CD', en: 'CI/CD' }, v: { es: 'Escaneo en cada push y cada lunes; despliegue en un runner self-hosted en el mismo servidor, con aviso a Discord', en: 'Scan on every push and every Monday; deployment on a self-hosted runner on the same server, with a Discord notice' } },
  ],
  lessons: [
    { es: 'Las reglas de negocio que importan (una caja abierta) deben vivir en la base de datos; el código de la aplicación no basta cuando llegan peticiones a la vez.', en: 'Business rules that matter (one open till) must live in the database; application code is not enough when requests arrive at once.' },
    { es: 'Un sistema que un negocio usa a diario necesita sobre todo una forma segura de cambiarlo. El respaldo y la reversión automáticos llegaron cuatro meses después del primer pipeline de despliegue; debieron estar desde el inicio.', en: 'A system a business uses daily mostly needs a safe way to change it. Automatic backup and rollback arrived four months after the first deploy pipeline; they should have been there from the start.' },
  ],
};

export default detail;
