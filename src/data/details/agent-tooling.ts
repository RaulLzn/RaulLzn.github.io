import type { ProjectDetail } from '../details';

const m = (p: string) => `media/agent-tooling/${p}`;

const detail: ProjectDetail = {
  problem: {
    es: 'Trabajo con varios agentes de código a la vez: Claude Code, Codex, omp, Gemini/Antigravity y Hermes. Eso obliga a vigilar terminales para saber cuál terminó o está esperando un permiso, el contexto de un agente no le llega al otro, y las reuniones y la voz quedan por fuera. Son cuatro herramientas pequeñas, una para cada hueco.',
    en: 'I work with several coding agents at once: Claude Code, Codex, omp, Gemini/Antigravity and Hermes. That means watching terminals to see which one finished or is waiting for a permission, one agent’s context never reaches another, and meetings and voice are left out. These are four small tools, one for each gap.',
  },
  metrics: [
    { v: '24', l: { es: 'herramientas MCP sobre el vault de Obsidian', en: 'MCP tools over the Obsidian vault' } },
    { v: '7.332', l: { es: 'líneas de AgentHub (GJS, Python y pruebas)', en: 'lines in AgentHub (GJS, Python and tests)' } },
    { v: '0,99 s', l: { es: 'para transcribir 4,78 s de voz en español, en GPU local', en: 'to transcribe 4.78 s of Spanish speech on a local GPU' } },
    { v: '2,3 GiB', l: { es: 'de VRAM para el modelo de voz, de 6 GiB disponibles', en: 'of VRAM for the speech model, out of 6 GiB' } },
  ],
  architecture: {
    intro: {
      es: 'No es un sistema único sino varias piezas que se apoyan en lo mismo: el estado que los agentes dejan en disco, un vault de Markdown como memoria y transcripción local en GPU.',
      en: 'Not a single system but several pieces built on the same ground: the state agents leave on disk, a Markdown vault as memory and local GPU transcription.',
    },
    layers: [
      { name: { es: 'AgentHub · barra de GNOME', en: 'AgentHub · GNOME bar' }, detail: { es: 'Muestra todas las sesiones en la barra, avisa con una animación cuando un agente termina o espera, responde permisos y abre chats sin terminal.', en: 'Shows every session in the top bar, alerts with an animation when an agent finishes or is waiting, answers permission prompts and opens chats without a terminal.' }, tech: ['GJS', 'GNOME Shell 50'] },
      { name: 'collector.py', detail: { es: 'Lee lo que cada agente deja en disco y publica fotos del estado en JSON. Es la única vía para actuar hacia fuera: responder, lanzar un agente o chatear. Un hook de Claude Code publica los permisos pendientes.', en: 'Reads what each agent leaves on disk and publishes JSON snapshots of the state. It is the only way to act outward: answer, launch an agent or chat. A Claude Code hook publishes pending permission requests.' }, tech: ['Python', 'Claude Code hooks'] },
      { name: { es: 'obsidian-mcp · memoria compartida', en: 'obsidian-mcp · shared memory' }, detail: { es: 'Servidor MCP, por stdio o Streamable HTTP, sobre la API REST local de Obsidian. Incluye lectura y escritura por lotes, edición por sección, búsqueda, contexto de proyecto y un tope de caracteres por respuesta para no gastar tokens.', en: 'An MCP server, over stdio or Streamable HTTP, on top of Obsidian’s local REST API. It offers batch reads and writes, per-section edits, search, project context and a character cap per response to save tokens.' }, tech: ['TypeScript', 'MCP SDK', 'zod'] },
      { name: { es: 'meet-tasks · de reunión a tareas', en: 'meet-tasks · meetings to tasks' }, detail: { es: 'WhisperLocal transcribe la grabación. Un mosaico de miniaturas por cambio de escena da la vista general, y el agente pide frames de un rango solo cuando el audio no basta. Cada tarea queda marcada como «confirmado visualmente» o «solo audio».', en: 'WhisperLocal transcribes the recording. A thumbnail mosaic per scene change gives the overview, and the agent requests frames from a time range only when the audio is not enough. Each task is tagged “visually confirmed” or “audio only”.' }, tech: ['faster-whisper', 'ffmpeg', 'Python'] },
      { name: { es: 'NovaVoice · asistente de voz local', en: 'NovaVoice · local voice assistant' }, detail: { es: 'Con «Hey Nova», openWakeWord y Silero VAD en CPU detectan la orden; faster-whisper turbo transcribe en GPU con un worker que se crea al despertar y muere tras 60 s sin uso; Claude Code responde por turno y Piper lo dice en voz alta.', en: 'On “Hey Nova”, openWakeWord and Silero VAD on CPU detect the request; faster-whisper turbo transcribes on GPU with a worker spawned on wake and killed after 60 s idle; Claude Code answers each turn and Piper speaks it.' }, tech: ['openWakeWord', 'Silero VAD', 'faster-whisper', 'Piper'] },
      { name: { es: 'Sistema', en: 'System' }, detail: { es: 'Servicios systemd de usuario, captura y reproducción con PipeWire, sockets Unix con permisos 0600 y nada de audio en disco.', en: 'systemd user services, PipeWire capture and playback, Unix sockets with 0600 permissions and no audio on disk.' }, tech: ['systemd', 'PipeWire'] },
    ],
  },
  diagrams: [
    { src: m('arq-novavoice-arquitectura.webp'), alt: { es: 'NovaVoice: procesos, sockets y la ruta del audio, con costos medidos', en: 'NovaVoice: processes, sockets and the audio path, with measured costs' } },
    { src: m('arq-novavoice-estados.webp'), alt: { es: 'NovaVoice: los once estados del daemon', en: 'NovaVoice: the daemon’s eleven states' } },
    { src: m('arq-novavoice-turno.webp'), alt: { es: 'NovaVoice: secuencia de un turno de conversación', en: 'NovaVoice: sequence of one conversation turn' } },
  ],
  decisions: [
    { title: { es: 'Un solo punto de salida para los efectos', en: 'A single exit point for side effects' }, why: { es: 'Toda acción hacia fuera pasa por collector.py y por un único método de la extensión. Así las pruebas en un GNOME Shell sin pantalla pueden anularlas todas.', en: 'Every outward action goes through collector.py and a single method in the extension. That lets tests in a headless GNOME Shell stub them all out.' } },
    { title: { es: 'Avisar solo con dos fotos seguidas', en: 'Alert only after two snapshots in a row' }, why: { es: '«Listo» o «te espera» exigen dos lecturas iguales, para no avisar por un parpadeo; «trabajando» se cree al instante.', en: '“Done” or “waiting for you” need two matching reads so a flicker never triggers an alert; “working” is trusted immediately.' } },
    { title: { es: 'Obsidian como memoria, no Notion', en: 'Obsidian as memory, not Notion' }, why: { es: 'Archivos Markdown locales, sin límites de peticiones de una API externa ni costo mensual. Los servidores MCP que existían se quedaban cortos para trabajar por lotes.', en: 'Local Markdown files, no external API rate limits and no monthly fee. Existing MCP servers fell short for batch work.' } },
    { title: { es: 'El agente decide cuándo mirar la pantalla', en: 'The agent decides when to look at the screen' }, why: { es: 'Se descartó marcar de antemano con expresiones regulares porque daba falsos positivos. A cambio, cada tarea declara de dónde sale su evidencia.', en: 'Pre-tagging with regular expressions was dropped because of false positives. In exchange, every task states where its evidence comes from.' } },
    { title: { es: 'Voz half-duplex y fail-closed', en: 'Half-duplex, fail-closed voice' }, why: { es: 'Si falla la transcripción o el agente, NovaVoice lo dice en voz alta y no ejecuta nada. Sin interrupciones mientras habla: es más simple y más predecible.', en: 'If transcription or the agent fails, NovaVoice says so out loud and does nothing. No barge-in while it speaks: simpler and more predictable.' } },
  ],
  development: [
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: 'AgentHub: 28 pruebas en Python que pasan y un driver de unas 40 comprobaciones en un GNOME Shell sin pantalla. meet-tasks: 17/17. NovaVoice: 158 funciones de prueba', en: 'AgentHub: 28 passing Python tests and a driver with about 40 checks in a headless GNOME Shell. meet-tasks: 17/17. NovaVoice: 158 test functions' } },
    { k: { es: 'Validación real', en: 'Real-world check' }, v: { es: 'meet-tasks se probó de punta a punta sobre una reunión real de Google Meet', en: 'meet-tasks was tested end to end on a real Google Meet recording' } },
    { k: { es: 'Historial', en: 'History' }, v: { es: 'AgentHub va por la versión 8 de la extensión; NovaVoice suma 35 commits y WhisperLocal 7', en: 'AgentHub is on version 8 of the extension; NovaVoice has 35 commits and WhisperLocal 7' } },
    { k: { es: 'Distribución', en: 'Distribution' }, v: { es: 'Herramientas personales: meet-tasks es una skill compartida por Claude, Codex y Gemini; AgentHub, obsidian-mcp y NovaVoice no tienen repositorio público', en: 'Personal tools: meet-tasks is a skill shared by Claude, Codex and Gemini; AgentHub, obsidian-mcp and NovaVoice have no public repository' } },
  ],
  lessons: [
    { es: 'GNOME Shell no recibe el contenido de un arrastre externo: adjuntar archivos al chat necesitó una ventana GTK auxiliar.', en: 'GNOME Shell cannot receive the contents of an external drag: attaching files to the chat needed a helper GTK window.' },
    { es: '«Permitir» o «Denegar» no contesta una pregunta. Las preguntas del agente tuvieron que salir del flujo de permisos y mostrarse como «te espera», con su texto.', en: '“Allow” or “Deny” cannot answer a question. The agent’s questions had to leave the permission flow and show up as “waiting for you”, with their text.' },
  ],
};

export default detail;
