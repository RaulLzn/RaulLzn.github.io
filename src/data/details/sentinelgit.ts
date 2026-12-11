import type { ProjectDetail } from '../details';

const detail: ProjectDetail = {
  problem: {
    es: 'Los clientes Git de terminal suelen limitarse a envolver comandos: no impiden que un secreto o un binario entre al repositorio, y lo que todavía no está en un commit se pierde si algo sale mal. SentinelGit junta en una sola TUI un escaneo antes de agregar al índice, snapshots automáticos del árbol de trabajo y un asistente de Conventional Commits.',
    en: 'Terminal Git clients usually just wrap commands: they do not stop a secret or a binary from entering the repository, and work not yet committed is lost if something goes wrong. SentinelGit puts a scan before staging, automatic working-tree snapshots and a Conventional Commits wizard into a single TUI.',
  },
  metrics: [
    { v: '~2.270', l: { es: 'líneas de Rust', en: 'lines of Rust' } },
    { v: '3', l: { es: 'controles antes del stage: binario, entropía y patrones de secretos', en: 'checks before staging: binary, entropy and secret patterns' } },
    { v: '12', l: { es: 'commits, de noviembre de 2025 a febrero de 2026', en: 'commits, November 2025 to February 2026' } },
    { v: '5', l: { es: 'pruebas unitarias, de entropía y de patrones', en: 'unit tests, for entropy and patterns' } },
  ],
  architecture: {
    intro: {
      es: 'Un solo binario, sgit, con dos hilos: la interfaz y un vigilante del sistema de archivos. Todo vive dentro del repositorio; los snapshots se guardan en .git/chronos_db.',
      en: 'A single binary, sgit, with two threads: the interface and a file-system watcher. Everything lives inside the repository; snapshots are stored in .git/chronos_db.',
    },
    layers: [
      { name: 'TUI', detail: { es: 'Panel con el estado del repositorio, visor de diferencias con stage por bloque, asistente de Conventional Commits que sugiere el tipo y el alcance, y un modo zen.', en: 'Dashboard with repository status, a diff viewer with per-hunk staging, a Conventional Commits wizard that suggests type and scope, and a zen mode.' }, tech: ['ratatui', 'crossterm', 'tui-textarea'] },
      { name: { es: 'Configuración por capas', en: 'Layered configuration' }, detail: { es: 'Valores por defecto, archivo global en ~/.config y .sgit.toml del proyecto. Los patrones y las extensiones se suman y se deduplican; no se reemplazan.', en: 'Defaults, a global file in ~/.config and the project’s .sgit.toml. Patterns and extensions are merged and deduplicated, never replaced.' }, tech: ['TOML', 'serde'] },
      { name: 'Sentinel', detail: { es: 'Antes de agregar un archivo al índice: binario por extensión o por bytes nulos en el primer KB; entropía de Shannon por encima de 6 bits por byte; y un RegexSet con patrones de claves de AWS, claves RSA y api_key. Los archivos de más de 10 MB no se escanean.', en: 'Before a file is staged: binary by extension or by null bytes in the first KB; Shannon entropy above 6 bits per byte; and a RegexSet with patterns for AWS keys, RSA keys and api_key. Files over 10 MB are not scanned.' }, tech: ['regex'] },
      { name: { es: 'Núcleo Git', en: 'Git core' }, detail: { es: 'Estado, stage, unstage, estadísticas de diferencias y commit con libgit2. El stage por bloque usa git apply --cached.', en: 'Status, stage, unstage, diff stats and commit through libgit2. Per-hunk staging uses git apply --cached.' }, tech: ['git2'] },
      { name: 'Chronos', detail: { es: 'Un hilo con notify detecta creaciones y cambios y guarda cada versión comprimida con zstd en sled: clave ruta:instante más un índice temporal, escritos juntos en un lote atómico.', en: 'A notify thread catches creates and edits and stores each version, zstd-compressed, in sled: a path:timestamp key plus a time index, written together in one atomic batch.' }, tech: ['notify', 'sled', 'zstd'] },
      { name: 'Time Machine', detail: { es: 'Reconstruye el proyecto en un instante dado: para cada archivo toma el snapshot más reciente anterior a ese momento.', en: 'Rebuilds the project at a given moment: for each file it takes the latest snapshot before that time.' } },
    ],
  },
  decisions: [
    { title: { es: 'Bloquear al agregar al índice, no en un hook', en: 'Block at staging time, not in a hook' }, why: { es: 'El archivo con riesgo nunca llega al índice. Un hook pre-commit actúa después y se puede saltar con --no-verify.', en: 'The risky file never reaches the index. A pre-commit hook acts later and can be skipped with --no-verify.' } },
    { title: { es: 'Snapshots en sled + zstd dentro de .git/', en: 'Snapshots in sled + zstd inside .git/' }, why: { es: 'Almacén embebido, sin servidor ni proceso aparte, y fuera del árbol versionado. El precio: la herramienta solo funciona dentro de un repositorio.', en: 'An embedded store, no server or extra process, and outside the versioned tree. The cost: the tool only works inside a repository.' } },
    { title: { es: 'Configuración que suma', en: 'Configuration that adds up' }, why: { es: 'Un .sgit.toml de proyecto agrega patrones, pero no puede apagar por accidente los que vienen por defecto.', en: 'A project .sgit.toml adds patterns, but cannot switch off the defaults by accident.' } },
    { title: { es: 'Entropía calculada a mano', en: 'Hand-written entropy' }, why: { es: 'La fórmula de Shannon cabe en veinte líneas; no justificaba una dependencia más.', en: 'Shannon’s formula fits in twenty lines; it did not justify another dependency.' } },
  ],
  development: [
    { k: { es: 'Autoría', en: 'Authorship' }, v: { es: 'Proyecto personal, de principio a fin', en: 'Personal project, end to end' } },
    { k: { es: 'Fases', en: 'Phases' }, v: { es: 'Noviembre de 2025: núcleo con git2, TUI, Chronos, stage con controles y commit. Febrero de 2026: configuración por capas, línea de tiempo global, visor de diferencias, asistente e instalador', en: 'November 2025: git2 core, TUI, Chronos, checked staging and commit. February 2026: layered config, global timeline, diff viewer, wizard and installer' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: '5 unitarias (3 de entropía, 2 de patrones); sin pruebas de integración ni CI', en: '5 unit tests (3 entropy, 2 patterns); no integration tests and no CI' } },
    { k: { es: 'Distribución', en: 'Distribution' }, v: { es: 'install.sh compila en modo release (LTO, binario sin símbolos) y lo instala en ~/.local/bin', en: 'install.sh builds in release mode (LTO, stripped binary) and installs it in ~/.local/bin' } },
    { k: { es: 'Estado', en: 'Status' }, v: { es: 'Prototipo público en GitHub. El rebase interactivo solo lista los últimos 10 commits', en: 'Public prototype on GitHub. Interactive rebase only lists the last 10 commits' } },
  ],
  lessons: [
    { es: 'La entropía se mide sobre el archivo entero. Una clave escondida en un archivo de texto normal casi nunca sube el promedio por encima de 6 bits por byte: habría que medirla por cadena o por línea.', en: 'Entropy is measured over the whole file. A key hidden in an ordinary text file almost never pushes the average above 6 bits per byte: it should be measured per string or per line.' },
    { es: 'El stage por bloque no pasa por Sentinel: un secreto puede entrar por esa vía. El control tiene que estar en el único camino hacia el índice, no en uno de ellos.', en: 'Per-hunk staging bypasses Sentinel: a secret can get in that way. The check has to sit on the only path to the index, not on one of them.' },
    { es: 'Los patrones exigen formas concretas, como aws_access_key_id = …; con otro nombre de variable, el secreto pasa. Sin pruebas de integración no sé cuántos se escapan.', en: 'The patterns require specific shapes, such as aws_access_key_id = …; under another variable name, the secret gets through. Without integration tests I cannot tell how many slip by.' },
  ],
};

export default detail;
