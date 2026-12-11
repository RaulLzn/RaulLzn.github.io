import type { ProjectDetail } from '../details';

const detail: ProjectDetail = {
  problem: {
    es: 'En cada proyecto Spring se escriben otra vez el mismo controlador, el mismo servicio y el mismo repositorio para exponer un CRUD. Cambia el nombre de la entidad; el código es idéntico.',
    en: 'Every Spring project rewrites the same controller, service and repository to expose CRUD. The entity name changes; the code is identical.',
  },
  metrics: [
    { v: '9', l: { es: 'rutas genéricas cubren CRUD y relaciones de cualquier entidad', en: 'generic routes cover CRUD and relations for any entity' } },
    { v: '9', l: { es: 'operadores de filtro: eq, neq, gt, gte, lt, lte, like, in, between', en: 'filter operators: eq, neq, gt, gte, lt, lte, like, in, between' } },
    { v: '3.531', l: { es: 'líneas de Java en 29 archivos', en: 'lines of Java in 29 files' } },
    { v: '8/9', l: { es: 'pruebas pasando en la última corrida registrada', en: 'tests passing in the last recorded run' } },
  ],
  architecture: {
    intro: {
      es: 'No genera código: al arrancar descubre las entidades anotadas y un único controlador las atiende todas en tiempo de ejecución.',
      en: 'It generates no code: on startup it discovers annotated entities and a single controller serves all of them at runtime.',
    },
    layers: [
      { name: { es: 'Entidad anotada', en: 'Annotated entity' }, detail: { es: '@RestModel(path = "/productos") sobre una entidad JPA; enableValidation activa Bean Validation en crear y actualizar.', en: '@RestModel(path = "/productos") on a JPA entity; enableValidation turns on Bean Validation for create and update.' }, tech: ['Jakarta Persistence', 'Hibernate Validator'] },
      { name: { es: 'Descubrimiento', en: 'Discovery' }, detail: { es: 'RestModelScanner recorre el classpath con Reflections y RestModelRegistry asocia cada ruta con su clase.', en: 'RestModelScanner walks the classpath with Reflections and RestModelRegistry maps each path to its class.' }, tech: ['org.reflections'] },
      { name: 'DynamicRestController', detail: { es: 'Bajo /api (configurable): GET/POST /{model}, GET/PUT/DELETE /{model}/{id} y rutas para leer, añadir y quitar elementos de una relación.', en: 'Under /api (configurable): GET/POST /{model}, GET/PUT/DELETE /{model}/{id} and routes to read, add and remove items of a relation.' }, tech: ['Spring Web'] },
      { name: { es: 'Filtros', en: 'Filters' }, detail: { es: 'Parámetros filter_<campo>_<op>, notación de punto para filtrar por relaciones, filter_logic=or y una variante JSON en ?filter=. Se traducen a predicados de JPA Criteria.', en: 'filter_<field>_<op> parameters, dot notation to filter across relations, filter_logic=or and a JSON variant in ?filter=. They become JPA Criteria predicates.' }, tech: ['JPA Criteria'] },
      { name: { es: 'Servicio dinámico', en: 'Dynamic service' }, detail: { es: 'CRUD, paginación (page, size, sortBy, direction), relaciones OneToMany, ManyToOne, ManyToMany y OneToOne, y eventos antes y después de crear o actualizar.', en: 'CRUD, pagination (page, size, sortBy, direction), OneToMany, ManyToOne, ManyToMany and OneToOne relations, and events before and after create or update.' }, tech: ['Spring Data JPA'] },
      { name: { es: 'Errores y documentación', en: 'Errors and docs' }, detail: { es: 'GlobalExceptionHandler devuelve los errores de validación; springdoc publica OpenAPI y Swagger UI.', en: 'GlobalExceptionHandler returns validation errors; springdoc publishes OpenAPI and Swagger UI.' }, tech: ['springdoc-openapi'] },
    ],
  },
  decisions: [
    { title: { es: 'Un controlador genérico en lugar de generar código', en: 'One generic controller instead of code generation' }, why: { es: 'No queda código generado que mantener ni regenerar al cambiar una entidad. El precio es reflexión en tiempo de ejecución y menos control fino por endpoint.', en: 'There is no generated code to maintain or regenerate when an entity changes. The price is runtime reflection and less fine-grained control per endpoint.' } },
    { title: { es: 'Filtros con JPA Criteria', en: 'Filters with JPA Criteria' }, why: { es: 'Los valores del query string entran como parámetros de un predicado tipado, no concatenados en una consulta.', en: 'Query-string values enter as parameters of a typed predicate, not concatenated into a query.' } },
    { title: { es: 'Filtros planos en el query string', en: 'Flat query-string filters' }, why: { es: 'filter_price_gte=100 se puede escribir a mano en el navegador o en curl; el JSON queda para combinaciones más complejas.', en: 'filter_price_gte=100 can be typed by hand in a browser or curl; JSON is kept for more complex combinations.' } },
  ],
  development: [
    { k: { es: 'Equipo', en: 'Team' }, v: { es: 'Proyecto personal, de abril a noviembre de 2025', en: 'Personal project, April to November 2025' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: '10 pruebas de integración con H2 (CRUD, validación, paginación, relaciones, ManyToMany y filtros). En la última corrida registrada (mayo de 2026) se ejecutaron 9 y falló 1: un filtro devolvió 2 resultados en vez de 3', en: '10 integration tests on H2 (CRUD, validation, pagination, relations, ManyToMany and filters). In the last recorded run (May 2026) 9 ran and 1 failed: a filter returned 2 results instead of 3' } },
    { k: { es: 'CI', en: 'CI' }, v: { es: 'No tiene', en: 'None' } },
    { k: { es: 'Distribución', en: 'Distribution' }, v: { es: 'Código abierto en GitHub; aún no se publica como artefacto en Maven Central', en: 'Open source on GitHub; not yet published as an artifact on Maven Central' } },
  ],
  lessons: [
    { es: 'Una revisión del código señaló lo que falta para producción: autenticación y autorización, dos consultas JPQL que todavía concatenan el nombre de la clase y trazas con System.out. Por ahora es una prueba de concepto útil, no una librería lista para producción.', en: 'A code review flagged what is missing for production: authentication and authorization, two JPQL queries that still concatenate the class name, and System.out logging. For now it is a useful proof of concept, not a production-ready library.' },
  ],
};

export default detail;
