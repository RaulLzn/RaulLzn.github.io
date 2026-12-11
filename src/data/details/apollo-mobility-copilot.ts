import type { ProjectDetail } from '../details';

const detail: ProjectDetail = {
  problem: {
    es: 'Un operador de tráfico no necesita que le digan que hay carros: necesita saber a qué situación pasada se parece la escena actual y si vale la pena mirarla ya. Teníamos un día de hackathon, sin series históricas etiquetadas ni tiempo para entrenar un modelo propio.',
    en: 'A traffic operator does not need to be told there are cars: they need to know which past situation the current scene resembles and whether it deserves a look right now. We had one hackathon day, with no labelled historical series and no time to train a model of our own.',
  },
  metrics: [
    { v: '548', l: { es: 'imágenes aéreas en la memoria de la demo (VisDrone)', en: 'aerial images in the demo memory (VisDrone)' } },
    { v: '4', l: { es: 'estados operativos, de flujo normal a congestión crítica', en: 'operating states, from normal flow to critical congestion' } },
    { v: '79/269', l: { es: 'cuadros con alerta en un video de autopista (29 %)', en: 'frames flagged in a highway video (29%)' } },
    { v: '6 GB', l: { es: 'de VRAM: todo corrió en una sola GPU', en: 'of VRAM: everything ran on a single GPU' } },
  ],
  architecture: {
    intro: {
      es: 'FiftyOne es el cerebro, no solo el visor: guarda las escenas, sus embeddings y sus estados, y desde su propia app el operador lanza el análisis. Cada modelo hace una sola cosa.',
      en: 'FiftyOne is the brain, not just the viewer: it stores the scenes, their embeddings and their states, and the operator launches the analysis from its own app. Each model does one thing.',
    },
    layers: [
      { name: 'Plugin @apollo/visual-triage', detail: { es: 'Cuatro operadores dentro de la app de FiftyOne: etiquetar estados, crear vistas, evaluar una escena y correr el triage. Las vistas guardadas son la cola de revisión humana.', en: 'Four operators inside the FiftyOne app: label states, create views, evaluate a scene and run triage. Saved views are the human review queue.' }, tech: ['FiftyOne'] },
      { name: { es: 'Agente de consenso', en: 'Consensus agent' }, detail: { es: 'Toma 60 candidatas por similitud CLIP, las reordena con 60 % de similitud visual y 40 % de cercanía en densidad, y vota entre las 15 mejores. La confianza es la fracción de vecinas que coincide.', en: 'Takes 60 candidates by CLIP similarity, re-ranks them with 60% visual similarity and 40% density closeness, and votes among the top 15. Confidence is the fraction of neighbours that agree.' }, tech: ['Python'] },
      { name: { es: 'Explicación', en: 'Explanation' }, detail: { es: 'Moondream describe en lenguaje natural qué preocupa de la escena, pero solo en cuadros de riesgo o de baja confianza.', en: 'Moondream describes in plain language what is worrying about the scene, but only on risk or low-confidence frames.' }, tech: ['Moondream2', 'transformers'] },
      { name: { es: 'Memoria visual', en: 'Visual memory' }, detail: { es: 'Un embedding CLIP por escena; FiftyOne Brain construye el índice de similitud y el mapa 2D para explorar la memoria.', en: 'One CLIP embedding per scene; FiftyOne Brain builds the similarity index and the 2D map to explore the memory.' }, tech: ['CLIP', 'FiftyOne Brain'] },
      { name: { es: 'Densidad y estados', en: 'Density and states' }, detail: { es: 'YOLO11 cuenta vehículos. Los cortes entre estados son los percentiles 40, 70 y 90 del propio dataset, así no dependen de la altura de la cámara.', en: 'YOLO11 counts vehicles. The cuts between states are the 40th, 70th and 90th percentiles of the dataset itself, so they do not depend on camera height.' }, tech: ['YOLO11', 'PyTorch', 'CUDA'] },
      { name: { es: 'Datos', en: 'Data' }, detail: { es: 'Dataset de FiftyOne con imágenes de VisDrone o cuadros extraídos de video.', en: 'A FiftyOne dataset with VisDrone images or frames extracted from video.' }, tech: ['FiftyOne', 'VisDrone'] },
    ],
  },
  decisions: [
    { title: { es: 'Memoria visual en vez de pronóstico', en: 'Visual memory instead of forecasting' }, why: { es: 'Pronosticar de verdad exigía series temporales etiquetadas y entrenamiento, algo irreal en un día. Recuperar escenas parecidas sí se podía demostrar y defender.', en: 'Real forecasting required labelled time series and training, which was unrealistic in one day. Retrieving similar scenes could actually be demonstrated and defended.' } },
    { title: { es: 'Estados sembrados por densidad, no por CLIP', en: 'States seeded by density, not by CLIP' }, why: { es: 'Lo comprobamos: la clasificación zero-shot de CLIP no distingue densidad en vista aérea. CLIP quedó solo para la similitud.', en: 'We checked: CLIP zero-shot classification cannot tell density apart in aerial views. CLIP was kept for similarity only.' } },
    { title: { es: 'Reordenar con densidad', en: 'Re-rank with density' }, why: { es: 'Con CLIP puro el consenso entre vecinas era ruidoso. Sumar la cercanía en densidad lo subió y evitó falsas alarmas en escenas vacías. Si no hay conteo, vuelve a CLIP puro.', en: 'With CLIP alone, agreement among neighbours was noisy. Adding density closeness raised it and avoided false alarms on empty scenes. Without a count, it falls back to CLIP alone.' } },
    { title: { es: 'Detección y lenguaje en pasos separados', en: 'Detection and language in separate steps' }, why: { es: 'YOLO y Moondream no caben juntos en 6 GB de VRAM, así que corren en procesos distintos.', en: 'YOLO and Moondream do not fit together in 6 GB of VRAM, so they run in separate processes.' } },
    { title: { es: 'Señales tempranas, no predicciones', en: 'Early signals, not predictions' }, why: { es: 'El sistema dice que una escena se parece a estados críticos; no afirma que vaya a haber trancón. Prometer más habría sido falso.', en: 'The system says a scene resembles critical states; it does not claim a jam will happen. Promising more would have been false.' } },
  ],
  development: [
    { k: { es: 'Equipo', en: 'Team' }, v: { es: 'Cuatro personas en un hackathon de un día; 21 de los 30 commits son míos', en: 'Four people in a one-day hackathon; 21 of the 30 commits are mine' } },
    { k: { es: 'Mi parte', en: 'My part' }, v: { es: 'El núcleo de memoria visual (CLIP, Brain y Moondream), el plugin de FiftyOne, la predicción de escenas nuevas, las demos de video y la coordinación de tareas', en: 'The visual memory core (CLIP, Brain and Moondream), the FiftyOne plugin, new-scene prediction, the video demos and task coordination' } },
    { k: { es: 'Coordinación', en: 'Coordination' }, v: { es: 'Un tasks.json como contrato: cada tarea con responsable, verificación y estado', en: 'A tasks.json as the contract: each task with an owner, a check and a status' } },
    { k: { es: 'Pruebas', en: 'Tests' }, v: { es: 'Sin suite automatizada: un smoke test del entorno y validación de cada paso en la app de FiftyOne', en: 'No automated suite: an environment smoke test and checking each step in the FiftyOne app' } },
    { k: { es: 'Entorno', en: 'Environment' }, v: { es: 'Python 3.12 (FiftyOne no soporta 3.14) y transformers fijado en 4.46.3, porque la 5.x rompe Moondream2', en: 'Python 3.12 (FiftyOne does not support 3.14) and transformers pinned to 4.46.3, because 5.x breaks Moondream2' } },
  ],
  lessons: [
    { es: 'Medir antes de asumir nos ahorró una demo engañosa: si hubiéramos confiado en CLIP para etiquetar densidad, el consenso se habría apoyado en etiquetas malas.', en: 'Measuring before assuming saved us from a misleading demo: had we trusted CLIP to label density, the consensus would have rested on bad labels.' },
    { es: 'Quedaron sin correr en GPU dos operadores (zonas de riesgo y envío a anotación) y el modo de video en vivo con memoria.', en: 'Two operators (risk zones and send-to-annotation) and the live video mode with memory were never run on GPU.' },
  ],
};

export default detail;
