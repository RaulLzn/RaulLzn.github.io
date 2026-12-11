import type { ProjectDetail } from '../details';

const detail: ProjectDetail = {
  problem: {
    es: 'Quería una sola aplicación para leer y editar Markdown, PDF, EPUB y DOCX con buena tipografía, que guardara notas y resaltados sin subir nada a un servicio. Además tenía que instalarse y actualizarse sola en Linux, Windows y macOS, y funcionar también en el navegador, sin mantener dos programas distintos.',
    en: 'I wanted a single app to read and edit Markdown, PDF, EPUB and DOCX with good typography, keeping notes and highlights without uploading anything to a service. It also had to install and update itself on Linux, Windows and macOS, and work in the browser too, without maintaining two separate programs.',
  },
  metrics: [
    { v: '12', l: { es: 'versiones publicadas en GitHub entre julio y noviembre de 2026', en: 'releases published on GitHub between July and November 2026' } },
    { v: '240', l: { es: 'descargas de instaladores, incluidas las del actualizador', en: 'installer downloads, including those from the updater' } },
    { v: '110', l: { es: 'pruebas: 84 en JavaScript y 26 en Rust', en: 'tests: 84 in JavaScript and 26 in Rust' } },
    { v: '4', l: { es: 'compilaciones por versión: Linux, Windows y macOS Intel y Apple Silicon', en: 'builds per release: Linux, Windows and macOS Intel and Apple Silicon' } },
  ],
  architecture: {
    intro: {
      es: 'El mismo frontend corre en escritorio y en la web. Un único punto de acceso decide la plataforma: en escritorio llama a Rust por Tauri; en el navegador, un backend web devuelve las mismas respuestas, así el resto del código no distingue dónde está.',
      en: 'The same frontend runs on desktop and on the web. A single access point picks the platform: on desktop it calls Rust through Tauri; in the browser, a web backend returns the same responses, so the rest of the code cannot tell where it is running.',
    },
    layers: [
      { name: { es: 'Interfaz', en: 'Interface' }, detail: { es: '34 módulos en JavaScript: lector, editor, anotaciones, búsqueda, progreso de lectura, borradores de recuperación, plantillas, grafo de enlaces y modo foco.', en: '34 JavaScript modules: reader, editor, annotations, search, reading progress, recovery drafts, templates, link graph and focus mode.' }, tech: ['JavaScript', 'Vite'] },
      { name: { es: 'Formatos', en: 'Formats' }, detail: { es: 'PDF, Mermaid, DOCX, EPUB y CSV se cargan solo cuando hacen falta; PDF, EPUB y tablas grandes se leen por partes, con límites de tamaño para evitar picos de memoria.', en: 'PDF, Mermaid, DOCX, EPUB and CSV load only when needed; large PDFs, EPUBs and tables are read in parts, with size limits to avoid memory spikes.' }, tech: ['pdf.js', 'Mermaid', 'Mammoth'] },
      { name: 'pliego-render', detail: { es: 'Un crate de Rust convierte Markdown a HTML. En escritorio corre nativo; en la web se compila a WebAssembly con una interfaz mínima propia, sin wasm-bindgen.', en: 'A Rust crate turns Markdown into HTML. On desktop it runs natively; on the web it is compiled to WebAssembly with a minimal hand-written interface, without wasm-bindgen.' }, tech: ['Rust', 'pulldown-cmark', 'WebAssembly'] },
      { name: { es: 'Escritorio (Tauri 2)', en: 'Desktop (Tauri 2)' }, detail: { es: 'Archivos, atajos globales, portapapeles e impresión. Las rutas que llegan desde «Abrir con» se validan, canonicalizan, deduplican y limitan en Rust antes de pasar a la interfaz.', en: 'Files, global shortcuts, clipboard and printing. Paths arriving from “Open with” are validated, canonicalised, deduplicated and capped in Rust before reaching the UI.' }, tech: ['Tauri 2', 'Rust'] },
      { name: 'Web (PWA)', detail: { es: 'La misma app servida desde GitHub Pages, con la biblioteca guardada en IndexedDB.', en: 'The same app served from GitHub Pages, with the library stored in IndexedDB.' }, tech: ['PWA', 'IndexedDB', 'GitHub Pages'] },
      { name: { es: 'Codex opcional', en: 'Optional Codex' }, detail: { es: 'Integración con la sesión local de Codex, con permisos de lectura y escritura separados. Solo escribe en Markdown autorizado, rechaza rutas que escapan de la carpeta y enlaces simbólicos externos, y reemplaza el archivo de forma atómica.', en: 'Integration with the local Codex session, with separate read and write permissions. It only writes to authorised Markdown, rejects paths that escape the folder and external symlinks, and replaces the file atomically.' }, tech: ['Codex'] },
      { name: { es: 'Publicación', en: 'Publishing' }, detail: { es: 'Una etiqueta vX.Y.Z lanza la matriz de compilación, que publica los instaladores, sus firmas para el actualizador y un latest.json. Las versiones instaladas lo consultan para actualizarse.', en: 'A vX.Y.Z tag starts the build matrix, which publishes the installers, their updater signatures and a latest.json. Installed versions check it to update themselves.' }, tech: ['GitHub Actions', 'Tauri updater'] },
    ],
  },
  decisions: [
    { title: { es: 'Local-first y sin base propietaria', en: 'Local-first, no proprietary database' }, why: { es: 'Los archivos del usuario son la fuente de verdad y no pasan por servidores. Las notas se guardan aparte y se anclan a la cita exacta; si el texto cambia y la cita queda ambigua, la nota se conserva como huérfana en vez de pegarse en otro lugar.', en: 'The user’s files are the source of truth and never go through servers. Notes are stored separately and anchored to the exact quote; if the text changes and the quote becomes ambiguous, the note is kept as an orphan instead of attaching somewhere else.' } },
    { title: { es: 'Tauri 2 y Rust', en: 'Tauri 2 and Rust' }, why: { es: 'Paquetes nativos ligeros para los tres sistemas, y Rust para lo que toca el sistema de archivos.', en: 'Lightweight native packages for all three systems, and Rust for everything that touches the file system.' } },
    { title: { es: 'Un solo renderizador para escritorio y web', en: 'One renderer for desktop and web' }, why: { es: 'Compilar el mismo crate a WebAssembly garantiza que un documento se vea igual en ambas versiones. Usé IndexedDB en lugar de OPFS por compatibilidad con Safari.', en: 'Compiling the same crate to WebAssembly guarantees a document looks the same in both versions. I used IndexedDB instead of OPFS for Safari compatibility.' } },
    { title: { es: 'Firma gratuita, sin certificado de pago', en: 'Free signing, no paid certificate' }, why: { es: 'El actualizador verifica la firma de cada paquete. En macOS uso firma ad hoc, que no reemplaza la notarización de Apple; en RPM y DEB la actualización verifica la firma y pide autorización del sistema.', en: 'The updater verifies each package’s signature. On macOS I use ad hoc signing, which does not replace Apple notarisation; for RPM and DEB the update checks the signature and asks for system authorisation.' } },
    { title: { es: 'Publicar solo con todo en verde', en: 'Publish only when everything is green' }, why: { es: 'La versión sale como borrador y se publica solo cuando las cuatro compilaciones y las verificaciones criptográficas terminan bien.', en: 'A release starts as a draft and is only published once all four builds and the cryptographic checks succeed.' } },
  ],
  development: [
    { k: { es: 'Autoría', en: 'Authorship' }, v: { es: 'Proyecto personal: 36 de 38 commits, con licencia MIT', en: 'Personal project: 36 of 38 commits, MIT licensed' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: '84 pruebas en JavaScript con node --test y 26 en Rust', en: '84 JavaScript tests with node --test and 26 in Rust' } },
    { k: { es: 'CI', en: 'CI' }, v: { es: 'npm audit, compilación del WebAssembly, pruebas, build del frontend y de la PWA, rustfmt, clippy sin advertencias y pruebas de Rust', en: 'npm audit, WebAssembly build, tests, frontend and PWA builds, rustfmt, clippy with zero warnings and Rust tests' } },
    { k: { es: 'Despliegue', en: 'Deployment' }, v: { es: 'Releases en GitHub con actualización automática y la versión web en GitHub Pages', en: 'GitHub releases with auto-update, and the web build on GitHub Pages' } },
  ],
  lessons: [
    { es: 'Safari en iOS no deja a una web abrir carpetas del dispositivo, así que en la PWA la importación de carpetas tiene un camino aparte. Que el código sea uno no significa que la experiencia lo sea.', en: 'Safari on iOS does not let a website open device folders, so folder import takes a separate path in the PWA. One codebase does not mean one experience.' },
  ],
};

export default detail;
