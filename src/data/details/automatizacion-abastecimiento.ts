import type { ProjectDetail } from '../details';

const detail: ProjectDetail = {
  problem: {
    es: 'En el área de abastecimiento de una empresa del sector energético, saber qué contrato estaba por vencer dependía de que alguien abriera los archivos y revisara fechas. Si nadie lo hacía a tiempo, el contrato vencía sin aviso y había que comprar de urgencia. Los datos ya existían en SharePoint y Power BI; faltaba que avisaran solos.',
    en: 'In the supply area of an energy-sector company, knowing which contract was about to expire depended on someone opening the files and checking dates. If nobody did it in time, the contract lapsed unnoticed and urgent purchases followed. The data already lived in SharePoint and Power BI; it just needed to raise the alarm on its own.',
  },
  metrics: [
    { v: '30 · 60 · 90', l: { es: 'días de anticipación en cada alerta de vencimiento', en: 'days of notice in each expiry alert' } },
    { v: '0', l: { es: 'conectores premium: solo licencias que la empresa ya tenía', en: 'premium connectors: only licences the company already had' } },
    { v: '20', l: { es: 'páginas de documentación técnica para el equipo interno', en: 'pages of technical documentation for the internal team' } },
  ],
  architecture: {
    intro: {
      es: 'Todo vive dentro del Microsoft 365 de la empresa. No hay servidores propios ni plataformas nuevas: el flujo consulta el modelo de Power BI que ya existía.',
      en: 'Everything lives inside the company’s Microsoft 365. There are no servers of our own and no new platforms: the flow queries the Power BI model that already existed.',
    },
    layers: [
      { name: { es: 'Responsables de contratos', en: 'Contract owners' }, detail: { es: 'Reciben un correo HTML con el contrato, su fecha de vencimiento y los días que faltan.', en: 'They receive an HTML email with the contract, its expiry date and the days remaining.' }, tech: ['Outlook'] },
      { name: { es: 'Flujo programado', en: 'Scheduled flow' }, detail: { es: 'Un disparador diario recorre los resultados y valida que cada contrato tenga correo de responsable. Un Switch elige el mensaje según el umbral; sin responsable, avisa a un respaldo.', en: 'A daily trigger loops over the results and checks that each contract has an owner email. A Switch picks the message by threshold; with no owner, it notifies a backup.' }, tech: ['Power Automate'] },
      { name: { es: 'Consulta DAX', en: 'DAX query' }, detail: { es: 'El flujo ejecuta una consulta contra el dataset y recibe solo los contratos que están justo en uno de los umbrales, con el correo del responsable resuelto por LOOKUPVALUE.', en: 'The flow runs a query against the dataset and gets back only the contracts sitting exactly on a threshold, with the owner email resolved via LOOKUPVALUE.' }, tech: ['DAX', 'Power BI connector'] },
      { name: { es: 'Modelo de Power BI', en: 'Power BI model' }, detail: { es: 'Consolida los archivos de contratos y un catálogo de responsables. Los días restantes se calculan en una columna calculada.', en: 'Consolidates the contract files and an owner catalogue. Days remaining are computed in a calculated column.' }, tech: ['Power BI'] },
      { name: { es: 'Origen de datos', en: 'Data source' }, detail: { es: 'Libros de Excel en SharePoint que el área ya mantenía.', en: 'Excel workbooks on SharePoint that the area already maintained.' }, tech: ['SharePoint', 'Excel'] },
    ],
  },
  decisions: [
    { title: { es: 'Reutilizar lo que ya había', en: 'Reuse what was already there' }, why: { es: 'Solo conectores estándar sobre Microsoft 365. No hubo licencias nuevas que aprobar ni infraestructura que mantener.', en: 'Standard connectors only, on Microsoft 365. There were no new licences to approve and no infrastructure to maintain.' } },
    { title: { es: 'Filtrar en DAX, no en el flujo', en: 'Filter in DAX, not in the flow' }, why: { es: 'La consulta devuelve solo lo que hay que avisar. El flujo queda corto, es fácil de leer para quien lo herede y cada ejecución procesa pocas filas.', en: 'The query returns only what needs an alert. The flow stays short, easy to read for whoever inherits it, and each run processes few rows.' } },
    { title: { es: 'Días restantes como columna, no como medida', en: 'Days remaining as a column, not a measure' }, why: { es: 'Filtrar sobre una medida desde Power Automate devuelve un resultado vacío sin ningún error. Se convirtió en columna calculada y se republicó el dataset.', en: 'Filtering on a measure from Power Automate silently returns an empty result. It was turned into a calculated column and the dataset was republished.' } },
    { title: { es: 'Traspaso por copropiedad', en: 'Handover through co-ownership' }, why: { es: 'Un flujo pertenece a una cuenta. Para que el servicio no se interrumpa al terminar la consultoría, se documentó agregar primero un copropietario y solo después transferir la propiedad.', en: 'A flow belongs to an account. So that the service would not stop when the consultancy ended, the documented path is to add a co-owner first and only then transfer ownership.' } },
  ],
  development: [
    { k: { es: 'Rol', en: 'Role' }, v: { es: 'Consultor externo, en modalidad híbrida: levantamiento de requisitos, construcción, documentación y traspaso', en: 'External consultant, hybrid on-site and remote: requirements, build, documentation and handover' } },
    { k: { es: 'Entregas', en: 'Deliveries' }, v: { es: 'Flujo de alertas de vencimiento de contratos, y un canal de alertas de materiales con evaluación de proveedores', en: 'A contract-expiry alert flow, and a materials alert channel with supplier evaluation' } },
    { k: { es: 'Documentación', en: 'Documentation' }, v: { es: 'Arquitectura, detalle de cada acción, consulta DAX, errores comunes, operación y checklist de traspaso, más una plantilla estándar para documentar flujos', en: 'Architecture, per-action detail, DAX query, common errors, operations and a handover checklist, plus a standard template for documenting flows' } },
    { k: { es: 'Siguiente etapa', en: 'Next stage' }, v: { es: 'Propuesta, no implementada: un asistente que consulta Power BI en lenguaje natural vía MCP, donde la IA solo escribe el DAX y cada cifra sale de medidas oficiales', en: 'Proposed, not built: an assistant that queries Power BI in plain language via MCP, where the AI only writes the DAX and every figure comes from official measures' } },
  ],
  lessons: [
    { es: 'En low-code los fallos silenciosos son los peligrosos: una consulta que devuelve cero filas parece un día sin vencimientos. Por eso la documentación incluye una tabla de síntomas y causas, y la revisión semanal del historial de ejecuciones.', en: 'In low-code, silent failures are the dangerous ones: a query that returns zero rows looks like a day with no expiries. That is why the documentation includes a symptoms-and-causes table and a weekly review of the run history.' },
  ],
};

export default detail;
