import type { L } from '../i18n';
import type { ChartData } from './chart';

const m = (p: string) => `media/labs/${p}`;

export type Lab = {
  slug: string;
  title: L;
  kicker: L;
  tagline: L;
  role: L;
  tone: 'accent' | 'sky' | 'gold' | 'rose';
  question: L;
  hero: { v: string; l: L }[];
  setup: { k: L; v: L }[];
  method: L[];
  charts: ChartData[];
  table?: { caption: L; head: L[]; rows: string[][] };
  breakdown?: { title: L; items: { label: string; value: number; n: string }[] };
  findings: { title: L; body: L }[];
  limits: L[];
  figures: { src: string; alt: L; wide?: boolean }[];
  embeds?: { src: string; title: L; detail: L; poster: string }[];
  stack: string[];
  related?: { slug: string; label: L };
  /** Gráfica pequeña para la tarjeta de la portada */
  teaser: ChartData;
};

export const labs: Lab[] = [
  {
    slug: 'kmeans-mpi-medellin',
    title: { es: 'K-means con MPI: 6 centros de despacho para Medellín', en: 'K-means on MPI: 6 dispatch centres for Medellín' },
    kicker: { es: 'Sistemas Distribuidos · UPB · oct. 2026', en: 'Distributed Systems · UPB · Oct 2026' },
    tagline: {
      es: 'Un millón de pedidos a domicilio, 6 máquinas virtuales y 120 corridas para responder una pregunta incómoda: ¿cuándo compensa de verdad paralelizar?',
      en: 'One million home deliveries, 6 virtual machines and 120 runs to answer an uncomfortable question: when does parallelising actually pay off?',
    },
    role: { es: 'Código, benchmark y análisis · proyecto de un equipo de 6', en: 'Code, benchmark and analysis · team project of 6' },
    tone: 'accent',
    question: {
      es: 'Una empresa de domicilios recibe un millón de pedidos repartidos por el Valle de Aburrá y quiere abrir 6 centros de despacho para que cada pedido quede lo más cerca posible de uno. K-means resuelve la ubicación. La pregunta de investigación es otra: en un clúster MPI de 6 máquinas sobre la red del laboratorio, ¿a partir de qué tamaño de problema repartir el trabajo deja de ser más lento que hacerlo en una sola máquina?',
      en: 'A delivery company receives one million orders across the Aburrá Valley and wants to open 6 dispatch centres so every order is as close as possible to one. K-means solves the placement. The research question is a different one: on a 6-machine MPI cluster over the lab network, from what problem size does splitting the work stop being slower than running it on a single machine?',
    },
    hero: [
      { v: '1,42×', l: { es: 'mejor aceleración (2 M pedidos, 6 procesos)', en: 'best speedup (2 M orders, 6 processes)' } },
      { v: '0,24×', l: { es: 'con 100 mil pedidos: 4 veces más lento', en: 'with 100 k orders: 4× slower' } },
      { v: '120', l: { es: 'corridas medidas', en: 'measured runs' } },
      { v: '< 7 %', l: { es: 'del tiempo total es cálculo', en: 'of total time is computation' } },
    ],
    setup: [
      { k: { es: 'Nodos', en: 'Nodes' }, v: { es: '6 máquinas virtuales Ubuntu de 1 vCPU, una en cada PC del laboratorio', en: '6 Ubuntu VMs with 1 vCPU, one on each lab PC' } },
      { k: { es: 'Virtualización', en: 'Virtualisation' }, v: { es: 'VirtualBox sobre los PC Windows del laboratorio (con 2 vCPU aparecían bloqueos del núcleo)', en: 'VirtualBox on the lab’s Windows PCs (2 vCPUs caused kernel lockups)' } },
      { k: { es: 'Programa', en: 'Program' }, v: { es: 'C con Open MPI: MPI_Scatterv una sola vez, MPI_Allreduce de sumas parciales en cada iteración y MPI_Gatherv al final', en: 'C with Open MPI: a single MPI_Scatterv, MPI_Allreduce of partial sums every iteration and MPI_Gatherv at the end' } },
      { k: { es: 'Datos', en: 'Data' }, v: { es: 'Pedidos sintéticos sobre 12 zonas reales (Centro, Laureles, El Poblado, Belén, Robledo, Envigado, Itagüí, Bello…), en km desde el Parque Berrío', en: 'Synthetic orders over 12 real areas (Centro, Laureles, El Poblado, Belén, Robledo, Envigado, Itagüí, Bello…), in km from Parque Berrío' } },
      { k: { es: 'Orquestación', en: 'Orchestration' }, v: { es: 'Lanzado como trabajo MPI desde el portal del proyecto (Compute → RMI → coordinador MPI); el resultado se publica en File + Sync', en: 'Launched as an MPI job from the project portal (Compute → RMI → MPI coordinator); results are published to File + Sync' } },
    ],
    method: [
      { es: '4 tamaños de problema (100 mil, 500 mil, 1 millón y 2 millones de pedidos) × 1 a 6 procesos × 5 repeticiones = 120 corridas. k = 6, semilla fija 42.', en: '4 problem sizes (100 k, 500 k, 1 M and 2 M orders) × 1–6 processes × 5 repetitions = 120 runs. k = 6, fixed seed 42.' },
      { es: 'Dos relojes: tiempo de cálculo (MPI_Wtime alrededor de las iteraciones) y tiempo total (arranque de mpirun por SSH, lectura del CSV, reparto y escritura).', en: 'Two clocks: compute time (MPI_Wtime around the iterations) and total time (mpirun start-up over SSH, CSV read, distribution and write).' },
      { es: 'Aceleración = t(1) / t(p) y eficiencia = aceleración / p, con desviación estándar por punto.', en: 'Speedup = t(1) / t(p) and efficiency = speedup / p, with standard deviation per point.' },
      { es: 'Verificación de corrección: la inercia final es idéntica con 1, 2, 3, 4, 5 y 6 procesos en cada tamaño.', en: 'Correctness check: final inertia is identical with 1, 2, 3, 4, 5 and 6 processes at every size.' },
    ],
    charts: [
      {
        title: { es: 'Aceleración del cálculo frente a 1 proceso, por tamaño del problema', en: 'Compute speedup versus 1 process, by problem size' },
        x: { es: 'Procesos MPI (uno por VM)', en: 'MPI processes (one per VM)' },
        y: { es: 'Aceleración (×)', en: 'Speedup (×)' },
        baseline: 1, yMax: 1.6, decimals: 2,
        series: [
          { name: '2 M', tone: 'accent', points: [[1, 1], [2, 0.78], [3, 1.0], [4, 1.09], [5, 1.21], [6, 1.42]] },
          { name: '1 M', tone: 'sky', points: [[1, 1], [2, 0.57], [3, 0.83], [4, 0.92], [5, 1.02], [6, 1.07]] },
          { name: '500 k', tone: 'gold', points: [[1, 1], [2, 0.49], [3, 0.68], [4, 0.63], [5, 0.75], [6, 0.78]] },
          { name: '100 k', tone: 'rose', points: [[1, 1], [2, 0.39], [3, 0.29], [4, 0.33], [5, 0.25], [6, 0.24]] },
        ],
        note: { es: 'Por encima de la línea punteada, repartir es más rápido que una sola máquina; por debajo, más lento. 5 repeticiones por punto.', en: 'Above the dotted line, splitting beats a single machine; below it, it is slower. 5 repetitions per point.' },
      },
      {
        title: { es: 'Con 2 millones de pedidos: tiempo total frente a tiempo de cálculo', en: 'With 2 million orders: total time versus compute time' },
        x: { es: 'Procesos MPI', en: 'MPI processes' },
        y: { es: 'Segundos', en: 'Seconds' },
        yMax: 7, unit: ' s', decimals: 2,
        series: [
          { name: { es: 'Total', en: 'Total' }, tone: 'gold', points: [[1, 3.41], [2, 4.96], [3, 5.58], [4, 5.78], [5, 6.07], [6, 6.03]] },
          { name: { es: 'Cálculo', en: 'Compute' }, tone: 'accent', points: [[1, 0.569], [2, 0.726], [3, 0.567], [4, 0.52], [5, 0.471], [6, 0.402]] },
        ],
        note: { es: 'El cálculo baja, pero el total sube: arrancar mpirun por SSH, leer el CSV y repartir desde el proceso 0 cuesta más que lo que se ahorra.', en: 'Compute goes down but total goes up: starting mpirun over SSH, reading the CSV and scattering from rank 0 costs more than what is saved.' },
      },
    ],
    table: {
      caption: { es: '2 millones de pedidos · medias de 5 corridas', en: '2 million orders · mean of 5 runs' },
      head: [{ es: 'Procesos', en: 'Processes' }, { es: 'Cálculo (s)', en: 'Compute (s)' }, { es: 'Total (s)', en: 'Total (s)' }, { es: 'Aceleración', en: 'Speedup' }, { es: 'Eficiencia', en: 'Efficiency' }],
      rows: [['1', '0,569', '3,41', '1,00×', '100 %'], ['2', '0,726', '4,96', '0,78×', '39 %'], ['3', '0,567', '5,58', '1,00×', '33 %'], ['4', '0,520', '5,78', '1,09×', '27 %'], ['5', '0,471', '6,07', '1,21×', '24 %'], ['6', '0,402', '6,03', '1,42×', '24 %']],
    },
    breakdown: {
      title: { es: 'La solución con 1 millón de pedidos (33 iteraciones, 0,213 s de cálculo con 6 procesos)', en: 'The solution with 1 million orders (33 iterations, 0.213 s of compute with 6 processes)' },
      items: [
        { label: 'Centro · Aranjuez · Manrique · Buenos Aires', value: 30, n: '300.404' },
        { label: 'Sur · Itagüí · Envigado · Sabaneta', value: 19, n: '194.362' },
        { label: 'Laureles · Belén', value: 19, n: '192.587' },
        { label: 'El Poblado', value: 13, n: '134.787' },
        { label: 'Bello', value: 9, n: '90.856' },
        { label: 'Robledo', value: 9, n: '87.004' },
      ],
    },
    findings: [
      { title: { es: 'El resultado no cambia; el tiempo sí', en: 'The answer does not change; the time does' }, body: { es: 'La inercia es idéntica con 1 a 6 procesos en todos los tamaños: paralelizar no altera la solución, solo cuánto tarda.', en: 'Inertia is identical with 1 to 6 processes at every size: parallelising does not change the solution, only how long it takes.' } },
      { title: { es: 'Con pocos datos, gana la red', en: 'With little data, the network wins' }, body: { es: 'Con 100 mil pedidos y 6 procesos el cálculo va a 0,24×: cuatro veces más lento. Y con 2 procesos siempre empeora: es el primer salto a la red.', en: 'With 100 k orders and 6 processes compute runs at 0.24×: four times slower. And 2 processes always make it worse: it is the first hop onto the network.' } },
      { title: { es: 'Desde un millón de pedidos, compensa', en: 'From one million orders, it pays off' }, body: { es: 'Con 1 millón, 5 y 6 procesos superan a uno solo (1,07×); con 2 millones se llega a 1,42×.', en: 'With 1 million, 5 and 6 processes beat a single one (1.07×); with 2 million it reaches 1.42×.' } },
      { title: { es: 'El cuello de botella no es la CPU', en: 'The bottleneck is not the CPU' }, body: { es: 'Con 2 millones y 6 procesos, el cálculo son 0,40 s de 6,03 s. Es la ley de Amdahl en la práctica, y fue el argumento para separar en la arquitectura del proyecto el cómputo HPC (MPI) del Grid (HTC).', en: 'With 2 million and 6 processes, compute is 0.40 s out of 6.03 s. It is Amdahl’s law in practice, and it was the argument for separating HPC (MPI) from Grid (HTC) in the project architecture.' } },
    ],
    limits: [
      { es: 'Pedidos sintéticos: las zonas son reales, los pedidos no.', en: 'Synthetic orders: the areas are real, the orders are not.' },
      { es: 'Máquinas virtuales de 1 vCPU sobre la red del laboratorio, sin red de baja latencia.', en: '1-vCPU virtual machines on the lab network, without a low-latency interconnect.' },
      { es: 'Máximo 2 millones de pedidos: las corridas con 5 millones se descartaron.', en: 'Up to 2 million orders: runs with 5 million were discarded.' },
      { es: 'Trabajo futuro: MPI-IO para leer en paralelo, un mpirun persistente y más núcleos por nodo.', en: 'Future work: MPI-IO for parallel reads, a persistent mpirun and more cores per node.' },
    ],
    figures: [
      { src: m('medellin/problema.webp'), alt: { es: 'El problema: dónde abrir 6 centros de despacho', en: 'The problem: where to open 6 dispatch centres' } },
      { src: m('medellin/como-funciona.webp'), alt: { es: 'Cómo funciona K-means, con una corrida real', en: 'How K-means works, from a real run' } },
      { src: m('medellin/reparto-mpi.webp'), alt: { es: 'Cómo se reparte el trabajo entre las 6 máquinas', en: 'How the work is split across the 6 machines' } },
      { src: m('medellin/solucion.webp'), alt: { es: 'La solución: 6 centros de despacho', en: 'The solution: 6 dispatch centres' } },
      { src: m('medellin/aceleracion.webp'), alt: { es: 'Aceleración por tamaño del problema', en: 'Speedup by problem size' } },
      { src: m('medellin/tiempo-desglosado.webp'), alt: { es: 'El reparto de los datos pesa más que el cálculo', en: 'Data distribution weighs more than compute' } },
      { src: m('medellin/secuencia-uml.webp'), alt: { es: 'Diagrama de secuencia UML del trabajo MPI en la plataforma', en: 'UML sequence diagram of the MPI job on the platform' }, wide: true },
    ],
    stack: ['C', 'Open MPI', 'Python', 'Java RMI', 'VirtualBox', 'Ubuntu', 'Matplotlib'],
    related: { slug: 'upb-cientifica', label: { es: 'Es el caso de estudio de UPB Científica, la plataforma distribuida del proyecto final', en: 'It is the case study of UPB Científica, the final project’s distributed platform' } },
    teaser: {
      title: { es: 'Aceleración por tamaño', en: 'Speedup by size' }, x: { es: 'Procesos', en: 'Processes' }, y: { es: '×', en: '×' }, baseline: 1, yMax: 1.6,
      series: [
        { name: '2 M', tone: 'accent', points: [[1, 1], [2, 0.78], [3, 1.0], [4, 1.09], [5, 1.21], [6, 1.42]] },
        { name: '100 k', tone: 'rose', points: [[1, 1], [2, 0.39], [3, 0.29], [4, 0.33], [5, 0.25], [6, 0.24]] },
      ],
    },
  },
  {
    slug: 'apple-xgrid',
    title: { es: 'Apple Xgrid, resucitado', en: 'Apple Xgrid, resurrected' },
    kicker: { es: 'Sistemas Distribuidos · UPB · sep. 2026', en: 'Distributed Systems · UPB · Sep 2026' },
    tagline: {
      es: 'Volví a poner en marcha el grid que Apple retiró en 2012 —un Mac de 2012 arrancado desde USB y 4 agentes Debian con un agente Java de 2006 parcheado— y medí cuánto cobra su middleware con dos cargas opuestas.',
      en: 'I brought back the grid Apple retired in 2012 — a 2012 Mac booted from USB and 4 Debian agents running a patched 2006 Java agent — and measured what its middleware charges with two opposite workloads.',
    },
    role: { es: 'Trabajo en pareja: montaje del grid, parche del agente, mediciones y visores', en: 'Pair project: grid setup, agent patch, measurements and viewers' },
    tone: 'sky',
    question: {
      es: '¿Qué tan buen sistema distribuido es Xgrid? Lo puse a prueba con dos cargas extremas: BBP, que calcula dígitos de π en tareas independientes (el caso ideal para un grid), y k-means, un algoritmo iterativo donde cada vuelta depende de la anterior.',
      en: 'How good a distributed system is Xgrid? I tested it with two extreme workloads: BBP, which computes digits of π in independent tasks (the ideal grid case), and k-means, an iterative algorithm where each round depends on the previous one.',
    },
    hero: [
      { v: '3,45×', l: { es: 'aceleración con BBP y 4 agentes', en: 'speedup with BBP and 4 agents' } },
      { v: '2,4 %', l: { es: 'precio del middleware con BBP', en: 'middleware cost with BBP' } },
      { v: '+83,4 %', l: { es: 'precio del middleware con k-means', en: 'middleware cost with k-means' } },
      { v: '3,7 s', l: { es: 'peaje fijo por iteración', en: 'fixed toll per iteration' } },
    ],
    setup: [
      { k: { es: 'Controlador', en: 'Controller' }, v: { es: 'MacBook Pro de 2012 con OS X 10.8.5 arrancado desde USB: xgridcontrollerd y su base SQLite', en: '2012 MacBook Pro with OS X 10.8.5 booted from USB: xgridcontrollerd and its SQLite store' } },
      { k: { es: 'Cliente', en: 'Client' }, v: { es: 'Propio, en Python 2.7 con PyObjC, porque 10.8 ya no trae el comando xgrid', en: 'Custom, in Python 2.7 with PyObjC, because 10.8 no longer ships the xgrid command' } },
      { k: { es: 'Agentes', en: 'Agents' }, v: { es: '4 máquinas virtuales Debian 13 en libvirt/KVM, 1 vCPU anclada a núcleos físicos distintos, con un agente Java comunitario de 2006 parcheado', en: '4 Debian 13 VMs on libvirt/KVM, 1 vCPU pinned to distinct physical cores, running a patched 2006 community Java agent' } },
      { k: { es: 'Red', en: 'Network' }, v: { es: 'LAN WiFi entre el Mac y el anfitrión; protocolo BEEP (RFC 3080) sobre TCP 4111', en: 'WiFi LAN between the Mac and the host; BEEP protocol (RFC 3080) over TCP 4111' } },
      { k: { es: 'Controles', en: 'Controls' }, v: { es: 'vCPU ancladas, histórico del controlador purgado, governor performance y relojes sincronizados con NTP a menos de 1,5 ms', en: 'Pinned vCPUs, controller history purged, performance governor and clocks synced via NTP within 1.5 ms' } },
    ],
    method: [
      { es: 'BBP: 12 tareas desde el dígito 3.000.000 de π (~7,2 s cada una), con 1 a 4 agentes y 10 repeticiones: 80 corridas verificadas por solapamiento. Referencia secuencial: 85,60 s.', en: 'BBP: 12 tasks from digit 3,000,000 of π (~7.2 s each), 1–4 agents and 10 repetitions: 80 runs verified by overlap. Sequential reference: 85.60 s.' },
      { es: 'k-means: 1 millón de puntos en 4 dimensiones, k = 32, 12 fragmentos y 10 iteraciones fijas; 15 corridas y 120 iteraciones desglosadas una a una.', en: 'k-means: 1 million 4-D points, k = 32, 12 fragments and 10 fixed iterations; 15 runs and 120 iterations broken down one by one.' },
      { es: 'Tanda de control sin turbo (16 corridas) para separar el efecto de la frecuencia del procesador del efecto del middleware.', en: 'A turbo-off control batch (16 runs) to separate CPU frequency effects from middleware effects.' },
      { es: 'Captura de 10.279 tramas BEEP reales para reconstruir una ejecución completa y ver dónde se va el tiempo.', en: 'Capture of 10,279 real BEEP frames to rebuild a full run and see where the time goes.' },
    ],
    charts: [
      {
        title: { es: 'Aceleración frente al número de agentes', en: 'Speedup versus number of agents' },
        x: { es: 'Agentes', en: 'Agents' }, y: { es: 'Aceleración (×)', en: 'Speedup (×)' }, ideal: true, yMax: 4.2,
        series: [
          { name: 'BBP (π)', tone: 'sky', points: [[1, 0.97], [2, 1.9], [3, 2.78], [4, 3.45]] },
          { name: 'k-means', tone: 'rose', points: [[1, 1], [2, 1.54], [3, 1.74], [4, 1.97]] },
        ],
        note: { es: 'Medianas de 10 repeticiones (BBP) y de las corridas de k-means. BBP se compara con la versión secuencial sin grid.', en: 'Medians of 10 repetitions (BBP) and of the k-means runs. BBP is compared against the sequential, grid-less version.' },
      },
      {
        title: { es: 'Eficiencia: cuánto rinde cada agente', en: 'Efficiency: how much each agent delivers' },
        x: { es: 'Agentes', en: 'Agents' }, y: { es: 'Eficiencia (%)', en: 'Efficiency (%)' }, yMin: 40, yMax: 102, unit: ' %', decimals: 1,
        series: [
          { name: 'BBP (π)', tone: 'sky', points: [[1, 97.2], [2, 94.9], [3, 92.6], [4, 86.3]] },
          { name: 'k-means', tone: 'rose', points: [[1, 100], [2, 77], [3, 57.9], [4, 49.2]] },
        ],
      },
    ],
    table: {
      caption: { es: 'Medianas por número de agentes', en: 'Medians by number of agents' },
      head: [{ es: 'Agentes', en: 'Agents' }, { es: 'BBP (s)', en: 'BBP (s)' }, { es: 'BBP aceleración', en: 'BBP speedup' }, { es: 'k-means (s)', en: 'k-means (s)' }, { es: 'k-means vs. secuencial', en: 'k-means vs. sequential' }],
      rows: [['1', '88,07', '0,97×', '118,41', '+83,4 %'], ['2', '45,08', '1,90×', '76,89', '+19,1 %'], ['3', '30,81', '2,78×', '68,19', '+5,6 %'], ['4', '24,81', '3,45×', '60,20', '−6,7 %']],
    },
    findings: [
      { title: { es: 'Xgrid es HTC, no HPC', en: 'Xgrid is HTC, not HPC' }, body: { es: 'Con BBP el middleware cuesta 2,4 %; con k-means, 83,4 %. La diferencia no está en el hardware sino en la estructura del algoritmo: k-means necesita un trabajo nuevo en cada iteración.', en: 'With BBP the middleware costs 2.4%; with k-means, 83.4%. The difference is not the hardware but the algorithm’s structure: k-means needs a new job every iteration.' } },
      { title: { es: 'El peaje de cada iteración', en: 'The toll of each iteration' }, body: { es: 'Cada iteración paga unos 3,7 s fijos, sin importar cuántos agentes haya. El 60 % (~2,2 s) es abrir y cerrar la conexión BEEP: un costo evitable.', en: 'Each iteration pays a fixed ~3.7 s regardless of the number of agents. 60% (~2.2 s) is opening and closing the BEEP connection: an avoidable cost.' } },
      { title: { es: 'Un buen R² puede mentir', en: 'A good R² can lie' }, body: { es: 'El ajuste de Amdahl absorbía en silencio el efecto del turbo. Sin turbo, la aceleración sube a 3,89× (97,3 % de eficiencia); dos métodos independientes coinciden en la corrección.', en: 'The Amdahl fit was silently absorbing the turbo effect. Without turbo, speedup rises to 3.89× (97.3% efficiency); two independent methods agree on the correction.' } },
      { title: { es: 'Una predicción que se cumplió', en: 'A prediction that came true' }, body: { es: 'Antes de medir predije que con tareas más largas la fracción serial caería. Bajó de 4,9 % a 0,56 %.', en: 'Before measuring I predicted the serial fraction would fall with longer tasks. It went from 4.9% to 0.56%.' } },
      { title: { es: 'Detalles que cuentan', en: 'Details that matter' }, body: { es: 'Purgar el histórico del controlador bajó su respuesta de 1,944 s a 0,818 s, y el hyperthreading penaliza un 22,3 % con 4 agentes.', en: 'Purging the controller history cut its response from 1.944 s to 0.818 s, and hyperthreading costs 22.3% with 4 agents.' } },
    ],
    limits: [
      { es: 'Enlace WiFi entre cliente y controlador.', en: 'WiFi link between client and controller.' },
      { es: 'Agente Java con parches propios; el agente nativo del Mac quedó fuera para tener un grid homogéneo.', en: 'Java agent with custom patches; the Mac’s native agent was left out to keep the grid homogeneous.' },
      { es: 'Los 4 agentes son máquinas virtuales en un solo anfitrión.', en: 'The 4 agents are virtual machines on a single host.' },
      { es: 'La campaña de k-means se midió con turbo activo (impacto acotado a ~1 %).', en: 'The k-means campaign ran with turbo on (impact bounded at ~1%).' },
    ],
    embeds: [
      { src: 'labs/xgrid/peaje-xgrid.html', title: { es: 'El peaje de Xgrid', en: 'The Xgrid toll' }, detail: { es: '6.214 paquetes BEEP reales de una corrida de k-means, reproducidos en el tiempo.', en: '6,214 real BEEP packets from a k-means run, replayed over time.' }, poster: m('xgrid/peaje.webp') },
      { src: 'labs/xgrid/solido-lloyd.html', title: { es: 'El sólido de Lloyd', en: 'Lloyd’s solid' }, detail: { es: 'Una corrida de k-means en 3D, con el tiempo como eje.', en: 'A k-means run in 3D, with time as an axis.' }, poster: m('xgrid/solido-lloyd.webp') },
      { src: 'labs/xgrid/kmeans-3d.html', title: { es: 'k-means en 3D', en: 'k-means in 3D' }, detail: { es: 'Los centros moviéndose iteración por iteración.', en: 'Centroids moving iteration by iteration.' }, poster: m('xgrid/kmeans-3d.webp') },
    ],
    figures: [
      { src: m('xgrid/componentes.webp'), alt: { es: 'Diagrama UML de componentes del grid', en: 'UML component diagram of the grid' } },
      { src: m('xgrid/secuencia.webp'), alt: { es: 'Diagrama de secuencia del protocolo', en: 'Protocol sequence diagram' } },
      { src: m('xgrid/peaje.webp'), alt: { es: 'Visor «El peaje de Xgrid»', en: '“The Xgrid toll” viewer' } },
      { src: m('xgrid/solido-lloyd.webp'), alt: { es: 'Visor «El sólido de Lloyd»', en: '“Lloyd’s solid” viewer' } },
    ],
    stack: ['OS X 10.8', 'Xgrid', 'BEEP', 'Python 2.7 · PyObjC', 'Java', 'Debian 13', 'libvirt/KVM', 'three.js', 'GSAP'],
    teaser: {
      title: { es: 'Aceleración', en: 'Speedup' }, x: { es: 'Agentes', en: 'Agents' }, y: { es: '×', en: '×' }, ideal: true, yMax: 4.2,
      series: [
        { name: 'BBP', tone: 'sky', points: [[1, 0.97], [2, 1.9], [3, 2.78], [4, 3.45]] },
        { name: 'k-means', tone: 'rose', points: [[1, 1], [2, 1.54], [3, 1.74], [4, 1.97]] },
      ],
    },
  },
  {
    slug: 'pelicanhpc-mpi-openmp',
    title: { es: 'Un clúster físico de 5 nodos: MPI frente a OpenMP', en: 'A 5-node physical cluster: MPI versus OpenMP' },
    kicker: { es: 'Sistemas Distribuidos · UPB · sep.–oct. 2026', en: 'Distributed Systems · UPB · Sep–Oct 2026' },
    tagline: {
      es: '2.100 millones de trapecios repartidos entre 5 computadores físicos con PelicanHPC: aceleración de 4,995 sobre 5 posibles, y la misma prueba repetida con hilos OpenMP para comparar.',
      en: '2.1 billion trapezoids split across 5 physical computers running PelicanHPC: a speedup of 4.995 out of a possible 5, and the same test repeated with OpenMP threads for comparison.',
    },
    role: { es: 'Montaje del clúster, scripts, medición y análisis', en: 'Cluster setup, scripts, measurement and analysis' },
    tone: 'gold',
    question: {
      es: '¿Cuánto se acelera la integral de x·sin²(x) entre 0 y 10.000, calculada con 2.100 millones de trapecios, al repartirla entre 1 y 5 nodos? ¿Y importa cómo se reparte: en bloques contiguos (Pacheco) o de forma cíclica?',
      en: 'How much faster does the integral of x·sin²(x) from 0 to 10,000, computed with 2.1 billion trapezoids, get when split across 1 to 5 nodes? And does the split strategy matter: contiguous blocks (Pacheco) or cyclic?',
    },
    hero: [
      { v: '4,995×', l: { es: 'aceleración de cómputo con 5 nodos', en: 'compute speedup with 5 nodes' } },
      { v: '0,99995', l: { es: 'R² del ajuste de Amdahl', en: 'R² of the Amdahl fit' } },
      { v: '100', l: { es: 'corridas válidas', en: 'valid runs' } },
      { v: '11 %', l: { es: 'sesgo del turbo descubierto', en: 'turbo bias uncovered' } },
    ],
    setup: [
      { k: { es: 'Hardware', en: 'Hardware' }, v: { es: '5 HP ProDesk 405 G6 (AMD Ryzen 7 PRO 4750G, 8 núcleos, 16 GB) en una red Gigabit aislada', en: '5 HP ProDesk 405 G6 (AMD Ryzen 7 PRO 4750G, 8 cores, 16 GB) on an isolated Gigabit network' } },
      { k: { es: 'Sistema', en: 'System' }, v: { es: 'PelicanHPC v6 (Debian 13): el maestro arranca desde USB y los esclavos por PXE, en RAM; /home compartido por NFS', en: 'PelicanHPC v6 (Debian 13): the master boots from USB and the workers via PXE, in RAM; /home shared over NFS' } },
      { k: { es: 'Software', en: 'Software' }, v: { es: 'Open MPI 5.0.7 y GCC 14.2; para OpenMP, g++ con OpenMP 5.2 y un hilo por núcleo de rendimiento', en: 'Open MPI 5.0.7 and GCC 14.2; for OpenMP, g++ with OpenMP 5.2 and one thread per performance core' } },
      { k: { es: 'Controles', en: 'Controls' }, v: { es: 'Turbo apagado en los 5 nodos, modo performance, 1 proceso por nodo y el área comprobada contra la primitiva exacta en cada corrida (error máximo 2,06·10⁻¹²)', en: 'Turbo off on all 5 nodes, performance mode, 1 process per node and the area checked against the exact antiderivative on every run (max error 2.06·10⁻¹²)' } },
      { k: { es: 'Fase previa', en: 'Pilot' }, v: { es: '5 máquinas virtuales KVM en un portátil: ahí apareció el sesgo del turbo', en: '5 KVM virtual machines on a laptop: that is where the turbo bias showed up' } },
    ],
    method: [
      { es: '2 formas de repartir × 1 a 5 nodos × 10 repeticiones = 100 corridas válidas, más 20 de calentamiento descartadas, en rondas intercaladas.', en: '2 split strategies × 1–5 nodes × 10 repetitions = 100 valid runs, plus 20 discarded warm-up runs, in interleaved rounds.' },
      { es: 'Cuatro marcas de tiempo por corrida: cómputo = entre la barrera inicial y la reducción; total = de antes de mpirun al final.', en: 'Four timestamps per run: compute = from the initial barrier to the reduction; total = from before mpirun to the end.' },
      { es: 'Línea base: cada nodo trabajando solo tarda entre 26,153 y 26,286 s; las máquinas son equivalentes (factor 1,005).', en: 'Baseline: each node alone takes 26.153–26.286 s; the machines are equivalent (factor 1.005).' },
      { es: 'Réplica con OpenMP en un portátil: mismos algoritmos, mismo protocolo, frecuencia fija a 2.300 MHz registrada cada 2 s.', en: 'OpenMP replica on a laptop: same algorithms, same protocol, frequency pinned at 2,300 MHz and logged every 2 s.' },
    ],
    charts: [
      {
        title: { es: 'Aceleración del cómputo (MPI, 5 nodos físicos)', en: 'Compute speedup (MPI, 5 physical nodes)' },
        x: { es: 'Nodos', en: 'Nodes' }, y: { es: 'Aceleración (×)', en: 'Speedup (×)' }, ideal: true, yMax: 5.3, decimals: 3,
        series: [
          { name: { es: 'Bloques', en: 'Blocks' }, tone: 'gold', points: [[1, 1], [2, 2.0], [3, 2.998], [4, 3.995], [5, 4.995]] },
          { name: { es: 'Cíclica', en: 'Cyclic' }, tone: 'sky', points: [[1, 1], [2, 2.0], [3, 2.999], [4, 3.999], [5, 4.99]] },
        ],
      },
      {
        title: { es: 'Aceleración total, contando el arranque de MPI', en: 'Total speedup, including MPI start-up' },
        x: { es: 'Nodos', en: 'Nodes' }, y: { es: 'Aceleración (×)', en: 'Speedup (×)' }, ideal: true, yMax: 5.3, decimals: 3,
        series: [
          { name: { es: 'Cíclica', en: 'Cyclic' }, tone: 'sky', points: [[1, 1], [2, 1.977], [3, 2.929], [4, 3.865], [5, 4.767]] },
          { name: { es: 'Bloques', en: 'Blocks' }, tone: 'gold', points: [[1, 1], [2, 1.97], [3, 2.889], [4, 3.775], [5, 4.618]] },
        ],
        note: { es: 'Arrancar MPI cuesta unos 0,57 s fijos: pesa 2,6 % del total con 1 nodo y 9,9 % con 5.', en: 'Starting MPI costs a fixed ~0.57 s: 2.6% of the total with 1 node and 9.9% with 5.' },
      },
      {
        title: { es: 'MPI en 5 computadores frente a OpenMP en 5 hilos (bloques)', en: 'MPI on 5 computers versus OpenMP on 5 threads (blocks)' },
        x: { es: 'Nodos o hilos', en: 'Nodes or threads' }, y: { es: 'Aceleración (×)', en: 'Speedup (×)' }, ideal: true, yMax: 5.3, decimals: 3,
        series: [
          { name: 'MPI', tone: 'gold', points: [[1, 1], [2, 2.0], [3, 2.998], [4, 3.995], [5, 4.995]] },
          { name: 'OpenMP', tone: 'accent', points: [[1, 1], [2, 1.999], [3, 2.986], [4, 3.988], [5, 4.97]] },
        ],
        note: { es: 'OpenMP queda entre 0,2 y 0,5 % por debajo en cómputo, pero su administración cuesta ~6 ms frente a ~0,57 s del arranque de MPI.', en: 'OpenMP trails by 0.2–0.5% in compute, but its overhead is ~6 ms versus MPI’s ~0.57 s start-up.' },
      },
    ],
    table: {
      caption: { es: 'Tiempos medios de 10 corridas (segundos)', en: 'Mean times over 10 runs (seconds)' },
      head: [{ es: 'Nodos', en: 'Nodes' }, { es: 'Bloques · cómputo', en: 'Blocks · compute' }, { es: 'Bloques · total', en: 'Blocks · total' }, { es: 'Cíclica · cómputo', en: 'Cyclic · compute' }, { es: 'Cíclica · total', en: 'Cyclic · total' }],
      rows: [['1', '26,153', '26,852', '50,776', '51,276'], ['2', '13,079', '13,633', '25,385', '25,938'], ['3', '8,723', '9,293', '16,929', '17,503'], ['4', '6,547', '7,114', '12,698', '13,267'], ['5', '5,236', '5,815', '10,175', '10,757']],
    },
    findings: [
      { title: { es: 'Escala casi al ideal', en: 'It scales almost ideally' }, body: { es: 'En cómputo, 4,995 con 5 nodos en bloques y 4,990 en cíclica: eficiencia de al menos 0,998.', en: 'In compute, 4.995 with 5 nodes for blocks and 4.990 for cyclic: efficiency of at least 0.998.' } },
      { title: { es: 'Escalar bien no es ser eficiente', en: 'Scaling well is not being efficient' }, body: { es: 'La cíclica escala igual de bien pero tarda 1,94 veces más con cualquier número de nodos: evalúa la función 2n veces frente a n + P. En tiempo absoluto, gana el reparto en bloques.', en: 'Cyclic scales just as well but takes 1.94× longer with any number of nodes: it evaluates the function 2n times versus n + P. In absolute time, blocks win.' } },
      { title: { es: 'Amdahl explica la diferencia', en: 'Amdahl explains the gap' }, body: { es: 'El modelo T(P) = a + b/P ajusta las 100 corridas con R² = 0,99995. La parte fija (a = 0,529 s) es el arranque de MPI, y eso es lo que separa el total del ideal.', en: 'The model T(P) = a + b/P fits all 100 runs with R² = 0.99995. The fixed part (a = 0.529 s) is the MPI start-up, and that is what separates the total from the ideal.' } },
      { title: { es: 'El turbo mentía', en: 'Turbo was lying' }, body: { es: 'En el piloto virtual, con turbo, la aceleración de 1 a 5 hilos salía 4,45; sin turbo, 4,96. Un sesgo del 11 % que habría falseado todo: por eso se midió con turbo apagado.', en: 'In the virtual pilot, with turbo on, 1→5 thread speedup came out at 4.45; without it, 4.96. An 11% bias that would have skewed everything: so everything was measured with turbo off.' } },
    ],
    limits: [
      { es: 'No se registró el tiempo de cada nodo dentro de la corrida paralela.', en: 'Per-node time inside the parallel run was not recorded.' },
      { es: 'Solo hasta 5 nodos, y con memoria en canal simple.', en: 'Only up to 5 nodes, with single-channel memory.' },
      { es: 'Con turbo apagado, los tiempos absolutos no son comparables con otras máquinas.', en: 'With turbo off, absolute times are not comparable with other machines.' },
    ],
    figures: [
      { src: m('pelican/integral.webp'), alt: { es: 'La integral y la regla del trapecio', en: 'The integral and the trapezoid rule' }, wide: true },
      { src: m('pelican/speedup.webp'), alt: { es: 'Aceleración de cómputo y total', en: 'Compute and total speedup' } },
      { src: m('pelican/amdahl.webp'), alt: { es: 'Ajuste de Amdahl sobre las 100 corridas', en: 'Amdahl fit over the 100 runs' } },
      { src: m('pelican/arranque.webp'), alt: { es: 'Peso del arranque de MPI en el tiempo total', en: 'Share of MPI start-up in total time' } },
    ],
    stack: ['C++', 'Open MPI 5', 'OpenMP 5.2', 'PelicanHPC', 'Debian 13', 'PXE', 'NFS', 'libvirt/KVM', 'Python'],
    teaser: {
      title: { es: 'Aceleración', en: 'Speedup' }, x: { es: 'Nodos', en: 'Nodes' }, y: { es: '×', en: '×' }, ideal: true, yMax: 5.3,
      series: [
        { name: { es: 'Cómputo', en: 'Compute' }, tone: 'gold', points: [[1, 1], [2, 2.0], [3, 2.998], [4, 3.995], [5, 4.995]] },
        { name: 'Total', tone: 'sky', points: [[1, 1], [2, 1.97], [3, 2.889], [4, 3.775], [5, 4.618]] },
      ],
    },
  },
];
