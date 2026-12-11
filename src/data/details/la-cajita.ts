import type { ProjectDetail } from '../details';

const m = (p: string) => `media/la-cajita/${p}`;

const detail: ProjectDetail = {
  problem: {
    es: 'Un tendero cobra a clientes con y sin banco, y paga a mano lo que le debe a su proveedor. Si quien vende no tiene cuenta, no hay dónde recibir el dinero. Queríamos que una venta se repartiera sola entre vendedor, proveedor y meseros, y que alguien sin cuenta pudiera recibir y sacar efectivo solo con su celular y su cédula.',
    en: 'A shopkeeper takes payments from customers with and without a bank, and pays their supplier by hand. If the seller has no account, there is nowhere to receive the money. We wanted a sale to split itself between seller, supplier and waiters, and someone without an account to receive and withdraw cash with just their phone and ID number.',
  },
  metrics: [
    { v: '19 h', l: { es: 'del primer commit a la entrega', en: 'from first commit to submission' } },
    { v: '122', l: { es: 'commits de un equipo de 4; 74 míos', en: 'commits by a team of 4; 74 mine' } },
    { v: '1', l: { es: 'consentimiento por compra, aunque se reparta entre varios destinos', en: 'consent per purchase, even when split across several recipients' } },
    { v: '33', l: { es: 'pruebas unitarias que corren sin red', en: 'unit tests that run offline' } },
  ],
  architecture: {
    intro: {
      es: 'Un backend en Node concentra la lógica y es lo único que habla con Open Payments. Todo corre contra el testnet de Interledger con wallets reales de prueba; solo el corresponsal y la entrega de billetes son simulados.',
      en: 'A Node backend holds the logic and is the only thing that talks to Open Payments. Everything runs against the Interledger testnet with real test wallets; only the cash agent and the handing over of bills are simulated.',
    },
    layers: [
      { name: { es: 'App y corresponsal', en: 'App and cash agent' }, detail: { es: 'Dos pantallas en HTML y JavaScript sin build: la app del usuario, pensada para celular, y la del cajero del corresponsal, que valida cédula y PIN.', en: 'Two screens in HTML and JavaScript with no build step: the user app, designed for phones, and the cash agent’s screen, which checks ID number and PIN.' }, tech: ['HTML', 'JavaScript', 'jsQR'] },
      { name: 'SMS', detail: { es: 'Menú por texto (SALDO, RETIRAR, AYUDA). Hay una bandeja simulada y un modo real con un gateway Android cuyo webhook va firmado con HMAC-SHA256, ventana de 5 minutos y deduplicación.', en: 'A text menu (BALANCE, WITHDRAW, HELP). There is a simulated inbox and a real mode through an Android gateway whose webhook is HMAC-SHA256 signed, with a 5-minute window and deduplication.' }, tech: ['SMS Gateway for Android'] },
      { name: { es: 'Backend y motor de pagos', en: 'Backend and payment engine' }, detail: { es: 'Cada cobro es un plan: un incoming payment por destino, un solo permiso por el total y un outgoing payment por destino con el mismo token. Luego confirma leyendo cada cobro hasta cinco veces.', en: 'Each charge is a plan: one incoming payment per recipient, a single grant for the total and one outgoing payment per recipient with the same token. It then confirms by reading each payment up to five times.' }, tech: ['Node.js', 'Express 5'] },
      { name: { es: 'Módulo de Open Payments', en: 'Open Payments module' }, detail: { es: 'Capa delgada sobre el SDK: permisos GNAP, verificación del hash SHA-256 al volver del consentimiento, cotizaciones y rotación del token ante un 401. Con una variable se cambia por un simulador para probar sin red.', en: 'A thin layer over the SDK: GNAP grants, SHA-256 hash check on return from consent, quotes and token rotation on a 401. One variable swaps it for a mock to test offline.' }, tech: ['@interledger/open-payments', 'GNAP'] },
      { name: { es: 'Wallets del testnet', en: 'Testnet wallets' }, detail: { es: 'Plataforma (firma cada solicitud), Custodia (guarda el dinero de quien no tiene cuenta), Corresponsal (recibe un pago real por cada retiro) y las wallets de los usuarios.', en: 'Platform (signs every request), Custody (holds the money of people without an account), Agent (receives a real payment for each withdrawal) and the users’ wallets.' }, tech: ['Interledger'] },
      { name: { es: 'Persistencia', en: 'Persistence' }, detail: { es: 'SQLite con el módulo nativo de Node: cuentas, repartos, PIN de un solo uso guardados con scrypt y bandeja de SMS. En las pruebas, una base en memoria.', en: 'SQLite through Node’s built-in module: accounts, splits, single-use PINs stored with scrypt and the SMS inbox. Tests use an in-memory database.' }, tech: ['SQLite', 'node:sqlite'] },
    ],
  },
  diagrams: [
    { src: m('arq-secuencia-reparto.webp'), alt: { es: 'Secuencia del reparto de una venta con QR entre proveedor, vendedor y meseros', en: 'Sequence of a QR sale split between supplier, seller and waiters' } },
    { src: m('arq-secuencia-sin-cuenta.webp'), alt: { es: 'Secuencia sin cuenta: del pago con QR al retiro en efectivo con PIN en el corresponsal', en: 'No-account sequence: from the QR payment to the PIN cash-out at the agent' } },
  ],
  decisions: [
    { title: { es: 'Un solo consentimiento por compra', en: 'A single consent per purchase' }, why: { es: 'Una venta puede ir a tres o más wallets. Pedir un permiso por cada una habría sido pesado para el cliente, así que se pide uno por el total y se reutiliza el token.', en: 'A sale can go to three or more wallets. Asking for one grant each would have been tiresome for the customer, so one is requested for the total and the token is reused.' } },
    { title: { es: 'Quien no tiene cuenta no existe en ningún lado', en: 'People without an account exist nowhere' }, why: { es: 'Su identidad es la cédula y el celular guardados como metadatos de los cobros en la Custodia, y su saldo se calcula desde el testnet. Open Payments es la fuente de verdad, no la base local.', en: 'Their identity is the ID number and phone stored as metadata on payments into Custody, and their balance is computed from the testnet. Open Payments is the source of truth, not the local database.' } },
    { title: { es: 'Cotizar solo cuando cambia la moneda', en: 'Quote only when the currency changes' }, why: { es: 'Con la misma moneda, el pago sale directo contra el cobro. La cotización se reserva para las remesas, donde sí hay conversión.', en: 'With the same currency, the payment goes straight against the incoming payment. Quotes are kept for remittances, where there is conversion.' } },
    { title: { es: 'Montos en BigInt con la escala de la wallet', en: 'Amounts as BigInt with the wallet’s scale' }, why: { es: 'Todos los montos son enteros en la unidad mínima y toman moneda y escala de lo que publica cada wallet; nunca se escriben a mano, y pagar en otra escala falla.', en: 'Every amount is an integer in the smallest unit and takes its currency and scale from what each wallet publishes; they are never hand-written, and paying in another scale fails.' } },
    { title: { es: 'Custodia sin tope diario', en: 'No daily cap on Custody' }, why: { es: 'Cada retiro es el saldo completo. Un tope diario habría dejado sin poder retirar a quien tuviera más que ese tope.', en: 'Each withdrawal is the full balance. A daily cap would have locked out anyone holding more than the cap.' } },
  ],
  development: [
    { k: { es: 'Mi parte', en: 'My part' }, v: { es: 'La mayor parte del backend (repartos, retiros, remesas, cuentas), la app del usuario, el escáner QR y la documentación técnica', en: 'Most of the backend (splits, withdrawals, remittances, accounts), the user app, the QR scanner and the technical documentation' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: '33 pruebas unitarias con node --test, más scripts que prueban permisos, cotizaciones y la Custodia contra el testnet', en: '33 unit tests with node --test, plus scripts that test grants, quotes and Custody against the testnet' } },
    { k: { es: 'Despliegue', en: 'Deployment' }, v: { es: 'Local, con un túnel de Cloudflare para tener HTTPS: la wallet redirige ahí tras el consentimiento y los QR apuntan ahí', en: 'Local, with a Cloudflare tunnel for HTTPS: the wallet redirects there after consent and the QR codes point there' } },
    { k: { es: 'Uso de IA', en: 'AI use' }, v: { es: 'Declarado como pedía el evento: un AI_USAGE.md y los prompts literales en el repositorio', en: 'Declared as the event required: an AI_USAGE.md and the literal prompts in the repository' } },
  ],
  lessons: [
    { es: 'El testnet tiene sus propias reglas: las cotizaciones vencen en unos 5 minutos y a veces invalida antes de tiempo el token de lectura. Por eso el pago se confirma leyendo el cobro, no el envío.', en: 'The testnet has its own rules: quotes expire in about 5 minutes and it sometimes invalidates the read token early. That is why payments are confirmed by reading the incoming payment, not the outgoing one.' },
    { es: 'Calcular el saldo de quien no tiene cuenta paginando todos los cobros de la Custodia tarda unos 8 s. En producción haría falta un índice local que se reconcilie con Open Payments.', en: 'Computing the balance of someone without an account by paging through every Custody payment takes about 8 s. In production it would need a local index reconciled with Open Payments.' },
  ],
};

export default detail;
