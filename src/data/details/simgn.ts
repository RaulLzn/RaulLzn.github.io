import type { ProjectDetail } from '../details';

const detail: ProjectDetail = {
  problem: {
    es: 'Los datos del gas natural existen, pero cada entidad los publica a su manera: regalías en la API de datos abiertos, producción en libros de Excel de varias hojas y demanda en un ZIP cuyo enlace cambia. Los nombres de campos y municipios no coinciden entre archivos, así que cruzarlos a mano es lento y propenso a errores.',
    en: 'Natural gas data exists, but each agency publishes it its own way: royalties on the open data API, production in multi-sheet Excel workbooks and demand in a ZIP whose link keeps changing. Field and municipality names do not match across files, so crossing them by hand is slow and error-prone.',
  },
  metrics: [
    { v: '337 k', l: { es: 'filas integradas: regalías, producción y demanda', en: 'rows integrated: royalties, production and demand' } },
    { v: '32', l: { es: 'rutas de API para agregar, filtrar y exportar', en: 'API routes to aggregate, filter and export' } },
    { v: '7', l: { es: 'vistas del tablero, con mapa por departamento', en: 'dashboard views, with a map by department' } },
    { v: '8', l: { es: 'días del primer commit a la versión final', en: 'days from first commit to final version' } },
  ],
  architecture: {
    intro: {
      es: 'Un ETL lee cada fuente oficial en su formato original y lo lleva a un esquema común; una API sirve agregados ya calculados y el tablero solo pinta. Volver a correr el ETL actualiza todo.',
      en: 'An ETL reads each official source in its original format and brings it into a common schema; an API serves precomputed aggregates and the dashboard only draws. Re-running the ETL refreshes everything.',
    },
    layers: [
      { name: { es: 'Tablero', en: 'Dashboard' }, detail: { es: 'Siete vistas: tablero estratégico, producción, demanda, regalías, análisis geográfico, estadísticas y descarga de informes. El mapa es un SVG propio con un polígono por departamento.', en: 'Seven views: strategic dashboard, production, demand, royalties, geographic analysis, statistics and report download. The map is a custom SVG with one polygon per department.' }, tech: ['React 19', 'TypeScript', 'Vite', 'Recharts'] },
      { name: 'API', detail: { es: 'Rutas de agregación, filtros y exportación. Comprime con GZip las respuestas de más de 1 KB, pide al navegador guardarlas una hora y mantiene en memoria las opciones de filtro.', en: 'Aggregation, filter and export routes. It GZips responses over 1 KB, tells the browser to cache them for an hour and keeps filter options in memory.' }, tech: ['FastAPI', 'uvicorn'] },
      { name: { es: 'Informes', en: 'Reports' }, detail: { es: 'Exporta en CSV o tabulado para Excel y genera un informe en PDF que resalta los departamentos con mayor déficit.', en: 'Exports CSV or tab-separated for Excel and generates a PDF report that highlights the departments with the largest deficit.' }, tech: ['ReportLab'] },
      { name: 'ETL', detail: { es: 'Tres extractores: regalías por la API Socrata en lotes de 5.000; producción leyendo los Excel enlazados en la página de MinEnergía; demanda buscando el ZIP de la UPME y separándolo por escenario (alto, medio, bajo).', en: 'Three extractors: royalties through the Socrata API in batches of 5,000; production by reading the Excel files linked on MinEnergía’s page; demand by finding UPME’s ZIP and splitting it by scenario (high, medium, low).' }, tech: ['Python', 'pandas', 'requests', 'BeautifulSoup'] },
      { name: { es: 'Persistencia', en: 'Persistence' }, detail: { es: 'Una base SQLite con tres tablas, una por fuente, a través de SQLAlchemy.', en: 'A SQLite database with three tables, one per source, through SQLAlchemy.' }, tech: ['SQLite', 'SQLAlchemy'] },
      { name: { es: 'Fuentes oficiales', en: 'Official sources' }, detail: { es: 'datos.gov.co (regalías), MinEnergía (producción) y UPME (proyección de demanda).', en: 'datos.gov.co (royalties), MinEnergía (production) and UPME (demand projections).' } },
    ],
  },
  decisions: [
    { title: { es: 'Leer las fuentes oficiales, no copias', en: 'Read the official sources, not copies' }, why: { es: 'El ETL descarga de las páginas de cada entidad en lugar de trabajar con archivos bajados a mano, así el tablero se puede actualizar sin rehacer el trabajo.', en: 'The ETL downloads from each agency’s pages instead of working with hand-downloaded files, so the dashboard can be refreshed without redoing the work.' } },
    { title: { es: 'Un diccionario para los nombres de lugares', en: 'A dictionary for place names' }, why: { es: 'Los Excel de producción escriben campos y municipios de formas distintas. Normalizar las claves (sin prefijos numéricos, signos ni mayúsculas) y pasarlas por un diccionario permitió ubicarlas en el mapa.', en: 'The production workbooks spell fields and municipalities in different ways. Normalising the keys (no numeric prefixes, punctuation or capitals) and running them through a dictionary made it possible to place them on the map.' } },
    { title: { es: 'Enlace de respaldo para la UPME', en: 'Fallback link for UPME' }, why: { es: 'El enlace al ZIP de demanda cambia en la página. Si el ETL no lo encuentra, usa una URL conocida del anexo 2024 en vez de fallar.', en: 'The link to the demand ZIP changes on the page. If the ETL cannot find it, it uses a known URL for the 2024 annex instead of failing.' } },
    { title: { es: 'Caché y compresión en la API', en: 'Caching and compression in the API' }, why: { es: 'Regalías pasa de 200.000 filas y los datos solo cambian cuando corre el ETL. Por eso las opciones de filtro se guardan 24 h en memoria en vez de recalcularse en cada carga, y las respuestas van comprimidas.', en: 'Royalties exceeds 200,000 rows and the data only changes when the ETL runs. So filter options are kept in memory for 24 h instead of being recomputed on every load, and responses are compressed.' } },
  ],
  development: [
    { k: { es: 'Equipo', en: 'Team' }, v: { es: 'Cuatro personas; 16 de los 20 commits son míos (backend, ETL, API y su conexión con el tablero)', en: 'Four people; 16 of the 20 commits are mine (backend, ETL, API and wiring them to the dashboard)' } },
    { k: { es: 'Contexto', en: 'Context' }, v: { es: 'Concurso Datos al Ecosistema 2025; quedó en la galería de usos de datos.gov.co con licencia MIT', en: 'Datos al Ecosistema 2025 contest; it was added to the datos.gov.co use-case gallery under the MIT licence' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: 'Tres scripts de verificación (API, backend y extractores), sin suite completa', en: 'Three check scripts (API, backend and extractors), no full suite' } },
    { k: { es: 'CI y despliegue', en: 'CI and deployment' }, v: { es: 'Sin CI. La URL de la API se configura por variable de entorno de Vite', en: 'No CI. The API URL is set through a Vite environment variable' } },
  ],
  lessons: [
    { es: 'En una semana, buena parte del trabajo fue entender y limpiar las fuentes, no el tablero. Hoy añadiría pruebas del ETL con muestras reales de cada archivo: si una entidad cambia el formato, hoy nada lo detecta.', en: 'In one week, much of the work was understanding and cleaning the sources, not the dashboard. Today I would add ETL tests with real samples of each file: if an agency changes its format, nothing catches it.' },
  ],
};

export default detail;
