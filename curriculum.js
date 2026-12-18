/**
 * curriculum.js - Neurobot Academy
 * Temario Oficial: 10 Niveles • 30 Temas Progresivos
 * Cada tema incluye su propio mapa 7x7 único, límite de pasos, condición de meta,
 * bloques temáticos adecuados y mensajes personalizados.
 * Leyenda de celdas en map (7x7):
 *   0 = camino libre
 *   1 = muro / obstáculo
 *   2 = casilla de valor / dato / punto de comprobación
 */

const COURSE_LEVELS = [
  {
    id: 1,
    name: "Nivel 1: Pensamiento lógico y resolución de problemas",
    range: "Temas 1–3",
    objective: "Utilizar la observación, el razonamiento y la descomposición para resolver problemas de manera ordenada antes de programar."
  },
  {
    id: 2,
    name: "Nivel 2: Fundamentos de los algoritmos",
    range: "Temas 4–6",
    objective: "Comprender qué es un algoritmo, escribir instrucciones precisas y construir los primeros algoritmos con entrada, proceso y salida."
  },
  {
    id: 3,
    name: "Nivel 3: Variables y tipos de datos",
    range: "Temas 7–9",
    objective: "Identificar datos, utilizar variables, clasificar tipos de datos y aplicar el modelo Entrada → Proceso → Salida."
  },
  {
    id: 4,
    name: "Nivel 4: Operadores y operaciones",
    range: "Temas 10–12",
    objective: "Construir expresiones usando operadores aritméticos, de comparación y lógicos para evaluar y transformar información."
  },
  {
    id: 5,
    name: "Nivel 5: Decisiones y condiciones",
    range: "Temas 13–15",
    objective: "Diseñar algoritmos capaces de tomar decisiones mediante condiciones simples (SI), dobles (SI - SINO), múltiples y anidadas."
  },
  {
    id: 6,
    name: "Nivel 6: Repeticiones y ciclos",
    range: "Temas 16–18",
    objective: "Automatizar tareas repetitivas evitando duplicar instrucciones mediante ciclos, contadores (PARA) y condiciones de salida (MIENTRAS)."
  },
  {
    id: 7,
    name: "Nivel 7: Diagramas de flujo y pseudocódigo",
    range: "Temas 19–21",
    objective: "Representar algoritmos de forma visual mediante diagramas de flujo y de manera estructurada mediante pseudocódigo estándar."
  },
  {
    id: 8,
    name: "Nivel 8: Introducción a las estructuras de datos",
    range: "Temas 22–24",
    objective: "Organizar colecciones de datos en arreglos y listas, y aplicar algoritmos básicos de búsqueda y ordenamiento."
  },
  {
    id: 9,
    name: "Nivel 9: Diseño, análisis y optimización de algoritmos",
    range: "Temas 25–27",
    objective: "Comprobar algoritmos manualmente con pruebas de escritorio, detectar errores lógicos o casos borde y analizar su eficiencia con Big O."
  },
  {
    id: 10,
    name: "Nivel 10: Proyectos y desafíos algorítmicos",
    range: "Temas 28–30",
    objective: "Integrar todos los conceptos del curso para resolver problemas reales, comparar búsquedas y construir un sistema algorítmico completo."
  }
];

const SESSIONS = [
  // ================= NIVEL 1: PENSAMIENTO LÓGICO Y RESOLUCIÓN DE PROBLEMAS =================
  {
    id: 1,
    level: 1,
    title: "¿Qué es el pensamiento lógico?",
    learningGoal: "Comprender qué significa pensar de manera lógica, observar situaciones cotidianas y reconocer patrones en números, figuras y objetos.",
    conceptDiscovery: "Si ves que la linterna no enciende, en vez de sacudirla al azar revisas primero si tiene pilas o si el interruptor está encendido.",
    theory: "• Pensar de manera lógica es razonar con orden y sentido antes de actuar.\n• La observación permite recoger pistas reales de una situación antes de decidir.\n• Diferencia entre impulso y razonamiento: el impulso reacciona sin pensar; el razonamiento analiza causas y consecuencias.\n• Reconocer patrones en números, figuras o colores ayuda a anticipar lo que sigue en una serie.",
    workedExample: {
      problem: "Completar el patrón numérico: 2, 4, 6, 8, ___",
      steps: "1. Observamos cada número.\n2. Notamos que cada término aumenta en +2.\n3. Aplicamos la regla al último número: 8 + 2 = 10."
    },
    pseudocode: "INICIO\n  OBSERVAR serie [2, 4, 6, 8]\n  DETECTAR patron = 'sumar 2'\n  CALCULAR siguiente = 8 + 2\n  ESCRIBIR siguiente\nFIN",
    deskCheck: [
      { step: "Paso 1", state: "Serie = [2, 4, 6, 8]", output: "-" },
      { step: "Paso 2", state: "Patron = +2", output: "-" },
      { step: "Paso 3", state: "Siguiente = 10", output: "10" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "anotar patrón (+2)"],
    challengeTitle: "Desafío 1: Observa el patrón de casillas y llega a la meta",
    objective: "Analizar el patrón del camino y llegar a la meta en como máximo 8 pasos.",
    instructions: "1. Observa dónde empieza el robot y qué patrón sigue el pasillo.\n2. Usa el bloque de patrón/observación y los movimientos necesarios.\n3. Ejecuta sin superar el límite de 8 pasos.\n4. Llega a la meta.",
    extra: "¿Qué patrón observaste entre la posición inicial y la casilla meta?",
    hints: [
      "El robot empieza en (1, 1) mirando a la derecha y la meta está en (5, 1).",
      "Observa que el pasillo superior avanza en línea recta 4 casillas.",
      "No necesitas dar rodeos largos si observas bien el tablero."
    ],
    goalIcon: "🧠",
    lab: {
      mode: "logic_pattern",
      maxSteps: 8,
      conditionText: "Llegar a la meta en máximo 8 pasos.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 1 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 0, 1, 0, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "logic_note_pattern"],
      messages: {
        stepLimit: "Superaste el límite de 8 pasos para este patrón. Observa una ruta más directa.",
        goalNotReached: "Te detuviste antes de la meta. Revisa el patrón del camino.",
        missingCondition: "Llegaste a la meta, pero no se cumplió la condición del tema."
      }
    }
  },
  {
    id: 2,
    level: 1,
    title: "Secuencias y orden de las instrucciones",
    learningGoal: "Identificar el orden correcto de las acciones, comprender qué ocurre al alterar una secuencia o si falta un paso y ordenar actividades.",
    conceptDiscovery: "Ponerse los zapatos antes que las medias o intentar abrir una puerta con llave antes de sacarla del bolsillo cambia por completo el resultado.",
    theory: "• Una secuencia es una sucesión ordenada de pasos o eventos.\n• El orden importa: cambiar dos pasos puede arruinar el resultado.\n• Si falta una instrucción o está desordenada, el proceso puede fallar o quedar incompleto.\n• Existen secuencias numéricas, visuales (figuras) y de acciones cotidianas.",
    workedExample: {
      problem: "Ordenar los pasos para enviar una carta: (A) Escribir el mensaje, (B) Cerrar y poner estampilla, (C) Llevar al buzón.",
      steps: "1. Primero escribimos el mensaje (A).\n2. Luego cerramos el sobre y colocamos la estampilla (B).\n3. Finalmente llevamos la carta al buzón (C)."
    },
    pseudocode: "INICIO\n  EJECUTAR 'Escribir mensaje'\n  EJECUTAR 'Cerrar y poner estampilla'\n  EJECUTAR 'Llevar al buzón'\nFIN",
    deskCheck: [
      { step: "Paso 1", state: "Mensaje redactado", output: "-" },
      { step: "Paso 2", state: "Sobre listo", output: "-" },
      { step: "Paso 3", state: "Carta enviada", output: "Tarea completada" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "marcar paso en secuencia"],
    challengeTitle: "Desafío 2: Secuencia exacta con giro en escalera",
    objective: "Ordenar exactamente los avances y giros para subir la escalera hasta la meta en máximo 9 pasos.",
    instructions: "1. Revisa qué tramo va primero y dónde debes girar.\n2. Marca cada paso de la secuencia en orden.\n3. Ejecuta y comprueba que no haya pasos invertidos.\n4. Llega a la meta.",
    extra: "¿Qué pasaría si giras antes de terminar el primer tramo de avances?",
    hints: [
      "Empieza avanzando hacia la derecha en la fila 5 hasta la columna 3.",
      "Gira hacia arriba (izquierda si miras a la derecha) para subir por la columna 3.",
      "Al llegar a la fila 2, gira a la derecha y avanza hasta la meta en (5, 2)."
    ],
    goalIcon: "🔢",
    lab: {
      mode: "sequence_steps",
      maxSteps: 9,
      conditionText: "Llegar a la meta en máximo 9 pasos siguiendo una secuencia ordenada.",
      start: { x: 1, y: 5, dir: 1 },
      goal: { x: 5, y: 2 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "seq_checkpoint"],
      messages: {
        stepLimit: "Usaste más de 9 pasos. Revisa el orden exacto de tus avances y giros.",
        goalNotReached: "El recorrido quedó incompleto. Revisa el orden de tu secuencia.",
        missingCondition: "Verifica que la secuencia esté bien ordenada."
      }
    }
  },
  {
    id: 3,
    level: 1,
    title: "Descomposición de problemas",
    learningGoal: "Dividir un problema grande en partes pequeñas y manejables, definir prioridades y establecer pequeños objetivos.",
    conceptDiscovery: "Preparar tu mochila escolar es más fácil si primero revisas tu horario, luego guardas cuadernos, después cartuchera y al final botella de agua.",
    theory: "• Un problema es una situación o meta que requiere una solución.\n• Descomponer significa partir un problema grande en subproblemas sencillos.\n• Resolver primero lo más importante o necesario facilita avanzar sin bloqueos.\n• Cada subproblema resuelto acerca a la meta final.",
    workedExample: {
      problem: "Planificar una receta de ensalada de frutas.",
      steps: "1. Subproblema 1: Lavar y pelar las frutas.\n2. Subproblema 2: Cortarlas en trozos pequeños.\n3. Subproblema 3: Mezclarlas en un tazón y servir."
    },
    pseudocode: "INICIO\n  RESOLVER parte_1_lavar_pelar\n  RESOLVER parte_2_cortar\n  RESOLVER parte_3_mezclar_servir\nFIN",
    deskCheck: [
      { step: "Parte 1", state: "Frutas limpias", output: "-" },
      { step: "Parte 2", state: "Frutas cortadas", output: "-" },
      { step: "Parte 3", state: "Ensalada servida", output: "Receta lista" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "subproblema completado"],
    challengeTitle: "Desafío 3: Divide el laberinto en 2 subproblemas",
    objective: "Dividir el trayecto en dos partes (pasar por el punto de control en (3,3) y llegar a la meta en (5,5)) en máximo 12 pasos.",
    instructions: "1. Subproblema 1: llega desde (1,1) hasta la casilla marcada (3,3).\n2. Subproblema 2: continúa desde (3,3) hasta la meta en (5,5).\n3. Marca el subproblema al pasar por (3,3).\n4. Ejecuta y alcanza la meta.",
    extra: "¿Por qué es más fácil resolver primero el tramo hasta (3,3) y luego el tramo hasta (5,5)?",
    hints: [
      "La casilla (3,3) tiene un valor/marca especial que divide el mapa en dos tramos.",
      "Primero llega a (3,3) y usa 'marcar subproblema'.",
      "Luego avanza hacia abajo y a la derecha hasta (5,5)."
    ],
    goalIcon: "🧩",
    lab: {
      mode: "decomposition",
      maxSteps: 12,
      conditionText: "Pasar por (3,3), marcar el subproblema y llegar a la meta en máximo 12 pasos.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 5 },
      cellValues: { "3,3": 1 },
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 2, 0, 0, 1],
        [1, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "decomp_mark_part"],
      messages: {
        stepLimit: "Excediste los 12 pasos. Divide la ruta en tramos más limpios.",
        goalNotReached: "Aún no llegas a la meta en (5,5).",
        missingCondition: "Debes pasar por la casilla de control (3,3) y marcar el subproblema completado."
      }
    }
  },

  // ================= NIVEL 2: FUNDAMENTOS DE LOS ALGORITMOS =================
  {
    id: 4,
    level: 2,
    title: "¿Qué es un algoritmo?",
    learningGoal: "Definir qué es un algoritmo, identificar sus características y reconocer entradas, procesos y resultados en ejemplos cotidianos.",
    conceptDiscovery: "Preparar un sándwich o cepillarte los dientes sigue un orden claro: tienes ingredientes o herramientas, realizas pasos y obtienes un resultado.",
    theory: "• Un algoritmo es una secuencia ordenada, clara y finita de pasos para resolver un problema.\n• Un buen algoritmo es preciso (sin ambigüedades), ordenado y tiene un fin.\n• Todo algoritmo puede analizarse según lo que recibe (entrada), lo que hace (proceso) y lo que entrega (salida).\n• El problema es la necesidad; el algoritmo es el plan para resolverlo.",
    workedExample: {
      problem: "Cepillarse los dientes correctamente.",
      steps: "1. Entrada: cepillo y pasta dental.\n2. Proceso: aplicar pasta, cepillar dientes y enjuagar.\n3. Salida: dientes limpios."
    },
    pseudocode: "INICIO\n  LEER cepillo, pasta_dental\n  APLICAR pasta, CEPILLAR dientes, ENJUAGAR\n  ESCRIBIR 'Dientes limpios'\nFIN",
    deskCheck: [
      { step: "Entrada", state: "Cepillo y pasta listos", output: "-" },
      { step: "Proceso", state: "Cepillado y enjuague hechos", output: "-" },
      { step: "Salida", state: "Proceso terminado", output: "Dientes limpios" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "registrar salida"],
    challengeTitle: "Desafío 4: Entrada, proceso y salida hasta la meta",
    objective: "Construir un algoritmo que lleve al robot a la meta y registre la salida en máximo 10 pasos.",
    instructions: "1. Parte desde el inicio (entrada de posición).\n2. Ejecuta los movimientos ordenados (proceso).\n3. Usa 'registrar salida' al llegar a la meta (resultado).\n4. Mantente en 10 pasos o menos.",
    extra: "Identifica cuál es la entrada, el proceso y la salida de este algoritmo.",
    hints: [
      "Avanza en la fila 1 hasta la columna 4, gira a la derecha y baja hasta la fila 4.",
      "Al llegar a la meta en (4,4), coloca 'registrar salida'.",
      "Cuenta tus pasos para no pasar de 10."
    ],
    goalIcon: "⚡",
    lab: {
      mode: "algo_io",
      maxSteps: 10,
      conditionText: "Llegar a la meta y registrar la salida en máximo 10 pasos.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 4, y: 4 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "algo_emit_output"],
      messages: {
        stepLimit: "Superaste los 10 pasos permitidos para este algoritmo.",
        goalNotReached: "El robot no llegó a la meta. Revisa tus pasos.",
        missingCondition: "Llegaste a la meta, pero olvidaste usar 'registrar salida'."
      }
    }
  },
  {
    id: 5,
    level: 2,
    title: "Instrucciones y órdenes",
    learningGoal: "Distinguir entre una orden precisa y una explicación vaga, reconocer instrucciones simples y compuestas y ver el efecto de órdenes incompletas.",
    conceptDiscovery: "Decir 've por allá' es vago; decir 'avanza 3 pasos y gira a la derecha' es una instrucción clara y útil.",
    theory: "• Una instrucción es una orden concreta que indica una acción a realizar.\n• Las instrucciones simples hacen una sola acción (por ejemplo, avanzar una casilla).\n• Las instrucciones compuestas agrupan o repiten acciones.\n• Una orden incompleta o ambigua provoca errores o detiene el resultado esperado.",
    workedExample: {
      problem: "Guiar a alguien desde la puerta del aula hasta su carpeta.",
      steps: "1. Avanzar 4 pasos hacia el frente.\n2. Girar a la izquierda.\n3. Avanzar 2 pasos hasta la carpeta."
    },
    pseudocode: "INICIO\n  AVANZAR 4 pasos\n  GIRAR izquierda\n  AVANZAR 2 pasos\nFIN",
    deskCheck: [
      { step: "Paso 1", state: "Avanzó 4 pasos", output: "-" },
      { step: "Paso 2", state: "Mirando a la izquierda", output: "-" },
      { step: "Paso 3", state: "Avanzó 2 pasos", output: "En la carpeta" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "repetir"],
    challengeTitle: "Desafío 5: Órdenes precisas en corredor estrecho",
    objective: "Llegar a la meta en máximo 10 pasos usando órdenes exactas sin chocar.",
    instructions: "1. Observa las curvas cerradas del pasillo.\n2. Usa instrucciones precisas de avance y giro.\n3. Evita exceder 10 pasos.\n4. Llega a la meta.",
    extra: "¿Qué ocurre si omites un giro antes de un muro?",
    hints: [
      "El robot empieza en (1, 3) mirando hacia arriba (dir 0).",
      "Sube hasta (1, 1), gira a la derecha, avanza hasta (3, 1), gira abajo hasta (3, 4) y gira derecha a (5, 4).",
      "Cuenta cada avance para quedarte en 10 pasos o menos."
    ],
    goalIcon: "🧭",
    lab: {
      mode: "precise_instructions",
      maxSteps: 10,
      conditionText: "Llegar a la meta en máximo 10 pasos sin chocar.",
      start: { x: 1, y: 3, dir: 0 },
      goal: { x: 5, y: 4 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 0, 1, 0, 1, 1, 1],
        [1, 0, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"],
      messages: {
        stepLimit: "Excediste los 10 pasos. Ajusta la precisión de tus órdenes.",
        goalNotReached: "No alcanzaste la meta. Revisa tus giros y avances.",
        missingCondition: "Asegúrate de cumplir la meta dentro del límite de pasos."
      }
    }
  },
  {
    id: 6,
    level: 2,
    title: "Construcción de mi primer algoritmo",
    learningGoal: "Identificar el objetivo y los datos de un problema, estructurar inicio-desarrollo-fin, escribir pasos numerados y comprobar el resultado.",
    conceptDiscovery: "Antes de cruzar una ciudad desconocida, anotas dónde empiezas, qué calle seguir y qué lugar buscas, y luego revisas si llegaste bien.",
    theory: "• Todo algoritmo comienza definiendo qué se quiere lograr y con qué datos se cuenta.\n• Se organiza en inicio, desarrollo (pasos ordenados) y finalización.\n• Escribir los pasos numerados permite revisar y probar el algoritmo antes o después de ejecutarlo.\n• Comprobar significa verificar con pruebas reales que la solución cumple el objetivo.",
    workedExample: {
      problem: "Algoritmo para pedir prestado un libro en la biblioteca.",
      steps: "1. Inicio: ubicar el libro deseado.\n2. Desarrollo: llevarlo a préstamos y presentar el carné.\n3. Fin: recibir el libro y anotar la fecha de devolución."
    },
    pseudocode: "INICIO\n  BUSCAR libro\n  PRESENTAR carne_en_prestamos\n  RECIBIR libro\nFIN",
    deskCheck: [
      { step: "Paso 1", state: "Libro localizado", output: "-" },
      { step: "Paso 2", state: "Préstamo registrado", output: "-" },
      { step: "Paso 3", state: "Libro en mano", output: "Préstamo exitoso" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "repetir"],
    challengeTitle: "Desafío 6: Algoritmo completo con inicio, desarrollo y fin",
    objective: "Construir y comprobar el algoritmo para llegar a la meta en máximo 12 pasos.",
    instructions: "1. Identifica el inicio y la meta en el mapa.\n2. Arma el desarrollo de movimientos y giros.\n3. Ejecuta y comprueba el resultado final.\n4. Mantente en 12 pasos o menos.",
    extra: "Si el primer intento no llega a la meta, ¿qué pasos revisas primero?",
    hints: [
      "El inicio está en (0, 3) mirando a la derecha y la meta en (5, 1).",
      "Avanza a (2, 3), sube a (2, 1) y ve a la derecha hasta (5, 1).",
      "Revisa cada tramo antes de pulsar Ejecutar."
    ],
    goalIcon: "🏁",
    lab: {
      mode: "first_algorithm",
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos.",
      start: { x: 0, y: 3, dir: 1 },
      goal: { x: 5, y: 1 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 0, 0, 0, 1],
        [1, 1, 0, 1, 1, 1, 1],
        [0, 0, 0, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"],
      messages: {
        stepLimit: "Superaste los 12 pasos. Optimiza tu secuencia.",
        goalNotReached: "Aún no llegas a la meta. Comprueba tu algoritmo.",
        missingCondition: "Verifica el objetivo de llegada."
      }
    }
  },

  // ================= NIVEL 3: VARIABLES Y TIPOS DE DATOS =================
  {
    id: 7,
    level: 3,
    title: "¿Qué son los datos y las variables?",
    learningGoal: "Reconocer qué es un dato y qué es una variable, asignar nombres claros y entender cómo se guarda o modifica un valor.",
    conceptDiscovery: "El marcador de puntos de un juego es como una caja etiquetada 'puntos': empieza en 0 y cada vez que ganas, su valor cambia.",
    theory: "• Un dato es una información concreta (un número, palabra, medida o estado).\n• Una variable es un espacio con nombre donde se guarda un dato que puede cambiar.\n• El nombre de una variable debe ser claro y describir lo que guarda (por ejemplo, puntaje o vidas).\n• Asignar guarda un valor inicial; actualizar reemplaza o modifica ese valor.",
    workedExample: {
      problem: "Llevar la cuenta de monedas recogidas en un juego.",
      steps: "1. Creamos la variable monedas y le asignamos 0.\n2. Al recoger 1 moneda, monedas pasa a valer 1.\n3. Al recoger 2 más, monedas pasa a valer 3."
    },
    pseudocode: "INICIO\n  ASIGNAR monedas = 0\n  ASIGNAR monedas = monedas + 1\n  ESCRIBIR monedas\nFIN",
    deskCheck: [
      { step: "Inicio", state: "monedas = 0", output: "-" },
      { step: "Recoge 1", state: "monedas = 1", output: "-" },
      { step: "Recoge 2", state: "monedas = 3", output: "3" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "establecer valor = %1", "sumar %1 al valor"],
    challengeTitle: "Desafío 7: Acumula un valor en la variable hasta llegar a 6",
    objective: "Llegar a la meta en máximo 12 pasos acumulando un valor total igual a 6 en el indicador.",
    instructions: "1. Inicia o suma valores en tu variable usando los bloques de dato.\n2. Recorre el mapa hasta la meta.\n3. Verifica que 'Valor / Dato' llegue al menos a 6 al pisar la meta.\n4. No superes los 12 pasos.",
    extra: "Observa cómo cambia 'Valor / Dato' en el panel cada vez que ejecutas un bloque de variable.",
    hints: [
      "Usa 'establecer valor = 0' al inicio y luego 'sumar al valor' (por ejemplo, 2 o 3).",
      "Asegúrate de que el valor acumulado sea >= 6 cuando llegues a la meta.",
      "Revisa la ruta desde (1, 5) hasta (5, 1)."
    ],
    goalIcon: "📦",
    lab: {
      mode: "variable_target",
      targetValue: 6,
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos con Valor / Dato >= 6.",
      start: { x: 1, y: 5, dir: 0 },
      goal: { x: 5, y: 1 },
      cellValues: { "1,3": 2, "3,1": 4 },
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "var_set_value", "var_add_value"],
      messages: {
        stepLimit: "Superaste los 12 pasos. Ajusta tu recorrido.",
        goalNotReached: "No llegaste a la meta. Revisa tus movimientos.",
        missingCondition: "Llegaste a la meta, pero tu variable necesita valer al menos 6. Usa los bloques de valor."
      }
    }
  },
  {
    id: 8,
    level: 3,
    title: "Tipos de datos",
    learningGoal: "Distinguir datos numéricos (enteros y decimales), de texto y lógicos (verdadero/falso), y elegir el tipo adecuado para cada problema.",
    conceptDiscovery: "La edad (11) o el precio (2.5) son números para calcular; tu nombre ('Ana') es texto; y '¿Terminó la tarea?' es verdadero o falso.",
    theory: "• Los tipos de datos clasifican la información según cómo se usa.\n• Numéricos: enteros (como 5, -2, 10) y decimales (como 1.5, 9.75), útiles para contar y medir.\n• Texto (cadena): letras, palabras o frases (como 'Hola' o 'Nivel 1').\n• Lógicos (booleanos): solo tienen dos valores, VERDADERO o FALSO.",
    workedExample: {
      problem: "Clasificar los datos de un estudiante: nombre, edad, promedio y aprobado.",
      steps: "1. Nombre ('Lucía') -> Dato de texto.\n2. Edad (11) -> Dato numérico entero.\n3. Promedio (16.5) -> Dato numérico decimal.\n4. ¿Aprobó? (VERDADERO) -> Dato lógico."
    },
    pseudocode: "INICIO\n  ASIGNAR nombre = 'Lucia'\n  ASIGNAR edad = 11\n  ASIGNAR promedio = 16.5\n  ASIGNAR aprobo = VERDADERO\nFIN",
    deskCheck: [
      { step: "Asignación", state: "nombre='Lucia', edad=11", output: "-" },
      { step: "Evaluación", state: "promedio=16.5, aprobo=VERDADERO", output: "Datos clasificados" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "validar tipo lógico (VERDADERO)"],
    challengeTitle: "Desafío 8: Dato lógico VERDADERO en la meta",
    objective: "Llegar a la meta en máximo 12 pasos y confirmar el estado lógico VERDADERO.",
    instructions: "1. Avanza por el camino hasta la meta.\n2. Usa 'validar tipo lógico (VERDADERO)' para confirmar el estado.\n3. No excedas 12 pasos.\n4. Completa el reto.",
    extra: "¿Por qué 'VERDADERO' es un dato lógico y no un número ni un texto?",
    hints: [
      "El robot comienza en (1, 1) y la meta está en (5, 4).",
      "No olvides usar 'validar tipo lógico (VERDADERO)' antes o al llegar a la meta.",
      "Revisa los caminos abiertos en el mapa."
    ],
    goalIcon: "🏷️",
    lab: {
      mode: "data_type_bool",
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos con estado lógico VERDADERO activado.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 4 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "dtype_set_true"],
      messages: {
        stepLimit: "Pasaste de 12 pasos. Busca una ruta más directa.",
        goalNotReached: "No llegaste a la meta en (5, 4).",
        missingCondition: "Debes activar 'validar tipo lógico (VERDADERO)' para cumplir la condición."
      }
    }
  },
  {
    id: 9,
    level: 3,
    title: "Entrada, proceso y salida de información",
    learningGoal: "Comprender las etapas de Entrada, Proceso y Salida, cómo se relacionan y cómo transformar datos en resultados.",
    conceptDiscovery: "En una licuadora: echas fruta y leche (Entrada), se licúa (Proceso) y obtienes un batido (Salida).",
    theory: "• Entrada: los datos que recibe el algoritmo (del usuario, un sensor o un valor inicial).\n• Proceso: las operaciones o pasos que transforman esos datos.\n• Salida: el resultado final que muestra o entrega el algoritmo.\n• El orden Entrada → Proceso → Salida es la base de casi cualquier programa.",
    workedExample: {
      problem: "Calcular el total a pagar al comprar 3 cuadernos de 4 soles cada uno.",
      steps: "1. Entrada: cantidad = 3, precio = 4.\n2. Proceso: total = 3 * 4.\n3. Salida: mostrar 12 soles."
    },
    pseudocode: "INICIO\n  LEER cantidad, precio\n  ASIGNAR total = cantidad * precio\n  ESCRIBIR total\nFIN",
    deskCheck: [
      { step: "Entrada", state: "cantidad=3, precio=4", output: "-" },
      { step: "Proceso", state: "total = 12", output: "-" },
      { step: "Salida", state: "total = 12", output: "12" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "establecer valor = %1", "sumar %1 al valor"],
    challengeTitle: "Desafío 9: Entrada → Proceso → Salida con valor 10",
    objective: "Llegar a la meta en máximo 12 pasos logrando que 'Valor / Dato' sea exactamente 10.",
    instructions: "1. Entrada: establece un valor inicial (por ejemplo, 4).\n2. Proceso: suma o ajusta hasta llegar a 10.\n3. Salida: llega a la meta con 'Valor / Dato' igual a 10 en máximo 12 pasos.\n4. Ejecuta y verifica.",
    extra: "¿Qué pasaría si el valor final supera 10 en este reto?",
    hints: [
      "Empieza estableciendo un valor (por ejemplo 5) y súmale otro valor (por ejemplo 5) para obtener 10.",
      "El valor final debe ser exactamente 10 al llegar a (5, 5).",
      "No superes los 12 pasos."
    ],
    goalIcon: "🔄",
    lab: {
      mode: "exact_value",
      targetValue: 10,
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos con Valor / Dato exactamente igual a 10.",
      start: { x: 1, y: 2, dir: 1 },
      goal: { x: 5, y: 5 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "var_set_value", "var_add_value"],
      messages: {
        stepLimit: "Excediste los 12 pasos. Revisa tu ruta.",
        goalNotReached: "No llegaste a la meta en (5, 5).",
        missingCondition: "El valor en la meta debe ser exactamente 10 (revisa 'Valor / Dato')."
      }
    }
  },

  // ================= NIVEL 4: OPERADORES Y OPERACIONES =================
  {
    id: 10,
    level: 4,
    title: "Operadores aritméticos",
    learningGoal: "Utilizar suma, resta, multiplicación, división y módulo (residuo), trabajar con variables y respetar el orden de operaciones.",
    conceptDiscovery: "Si tienes 10 caramelos y los repartes en grupos de 3, haces 3 grupos completos y te sobra 1 caramelo: ese residuo es el operador módulo.",
    theory: "• Los operadores aritméticos realizan cálculos: suma (+), resta (-), multiplicación (*), división (/) y módulo (%).\n• El módulo obtiene el residuo o sobrante de una división entera.\n• Las variables permiten calcular con valores dinámicos.\n• Primero se resuelven paréntesis, luego multiplicaciones/divisiones/módulo, y finalmente sumas/restas.",
    workedExample: {
      problem: "Calcular cuántos grupos de 4 jugadores se forman con 14 estudiantes y cuántos sobran.",
      steps: "1. Grupos completos: 14 / 4 = 3 grupos.\n2. Estudiantes que sobran (módulo): 14 % 4 = 2.\n3. Resultado: 3 grupos y sobran 2."
    },
    pseudocode: "INICIO\n  ASIGNAR estudiantes = 14\n  ASIGNAR grupos = estudiantes / 4\n  ASIGNAR sobran = estudiantes % 4\n  ESCRIBIR grupos, sobran\nFIN",
    deskCheck: [
      { step: "Paso 1", state: "estudiantes = 14", output: "-" },
      { step: "Paso 2", state: "grupos = 3 (entero)", output: "-" },
      { step: "Paso 3", state: "sobran = 2", output: "3 y sobran 2" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "establecer valor = %1", "multiplicar valor por %1", "restar %1 al valor"],
    challengeTitle: "Desafío 10: Calcula 15 usando operadores aritméticos",
    objective: "Llegar a la meta en máximo 12 pasos logrando que 'Valor / Dato' sea exactamente 15.",
    instructions: "1. Usa 'establecer valor', 'multiplicar valor por' o 'restar al valor' para llegar a 15.\n2. Por ejemplo: 4 * 4 - 1 = 15.\n3. Avanza hasta la meta en (5, 2) en 12 pasos o menos.\n4. Ejecuta y comprueba.",
    extra: "Prueba otra combinación aritmética distinta que también dé como resultado 15.",
    hints: [
      "Intenta establecer 4, multiplicar por 4 (da 16) y restar 1 (da 15).",
      "El valor al llegar a (5, 2) debe ser exactamente 15.",
      "No superes los 12 pasos."
    ],
    goalIcon: "➕",
    lab: {
      mode: "exact_value",
      targetValue: 15,
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos con Valor / Dato exactamente igual a 15.",
      start: { x: 1, y: 4, dir: 0 },
      goal: { x: 5, y: 2 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "var_set_value", "op_mul_value", "op_sub_value"],
      messages: {
        stepLimit: "Excediste los 12 pasos. Revisa tu recorrido.",
        goalNotReached: "No llegaste a la meta en (5, 2).",
        missingCondition: "El valor en la meta debe ser exactamente 15. Revisa tus operaciones aritméticas."
      }
    }
  },
  {
    id: 11,
    level: 4,
    title: "Operadores de comparación",
    learningGoal: "Comparar valores usando mayor que (>), menor que (<), igualdad (=) e inequidad, obteniendo resultados de verdadero o falso.",
    conceptDiscovery: "Comparar si tu puntaje (85) es mayor que el puntaje mínimo (70) responde con un simple VERDADERO o FALSO.",
    theory: "• Comparar consiste en confrontar dos valores para saber cómo se relacionan.\n• Operadores frecuentes: mayor que (>), menor que (<), mayor o igual (>=), menor o igual (<=), igual (=) y distinto (!=).\n• Toda comparación produce un valor lógico: VERDADERO o FALSO.\n• Se usan para tomar decisiones basadas en cantidades, edades, precios o puntajes.",
    workedExample: {
      problem: "Comprobar si un juego requiere al menos 10 puntos y el jugador tiene 10 puntos.",
      steps: "1. puntajes_jugador = 10, minimo = 10.\n2. Evaluamos puntajes_jugador >= minimo.\n3. Como 10 es igual a 10, el resultado es VERDADERO."
    },
    pseudocode: "INICIO\n  ASIGNAR puntaje = 10\n  ASIGNAR meta_puntos = 10\n  ASIGNAR puede_avanzar = (puntaje >= meta_puntos)\n  ESCRIBIR puede_avanzar\nFIN",
    deskCheck: [
      { step: "Variables", state: "puntaje=10, meta_puntos=10", output: "-" },
      { step: "Comparación", state: "10 >= 10 -> VERDADERO", output: "VERDADERO" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "establecer valor = %1", "comparar valor > %1"],
    challengeTitle: "Desafío 11: Compara si tu valor es mayor que 8",
    objective: "Llegar a la meta en máximo 12 pasos con un valor mayor que 8 y habiendo evaluado la comparación.",
    instructions: "1. Asigna un número mayor que 8 (por ejemplo, 12).\n2. Usa el bloque 'comparar valor > 8'.\n3. Avanza hasta la meta en (5, 4) en 12 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "¿Qué devolvería 'comparar valor > 8' si tu valor fuera 8?",
    hints: [
      "Establece un valor como 10 o 12 y luego usa 'comparar valor > 8'.",
      "Asegúrate de llegar a (5, 4) sin exceder 12 pasos.",
      "Revisa que no queden bloques sueltos."
    ],
    goalIcon: "⚖️",
    lab: {
      mode: "compare_gt",
      threshold: 8,
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos con Valor / Dato > 8 y comparación ejecutada.",
      start: { x: 1, y: 1, dir: 2 },
      goal: { x: 5, y: 4 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "var_set_value", "cmp_gt_8"],
      messages: {
        stepLimit: "Superaste los 12 pasos. Acorta la ruta.",
        goalNotReached: "No llegaste a la meta en (5, 4).",
        missingCondition: "Necesitas un valor mayor que 8 y usar el bloque de comparación 'valor > 8'."
      }
    }
  },
  {
    id: 12,
    level: 4,
    title: "Operadores lógicos",
    learningGoal: "Comprender y combinar condiciones mediante Y (AND), O (OR) y NO (NOT) para resolver situaciones con varias reglas.",
    conceptDiscovery: "Para salir al recreo: 'Y (AND)' exige terminar la tarea Y que toque el timbre; 'O (OR)' basta con lluvia O granizo; 'NO (NOT)' invierte lo que tienes.",
    theory: "• Los operadores lógicos combinan o niegan condiciones.\n• Y (AND): es VERDADERO solo si todas las condiciones unidas son VERDADERAS.\n• O (OR): es VERDADERO si al menos una de las condiciones es VERDADERA.\n• NO (NOT): invierte el valor lógico (cambia VERDADERO por FALSO y viceversa).",
    workedExample: {
      problem: "Entrar a un club de lectura si tienes permiso Y traes tu carné.",
      steps: "1. permiso = VERDADERO, carne = FALSO.\n2. Evaluamos permiso Y carne.\n3. Como falta el carné, el resultado es FALSO."
    },
    pseudocode: "INICIO\n  ASIGNAR tiene_permiso = VERDADERO\n  ASIGNAR tiene_carne = FALSO\n  ASIGNAR entra = tiene_permiso Y tiene_carne\n  ESCRIBIR entra\nFIN",
    deskCheck: [
      { step: "Condiciones", state: "permiso=V, carne=F", output: "-" },
      { step: "Operador Y", state: "V Y F -> FALSO", output: "FALSO" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "condición Y (camino libre Y valor >= 5)", "establecer valor = %1"],
    challengeTitle: "Desafío 12: Condición lógica Y (camino libre y valor >= 5)",
    objective: "Llegar a la meta en máximo 12 pasos con un valor >= 5 y comprobando la condición lógica Y.",
    instructions: "1. Asigna un valor mayor o igual a 5 (por ejemplo, 5).\n2. Usa el bloque 'si camino libre Y valor >= 5' para avanzar.\n3. Llega a la meta en (5, 3) en 12 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "¿Qué pasaría si el valor fuera 3 en lugar de 5 al evaluar 'camino libre Y valor >= 5'?",
    hints: [
      "Primero establece un valor >= 5 (como 5 o 7).",
      "Usa el bloque de condición lógica Y antes de avanzar.",
      "Revisa el camino desde (1, 3) hasta (5, 3)."
    ],
    goalIcon: "🔗",
    lab: {
      mode: "logic_and",
      minVal: 5,
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos con Valor / Dato >= 5 y condición Y evaluada.",
      start: { x: 1, y: 3, dir: 1 },
      goal: { x: 5, y: 3 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "var_set_value", "logic_if_and"],
      messages: {
        stepLimit: "Excediste los 12 pasos permitidos.",
        goalNotReached: "No llegaste a la meta en (5, 3).",
        missingCondition: "Asegúrate de tener Valor / Dato >= 5 y usar el bloque de condición lógica Y."
      }
    }
  },

  // ================= NIVEL 5: DECISIONES Y CONDICIONES =================
  {
    id: 13,
    level: 5,
    title: "Condiciones simples (SI)",
    learningGoal: "Comprender cómo funciona la estructura SI, qué ocurre cuando es verdadera o falsa y su relación con las comparaciones.",
    conceptDiscovery: "Si hay un charco frente a ti, saltas; si no hay charco, sigues caminando normal.",
    theory: "• Una condición es una pregunta o prueba lógica que se evalúa como VERDADERA o FALSA.\n• La estructura SI ejecuta su bloque interno únicamente cuando la condición es VERDADERA.\n• Si la condición es FALSA, se salta el bloque interno y continúa el programa.\n• Las comparaciones suelen formar la condición dentro de un SI.",
    workedExample: {
      problem: "Mostrar '¡Aprobaste!' solo si la nota es mayor o igual a 11.",
      steps: "1. nota = 15.\n2. Condición: nota >= 11 es VERDADERA.\n3. Se ejecuta la acción de mostrar '¡Aprobaste!'."
    },
    pseudocode: "INICIO\n  ASIGNAR nota = 15\n  SI nota >= 11 ENTONCES\n    ESCRIBIR '¡Aprobaste!'\n  FIN SI\nFIN",
    deskCheck: [
      { step: "Entrada", state: "nota = 15", output: "-" },
      { step: "SI nota >= 11", state: "15 >= 11 es VERDADERO", output: "¡Aprobaste!" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "si hay camino adelante"],
    challengeTitle: "Desafío 13: Avanza usando condición simple (SI)",
    objective: "Usar 'si hay camino adelante' para avanzar y llegar a la meta en máximo 12 pasos.",
    instructions: "1. Coloca 'si hay camino adelante' y pon 'avanzar ⬆' adentro.\n2. Añade los giros necesarios para rodear los muros.\n3. Llega a la meta en (5, 5) en 12 pasos o menos.\n4. Ejecuta y comprueba.",
    extra: "Observa qué ocurre cuando el bloque 'si hay camino adelante' evalúa un muro.",
    hints: [
      "Usa 'si hay camino adelante' para avanzar por los tramos libres.",
      "Gira cuando el camino enfrente esté bloqueado.",
      "La meta está en (5, 5)."
    ],
    goalIcon: "🚦",
    lab: {
      mode: "simple_if",
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos usando 'si hay camino adelante'.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 5 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_if_path"],
      messages: {
        stepLimit: "Superaste los 12 pasos. Revisa tu ruta.",
        goalNotReached: "No llegaste a la meta en (5, 5).",
        missingCondition: "Utiliza el bloque 'si hay camino adelante' en tu solución."
      }
    }
  },
  {
    id: 14,
    level: 5,
    title: "Decisiones dobles (SI - SINO)",
    learningGoal: "Diseñar decisiones con dos caminos excluyentes (SI - SINO), organizar instrucciones y evitar decisiones contradictorias.",
    conceptDiscovery: "En un cruce con dos caminos: SI hay paso libre, avanzas; SINO (si está bloqueado), giras.",
    theory: "• Una decisión doble (SI - SINO) define dos rutas: una cuando la condición es VERDADERA y otra cuando es FALSA.\n• Solo una de las dos ramas se ejecuta en cada evaluación.\n• Evita contradicciones asegurándote de que cada rama haga lo que realmente corresponde a su caso.",
    workedExample: {
      problem: "Determinar si un número es par o impar usando el residuo al dividir entre 2.",
      steps: "1. numero = 7.\n2. Evaluamos numero % 2 = 0.\n3. Como 7 % 2 es 1 (no 0), es FALSO y entra al SINO: 'Es impar'."
    },
    pseudocode: "INICIO\n  ASIGNAR numero = 7\n  SI numero % 2 = 0 ENTONCES\n    ESCRIBIR 'Es par'\n  SINO\n    ESCRIBIR 'Es impar'\n  FIN SI\nFIN",
    deskCheck: [
      { step: "Entrada", state: "numero = 7", output: "-" },
      { step: "SI numero % 2 = 0", state: "1 = 0 es FALSO -> rama SINO", output: "Es impar" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "repetir", "si hay camino adelante / si no"],
    challengeTitle: "Desafío 14: Avanza SI hay camino, SINO gira",
    objective: "Usar 'si hay camino adelante / si no' dentro de una repetición para llegar a la meta en máximo 12 pasos.",
    instructions: "1. Coloca 'si hay camino adelante / si no' dentro de 'repetir'.\n2. En 'hacer', pon 'avanzar ⬆'; en 'si no', pon un giro.\n3. Llega a la meta en (5, 1) en 12 pasos o menos.\n4. Ejecuta y observa.",
    extra: "¿Qué pasaría si en 'si no' pusieras 'avanzar ⬆' en vez de girar?",
    hints: [
      "Usa 'repetir' con 'si hay camino adelante / si no' adentro.",
      "Cuando no haya camino adelante, el robot girará hacia el lado libre.",
      "La meta está en (5, 1)."
    ],
    goalIcon: "🔀",
    lab: {
      mode: "if_else",
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos usando 'si hay camino adelante / si no'.",
      start: { x: 1, y: 3, dir: 0 },
      goal: { x: 5, y: 1 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 0, 0, 0, 1],
        [1, 1, 0, 1, 1, 1, 1],
        [1, 0, 0, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"],
      messages: {
        stepLimit: "Excediste los 12 pasos. Ajusta tu bucle y decisión.",
        goalNotReached: "No alcanzaste la meta en (5, 1).",
        missingCondition: "Debes usar el bloque 'si hay camino adelante / si no'."
      }
    }
  },
  {
    id: 15,
    level: 5,
    title: "Condiciones múltiples y anidadas",
    learningGoal: "Evaluar varias posibilidades con SI - SINO SI - SINO, organizar condiciones dentro de otras y cuidar el orden de evaluación.",
    conceptDiscovery: "Al clasificar edades: si es menor de 12 es niño; si no, si es menor de 18 es adolescente; si no, es adulto.",
    theory: "• Las condiciones múltiples (SI - SINO SI - SINO) revisan varias opciones en orden hasta encontrar la primera verdadera.\n• Las condiciones anidadas colocan una decisión dentro de otra para afinar un criterio.\n• El orden de evaluación es clave: si revisas mal el orden, un caso puede caer en el grupo equivocado.",
    workedExample: {
      problem: "Clasificar una calificación de 0 a 20 en Excelente (>=18), Bueno (>=14) o En proceso (<14).",
      steps: "1. calificacion = 16.\n2. ¿>= 18? Falso.\n3. ¿>= 14? Verdadero -> 'Bueno'."
    },
    pseudocode: "INICIO\n  ASIGNAR calificacion = 16\n  SI calificacion >= 18 ENTONCES\n    ESCRIBIR 'Excelente'\n  SINO SI calificacion >= 14 ENTONCES\n    ESCRIBIR 'Bueno'\n  SINO\n    ESCRIBIR 'En proceso'\n  FIN SI\nFIN",
    deskCheck: [
      { step: "Entrada", state: "calificacion = 16", output: "-" },
      { step: "Evaluación", state: "No >=18; sí >=14", output: "Bueno" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "repetir", "si hay camino adelante / si no"],
    challengeTitle: "Desafío 15: Decisiones encadenadas en laberinto en Z",
    objective: "Llegar a la meta en máximo 14 pasos combinando repetición y decisión doble.",
    instructions: "1. Observa el recorrido en forma de Z desde (1, 1) hasta (5, 5).\n2. Combina 'repetir' y 'si hay camino adelante / si no'.\n3. Completa el recorrido en 14 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "¿Por qué es importante el orden de los giros en un camino con varias esquinas?",
    hints: [
      "Avanza por la fila 1 hasta (3, 1), baja por la columna 3 hasta (3, 3) y ve a (5, 3) y (5, 5).",
      "Usa 'repetir' y 'si hay camino adelante / si no' para resolverlo.",
      "Cuenta tus pasos para no superar 14."
    ],
    goalIcon: "🌲",
    lab: {
      mode: "if_else",
      maxSteps: 14,
      conditionText: "Llegar a la meta en máximo 14 pasos usando 'si hay camino adelante / si no'.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 5 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"],
      messages: {
        stepLimit: "Superaste los 14 pasos. Revisa la secuencia de decisiones.",
        goalNotReached: "No llegaste a la meta en (5, 5).",
        missingCondition: "Debes usar el bloque 'si hay camino adelante / si no'."
      }
    }
  },

  // ================= NIVEL 6: REPETICIONES Y CICLOS =================
  {
    id: 16,
    level: 6,
    title: "¿Qué son los ciclos y las repeticiones?",
    learningGoal: "Entender qué es un ciclo y una iteración, por qué conviene repetir con ciclos en vez de copiar a mano y reconocer su inicio, ejecución y fin.",
    conceptDiscovery: "En vez de escribir 'salta' diez veces en una hoja, escribes una sola regla: repite 'salta' 10 veces.",
    theory: "• Un ciclo o bucle repite un bloque de instrucciones varias veces.\n• Cada repetición completa del bloque se llama iteración.\n• Usar ciclos ahorra trabajo, reduce errores al copiar y facilita modificar el programa.\n• Todo ciclo tiene un inicio, una ejecución repetida y una condición o cantidad que lo detiene.",
    workedExample: {
      problem: "Repetir el saludo '¡Listos!' 3 veces.",
      steps: "1. Iteración 1: muestra '¡Listos!'.\n2. Iteración 2: muestra '¡Listos!'.\n3. Iteración 3: muestra '¡Listos!' y termina el ciclo."
    },
    pseudocode: "INICIO\n  REPETIR 3 VECES\n    ESCRIBIR '¡Listos!'\n  FIN REPETIR\nFIN",
    deskCheck: [
      { step: "Iteración 1", state: "Repetición 1 de 3", output: "¡Listos!" },
      { step: "Iteración 2", state: "Repetición 2 de 3", output: "¡Listos!" },
      { step: "Iteración 3", state: "Repetición 3 de 3 (fin)", output: "¡Listos!" }
    ],
    exampleBlocks: ["repetir %1 veces", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 16: Usa un ciclo 'repetir' en pasillo largo",
    objective: "Llegar a la meta en máximo 8 pasos utilizando obligatoriamente el bloque 'repetir'.",
    instructions: "1. Observa cuántas casillas hay en línea recta desde (1, 2) hasta (5, 2).\n2. Coloca 'avanzar ⬆' dentro de un bloque 'repetir'.\n3. Llega a la meta en 8 pasos o menos.\n4. Ejecuta y comprueba.",
    extra: "Compara cuántos bloques necesitaste con 'repetir' frente a poner bloques sueltos.",
    hints: [
      "Debes usar el bloque 'repetir' al menos una vez.",
      "Desde (1, 2) hasta (5, 2) hay 4 casillas de avance.",
      "Coloca 'avanzar ⬆' dentro de 'repetir 4 veces'."
    ],
    goalIcon: "🔁",
    lab: {
      mode: "require_repeat",
      maxSteps: 8,
      conditionText: "Llegar a la meta en máximo 8 pasos usando el bloque 'repetir'.",
      start: { x: 1, y: 2, dir: 1 },
      goal: { x: 5, y: 2 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"],
      messages: {
        stepLimit: "Excediste los 8 pasos. Usa 'repetir' para avanzar directo.",
        goalNotReached: "No llegaste a la meta en (5, 2).",
        missingCondition: "Este tema evalúa el uso de ciclos: arrastra y usa el bloque 'repetir'."
      }
    }
  },
  {
    id: 17,
    level: 6,
    title: "Ciclo PARA (FOR)",
    learningGoal: "Comprender el ciclo PARA, el rol de un contador que sube o baja y cómo calcular cuántas veces se ejecutará.",
    conceptDiscovery: "Contar flexiones del 1 al 5 usando un contador: 1, 2, 3, 4, 5 y te detienes al llegar a 5.",
    theory: "• El ciclo PARA (FOR) repite instrucciones una cantidad conocida de veces.\n• Suele apoyarse en una variable contador que avanza (por ejemplo, de 1 en 1) o retrocede.\n• Saber el valor inicial, el valor final y el paso permite calcular el total de repeticiones.",
    workedExample: {
      problem: "Mostrar los números del 1 al 4 usando un contador i.",
      steps: "1. i = 1 -> muestra 1.\n2. i = 2 -> muestra 2.\n3. i = 3 -> muestra 3.\n4. i = 4 -> muestra 4 y finaliza."
    },
    pseudocode: "INICIO\n  PARA i DESDE 1 HASTA 4 PASO 1 HACER\n    ESCRIBIR i\n  FIN PARA\nFIN",
    deskCheck: [
      { step: "i = 1", state: "Contador en 1", output: "1" },
      { step: "i = 2", state: "Contador en 2", output: "2" },
      { step: "i = 3", state: "Contador en 3", output: "3" },
      { step: "i = 4", state: "Contador en 4 (fin)", output: "4" }
    ],
    exampleBlocks: ["repetir %1 veces", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 17: Contador exacto de 5 iteraciones",
    objective: "Llegar a la meta en máximo 10 pasos usando 'repetir' y logrando un total de 5 avances.",
    instructions: "1. Configura tu repetición para avanzar 5 casillas hasta (5, 4).\n2. Usa el bloque 'repetir'.\n3. Completa en 10 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "Si el contador va de 1 a 5 de 1 en 1, ¿cuántas iteraciones se ejecutan?",
    hints: [
      "Usa el bloque 'repetir' configurado en 5 veces con 'avanzar ⬆' adentro.",
      "La ruta va desde (1, 4) hasta (5, 4).",
      "Revisa que no queden bloques sueltos."
    ],
    goalIcon: "🔢",
    lab: {
      mode: "exact_moves_repeat",
      requiredMoves: 5,
      maxSteps: 10,
      conditionText: "Llegar a la meta usando 'repetir' y realizando exactamente 5 avances (máx. 10 pasos).",
      start: { x: 1, y: 4, dir: 1 },
      goal: { x: 5, y: 4 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"],
      messages: {
        stepLimit: "Superaste los 10 pasos permitidos.",
        goalNotReached: "No llegaste a la meta en (5, 4).",
        missingCondition: "Usa el bloque 'repetir' para realizar exactamente 5 avances hasta la meta."
      }
    }
  },
  {
    id: 18,
    level: 6,
    title: "Ciclo MIENTRAS (WHILE)",
    learningGoal: "Diferenciar PARA y MIENTRAS, definir condiciones de salida y prevenir ciclos infinitos que nunca terminan.",
    conceptDiscovery: "Seguir comiendo cucharadas MIENTRAS quede sopa en el plato; si la condición nunca se vuelve falsa, nunca terminarías.",
    theory: "• El ciclo MIENTRAS (WHILE) repite un bloque mientras una condición sea VERDADERA.\n• A diferencia de PARA, no siempre sabes de antemano cuántas iteraciones ocurrirán.\n• Debe existir una condición de salida o cambio que haga falsa la condición en algún momento.\n• Un ciclo infinito ocurre cuando la condición nunca deja de ser VERDADERA.",
    workedExample: {
      problem: "Contar desde 1 mientras el contador sea menor o igual a 3.",
      steps: "1. contador = 1 (1 <= 3 es Verdadero) -> muestra 1, contador pasa a 2.\n2. contador = 2 (2 <= 3 es Verdadero) -> muestra 2, contador pasa a 3.\n3. contador = 3 (3 <= 3 es Verdadero) -> muestra 3, contador pasa a 4 (4 <= 3 es Falso -> fin)."
    },
    pseudocode: "INICIO\n  ASIGNAR contador = 1\n  MIENTRAS contador <= 3 HACER\n    ESCRIBIR contador\n    ASIGNAR contador = contador + 1\n  FIN MIENTRAS\nFIN",
    deskCheck: [
      { step: "Vuelta 1", state: "contador = 1 -> pasa a 2", output: "1" },
      { step: "Vuelta 2", state: "contador = 2 -> pasa a 3", output: "2" },
      { step: "Vuelta 3", state: "contador = 3 -> pasa a 4 (fin)", output: "3" }
    ],
    exampleBlocks: ["repetir %1 veces", "si hay camino adelante / si no", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 18: Repetición con condición de salida sin choque",
    objective: "Llegar a la meta en máximo 14 pasos combinando 'repetir' y 'si hay camino adelante / si no'.",
    instructions: "1. Usa un ciclo 'repetir' con 'si hay camino adelante / si no' adentro.\n2. Evita avanzar cuando haya muro para no chocar.\n3. Llega a la meta en (5, 1) en 14 pasos o menos.\n4. Ejecuta y comprueba.",
    extra: "¿Cómo evitas que un robot siga chocando contra una pared en un ciclo?",
    hints: [
      "Combina 'repetir' con 'si hay camino adelante / si no'.",
      "En 'hacer' avanza; en 'si no' gira hacia la dirección libre.",
      "La meta está en (5, 1)."
    ],
    goalIcon: "⏳",
    lab: {
      mode: "while_safe",
      maxSteps: 14,
      conditionText: "Llegar a la meta en máximo 14 pasos usando 'repetir' y 'si hay camino adelante / si no'.",
      start: { x: 1, y: 5, dir: 0 },
      goal: { x: 5, y: 1 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 0, 0, 0, 1],
        [1, 1, 0, 1, 1, 1, 1],
        [1, 0, 0, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"],
      messages: {
        stepLimit: "Excediste los 14 pasos. Revisa tu condición de giro.",
        goalNotReached: "No llegaste a la meta en (5, 1).",
        missingCondition: "Usa 'repetir' junto con 'si hay camino adelante / si no'."
      }
    }
  },

  // ================= NIVEL 7: DIAGRAMAS DE FLUJO Y PSEUDOCÓDIGO =================
  {
    id: 19,
    level: 7,
    title: "Introducción a los diagramas de flujo",
    learningGoal: "Conocer qué es un diagrama de flujo, sus ventajas visuales y el significado de símbolos básicos (inicio/fin, proceso, decisión y flechas).",
    conceptDiscovery: "Un diagrama de flujo es como el mapa del metro: muestra estaciones (pasos), desvíos (decisiones) y flechas que indican el sentido del viaje.",
    theory: "• Un diagrama de flujo representa un algoritmo de forma gráfica usando figuras conectadas por flechas.\n• Facilita entender la lógica de un vistazo antes de escribir código.\n• Símbolos principales: óvalo para inicio/fin, rectángulo para procesos, rombo para decisiones y flechas para el flujo.",
    workedExample: {
      problem: "Representar gráficamente encender una lámpara si está oscura.",
      steps: "1. [Inicio] -> flecha.\n2. <¿Está oscuro?>: si es Sí -> [Encender lámpara]; si es No -> [No hacer nada].\n3. Flecha hacia [Fin]."
    },
    pseudocode: "INICIO\n  SI esta_oscuro ENTONCES\n    ENCENDER lampara\n  FIN SI\nFIN",
    deskCheck: [
      { step: "Inicio -> Rombo", state: "Evaluando esta_oscuro", output: "-" },
      { step: "Rama Sí -> Fin", state: "Lampara encendida", output: "Luz activa" }
    ],
    exampleBlocks: ["avanzar ⬆", "girar izquierda ↺", "girar derecha ↻", "si hay camino adelante"],
    challengeTitle: "Desafío 19: Sigue el diagrama de flujo hasta la meta",
    objective: "Seguir la ruta del diagrama y llegar a la meta en (4, 5) en máximo 12 pasos.",
    instructions: "1. Sigue el camino desde (1, 1) hacia (4, 5).\n2. Usa 'si hay camino adelante' para avanzar con seguridad.\n3. Completa en 12 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "Identifica qué casillas actúan como desvíos o giros en el mapa.",
    hints: [
      "Avanza en fila 1 a (3, 1), baja a (3, 3), ve a (4, 3) y baja a (4, 5).",
      "Usa 'si hay camino adelante' al avanzar.",
      "Mantente en 12 pasos o menos."
    ],
    goalIcon: "📊",
    lab: {
      mode: "simple_if",
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos usando 'si hay camino adelante'.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 4, y: 5 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_if_path"],
      messages: {
        stepLimit: "Superaste los 12 pasos del diagrama.",
        goalNotReached: "No llegaste a la meta en (4, 5).",
        missingCondition: "Usa 'si hay camino adelante' en tu algoritmo."
      }
    }
  },
  {
    id: 20,
    level: 7,
    title: "Construcción de diagramas de flujo",
    learningGoal: "Convertir instrucciones en un diagrama de flujo bien conectado con operaciones, condiciones y ciclos.",
    conceptDiscovery: "Al armar un diagrama para saber si aprobaste un examen, primero calculas el promedio, luego decides si es >= 11 y finalmente muestras el resultado.",
    theory: "• Para construir un diagrama de flujo, primero ordena las acciones y luego asígnales su símbolo.\n• Las operaciones y asignaciones van en rectángulos de proceso.\n• Las preguntas de verdadero/falso van en rombos de decisión con salidas etiquetadas (Sí/No).\n• Los ciclos regresan con una flecha hacia el punto donde se repite la acción.",
    workedExample: {
      problem: "Determinar si un estudiante aprobó con promedio >= 11.",
      steps: "1. Inicio -> Leer promedio.\n2. Decisión: ¿promedio >= 11?\n3. Sí -> Mostrar 'Aprobado'; No -> Mostrar 'Desaprobado' -> Fin."
    },
    pseudocode: "INICIO\n  LEER promedio\n  SI promedio >= 11 ENTONCES\n    ESCRIBIR 'Aprobado'\n  SINO\n    ESCRIBIR 'Desaprobado'\n  FIN SI\nFIN",
    deskCheck: [
      { step: "Entrada", state: "promedio = 14", output: "-" },
      { step: "Decisión >= 11", state: "14 >= 11 es VERDADERO", output: "Aprobado" }
    ],
    exampleBlocks: ["repetir %1 veces", "si hay camino adelante / si no", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 20: Diagrama con ciclo y decisión doble",
    objective: "Llegar a la meta en (5, 2) en máximo 12 pasos combinando 'repetir' y 'si hay camino adelante / si no'.",
    instructions: "1. Organiza la ruta desde (1, 5) hasta (5, 2).\n2. Usa 'repetir' y 'si hay camino adelante / si no'.\n3. Completa en 12 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "¿Qué símbolo de diagrama de flujo representa 'si hay camino adelante / si no'?",
    hints: [
      "El rombo de decisión representa la condición SI/SINO.",
      "Combina 'repetir' con 'si hay camino adelante / si no'.",
      "La meta está en (5, 2)."
    ],
    goalIcon: "🗺️",
    lab: {
      mode: "if_else",
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos usando 'si hay camino adelante / si no'.",
      start: { x: 1, y: 5, dir: 1 },
      goal: { x: 5, y: 2 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"],
      messages: {
        stepLimit: "Excediste los 12 pasos. Revisa el flujo.",
        goalNotReached: "No llegaste a la meta en (5, 2).",
        missingCondition: "Debes usar el bloque 'si hay camino adelante / si no'."
      }
    }
  },
  {
    id: 21,
    level: 7,
    title: "Introducción al pseudocódigo",
    learningGoal: "Entender qué es el pseudocódigo, compararlo con lenguaje cotidiano y código, y usar palabras clave como INICIO, FIN, LEER, ESCRIBIR y ASIGNAR.",
    conceptDiscovery: "El pseudocódigo es como un borrador limpio en español estructurado: más ordenado que hablar normal, pero sin preocuparte todavía por los signos de un lenguaje específico.",
    theory: "• El pseudocódigo describe un algoritmo usando un lenguaje estructurado cercano al español.\n• Es un puente entre la idea cotidiana y un lenguaje de programación o bloques.\n• Palabras clave habituales: INICIO, FIN, LEER (entrada), ESCRIBIR (salida) y ASIGNAR (guardar valor).\n• También expresa condiciones (SI/SINO) y ciclos (REPETIR/MIENTRAS/PARA) con sangría clara.",
    workedExample: {
      problem: "Pedir un número, sumarle 5 y mostrar el resultado en pseudocódigo.",
      steps: "1. Leemos el número ingresado.\n2. Asignamos a 'resultado' el valor de 'numero + 5'.\n3. Escribimos 'resultado'."
    },
    pseudocode: "INICIO\n  LEER numero\n  ASIGNAR resultado = numero + 5\n  ESCRIBIR resultado\nFIN",
    deskCheck: [
      { step: "LEER numero", state: "numero = 10", output: "-" },
      { step: "ASIGNAR resultado", state: "resultado = 15", output: "-" },
      { step: "ESCRIBIR", state: "Fin del algoritmo", output: "15" }
    ],
    exampleBlocks: ["ASIGNAR valor = %1", "ESCRIBIR valor (salida)", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 21: Traduce ASIGNAR y ESCRIBIR a tu algoritmo",
    objective: "Llegar a la meta en (5, 3) en máximo 12 pasos usando 'ASIGNAR valor' y 'ESCRIBIR valor (salida)'.",
    instructions: "1. Asigna un valor a tu variable (por ejemplo, 8).\n2. Avanza hasta la meta en (5, 3).\n3. Usa 'ESCRIBIR valor (salida)' para mostrar el resultado final.\n4. Mantente en 12 pasos o menos.",
    extra: "Compara las palabras ASIGNAR y ESCRIBIR con los bloques que utilizaste.",
    hints: [
      "Usa 'ASIGNAR valor = 8' y luego 'ESCRIBIR valor (salida)'.",
      "Avanza desde (1, 1) hasta (5, 3) sin chocar.",
      "No superes los 12 pasos."
    ],
    goalIcon: "📝",
    lab: {
      mode: "pseudo_io",
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos usando ASIGNAR y ESCRIBIR.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 3 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "var_set_value", "pseudo_write"],
      messages: {
        stepLimit: "Excediste los 12 pasos permitidos.",
        goalNotReached: "No llegaste a la meta en (5, 3).",
        missingCondition: "Asegúrate de usar 'ASIGNAR valor' y 'ESCRIBIR valor (salida)'."
      }
    }
  },

  // ================= NIVEL 8: INTRODUCCIÓN A LAS ESTRUCTURAS DE DATOS =================
  {
    id: 22,
    level: 8,
    title: "Arreglos y listas",
    learningGoal: "Comprender qué es una estructura de datos, para qué sirven arreglos y listas, cómo funcionan los índices y cómo recorrer sus elementos.",
    conceptDiscovery: "Una lista de útiles es como un casillero numerado: en la posición 1 está el cuaderno, en la 2 el lápiz y en la 3 el borrador.",
    theory: "• Una estructura de datos organiza varios valores para manejarlos de forma ordenada.\n• Un arreglo o lista guarda múltiples elementos bajo un mismo nombre.\n• Cada elemento ocupa una posición o índice, y podemos consultarlos o recorrerlos uno a uno.\n• Sirven para guardar nombres, edades, calificaciones, puntajes o materiales.",
    workedExample: {
      problem: "Guardar las calificaciones [15, 18, 14] en una lista llamada notas.",
      steps: "1. Creamos la lista notas con 3 elementos.\n2. Consultamos cada elemento recorriendo la lista.\n3. Mostramos cada calificación en orden."
    },
    pseudocode: "INICIO\n  ASIGNAR notas = [15, 18, 14]\n  PARA cada elemento EN notas HACER\n    ESCRIBIR elemento\n  FIN PARA\nFIN",
    deskCheck: [
      { step: "Elemento 1", state: "valor = 15", output: "15" },
      { step: "Elemento 2", state: "valor = 18", output: "18" },
      { step: "Elemento 3", state: "valor = 14", output: "14" }
    ],
    exampleBlocks: ["leer dato de casilla (lista)", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 22: Recoge los 3 datos de la lista en el camino",
    objective: "Pasar por las 3 casillas de datos (valor 2 en el mapa) y llegar a la meta en (5, 5) en máximo 14 pasos.",
    instructions: "1. Recorre el camino pasando por las casillas marcadas (2, 1), (4, 3) y (5, 4).\n2. Usa 'leer dato de casilla (lista)' al pisarlas para acumular su valor.\n3. Llega a la meta en (5, 5) en 14 pasos o menos.\n4. Ejecuta y comprueba.",
    extra: "¿Qué representa cada casilla con valor en este recorrido?",
    hints: [
      "Las casillas marcadas con '2' guardan valores que se suman al 'leer dato de casilla (lista)'.",
      "Recoge al menos 2 datos de la lista antes de llegar a (5, 5).",
      "Mantente en 14 pasos o menos."
    ],
    goalIcon: "📋",
    lab: {
      mode: "list_collect",
      minCollected: 2,
      maxSteps: 14,
      conditionText: "Leer al menos 2 casillas de datos de la lista y llegar a la meta en máximo 14 pasos.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 5 },
      cellValues: { "2,1": 3, "4,3": 4, "5,4": 3 },
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 2, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 2, 1, 1],
        [1, 1, 1, 1, 0, 2, 1],
        [1, 1, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "list_read_cell"],
      messages: {
        stepLimit: "Excediste los 14 pasos. Recorre la lista con mayor precisión.",
        goalNotReached: "No llegaste a la meta en (5, 5).",
        missingCondition: "Usa 'leer dato de casilla (lista)' sobre al menos 2 casillas de datos antes de llegar a la meta."
      }
    }
  },
  {
    id: 23,
    level: 8,
    title: "Búsqueda de información",
    learningGoal: "Entender qué es buscar en una lista, aplicar la búsqueda secuencial o lineal, identificar si existe un elemento o su posición y qué pasa si no está.",
    conceptDiscovery: "Buscar una llave en un llavero probando llave por llave desde la primera hasta encontrarla es una búsqueda secuencial.",
    theory: "• Buscar información consiste en revisar una colección para saber si un dato está presente o dónde se ubica.\n• La búsqueda secuencial o lineal revisa los elementos uno por uno desde el inicio.\n• Si encontramos el dato, registramos que existe o su posición; si llegamos al final sin hallarlo, informamos que no se encuentra.",
    workedExample: {
      problem: "Buscar el número 25 en la lista [10, 25, 40].",
      steps: "1. Revisamos posición 1 (10): no es 25.\n2. Revisamos posición 2 (25): ¡encontrado en la posición 2!\n3. Detenemos la búsqueda y mostramos el resultado."
    },
    pseudocode: "INICIO\n  ASIGNAR lista = [10, 25, 40]\n  ASIGNAR buscado = 25\n  PARA cada elemento EN lista HACER\n    SI elemento = buscado ENTONCES\n      ESCRIBIR 'Encontrado'\n    FIN SI\n  FIN PARA\nFIN",
    deskCheck: [
      { step: "Revisa 10", state: "10 = 25 (Falso)", output: "-" },
      { step: "Revisa 25", state: "25 = 25 (Verdadero)", output: "Encontrado" }
    ],
    exampleBlocks: ["leer dato de casilla (lista)", "marcar elemento encontrado", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 23: Búsqueda secuencial del dato clave (7)",
    objective: "Encontrar la casilla de valor 7 usando 'leer dato de casilla (lista)', marcarla y llegar a la meta en máximo 14 pasos.",
    instructions: "1. Revisa las casillas marcadas en el recorrido.\n2. Al leer la casilla cuyo valor es 7, usa 'marcar elemento encontrado'.\n3. Llega a la meta en (5, 2) en 14 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "¿Por qué la búsqueda secuencial revisa los elementos uno por uno?",
    hints: [
      "Al pasar por una casilla con valor, usa 'leer dato de casilla (lista)' para ver cuánto vale.",
      "La casilla (3, 1) tiene valor 7; márcala con 'marcar elemento encontrado'.",
      "Luego avanza hasta la meta en (5, 2)."
    ],
    goalIcon: "🔎",
    lab: {
      mode: "linear_search",
      targetCellKey: "3,1",
      maxSteps: 14,
      conditionText: "Leer y marcar la casilla clave (3,1) de valor 7 y llegar a la meta en máximo 14 pasos.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 2 },
      cellValues: { "2,1": 3, "3,1": 7, "4,2": 2 },
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 2, 2, 1, 1, 1],
        [1, 1, 1, 1, 2, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "list_read_cell", "search_mark_found"],
      messages: {
        stepLimit: "Superaste los 14 pasos en tu búsqueda.",
        goalNotReached: "No llegaste a la meta en (5, 2).",
        missingCondition: "Debes leer la casilla de valor 7 en (3,1) y usar 'marcar elemento encontrado'."
      }
    }
  },
  {
    id: 24,
    level: 8,
    title: "Ordenamiento de información",
    learningGoal: "Comprender el orden ascendente y descendente, comparar elementos, conocer el intercambio y el método burbuja (Bubble Sort) y detectar si hay orden.",
    conceptDiscovery: "Ordenar a tus compañeros de menor a mayor estatura comparando de dos en dos y cambiando de lugar a quienes estén al revés es parecido a la burbuja.",
    theory: "• Ordenar es organizar datos según un criterio, como ascendente (menor a mayor) o descendente (mayor a menor).\n• Ordenar facilita buscar información y comparar resultados.\n• En el ordenamiento por intercambio o método burbuja (Bubble Sort) se comparan pares vecinos y se intercambian si están desordenados.",
    workedExample: {
      problem: "Ordenar de menor a mayor el par [9, 4] con intercambio.",
      steps: "1. Comparamos 9 y 4.\n2. Como 9 > 4, intercambiamos sus posiciones.\n3. La lista queda [4, 9], ya ordenada."
    },
    pseudocode: "INICIO\n  ASIGNAR a = 9, b = 4\n  SI a > b ENTONCES\n    INTERCAMBIAR a y b\n  FIN SI\n  ESCRIBIR a, b\nFIN",
    deskCheck: [
      { step: "Inicio", state: "a = 9, b = 4", output: "-" },
      { step: "Intercambio", state: "a = 4, b = 9", output: "4, 9" }
    ],
    exampleBlocks: ["intercambiar valores (burbuja)", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 24: Intercambio de valores al avanzar a la meta",
    objective: "Llegar a la meta en (5, 4) en máximo 12 pasos realizando al menos un 'intercambiar valores (burbuja)'.",
    instructions: "1. Usa 'intercambiar valores (burbuja)' durante tu recorrido.\n2. Avanza desde (1, 2) hasta la meta en (5, 4).\n3. Mantente en 12 pasos o menos.\n4. Ejecuta y comprueba.",
    extra: "¿Por qué el intercambio de dos elementos es la operación base del ordenamiento burbuja?",
    hints: [
      "Incluye el bloque 'intercambiar valores (burbuja)' en tu algoritmo.",
      "La meta está en (5, 4); revisa los giros en el camino.",
      "No superes los 12 pasos."
    ],
    goalIcon: "🫧",
    lab: {
      mode: "bubble_swap",
      maxSteps: 12,
      conditionText: "Ejecutar 'intercambiar valores (burbuja)' y llegar a la meta en máximo 12 pasos.",
      start: { x: 1, y: 2, dir: 1 },
      goal: { x: 5, y: 4 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "sort_swap_step"],
      messages: {
        stepLimit: "Excediste los 12 pasos. Optimiza el recorrido.",
        goalNotReached: "No llegaste a la meta en (5, 4).",
        missingCondition: "Debes usar el bloque 'intercambiar valores (burbuja)' para completar este tema."
      }
    }
  },

  // ================= NIVEL 9: DISEÑO, ANÁLISIS Y OPTIMIZACIÓN DE ALGORITMOS =================
  {
    id: 25,
    level: 9,
    title: "Prueba de escritorio y seguimiento de algoritmos",
    learningGoal: "Realizar pruebas de escritorio manuales, anotar el cambio de variables en cada paso, armar tablas de seguimiento y probar distintos datos.",
    conceptDiscovery: "Hacer una prueba de escritorio es como simular una partida anotando en papel cada jugada y cada cambio de puntaje antes de jugarla en la consola.",
    theory: "• Una prueba de escritorio consiste en ejecutar un algoritmo a mano, paso a paso, siguiendo sus reglas.\n• Permite registrar cómo cambian las variables y qué salidas se producen en cada momento.\n• Probar con diferentes valores de entrada ayuda a verificar si el algoritmo funciona en distintos escenarios.",
    workedExample: {
      problem: "Seguir un algoritmo que suma 3 a una variable x que empieza en 2.",
      steps: "1. x inicia en 2.\n2. x = 2 + 3 -> x vale 5.\n3. Se muestra 5 como salida."
    },
    pseudocode: "INICIO\n  ASIGNAR x = 2\n  ASIGNAR x = x + 3\n  ESCRIBIR x\nFIN",
    deskCheck: [
      { step: "Asignar x = 2", state: "x = 2", output: "-" },
      { step: "x = x + 3", state: "x = 5", output: "-" },
      { step: "ESCRIBIR x", state: "x = 5", output: "5" }
    ],
    exampleBlocks: ["anotar traza en prueba de escritorio", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 25: Seguimiento paso a paso con traza",
    objective: "Llegar a la meta en (4, 1) en máximo 10 pasos registrando al menos una anotación de prueba de escritorio.",
    instructions: "1. Haz el seguimiento de tu ruta paso a paso.\n2. Usa 'anotar traza en prueba de escritorio'.\n3. Llega a la meta en (4, 1) en 10 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "Anota en el indicador de posición las coordenadas que visitó el robot.",
    hints: [
      "Usa 'anotar traza en prueba de escritorio' y llega a (4, 1).",
      "El robot empieza en (1, 4) mirando hacia arriba.",
      "No superes los 10 pasos."
    ],
    goalIcon: "🧮",
    lab: {
      mode: "desk_trace",
      maxSteps: 10,
      conditionText: "Anotar traza de prueba de escritorio y llegar a la meta en máximo 10 pasos.",
      start: { x: 1, y: 4, dir: 0 },
      goal: { x: 4, y: 1 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "desk_trace_log"],
      messages: {
        stepLimit: "Superaste los 10 pasos en tu prueba de escritorio.",
        goalNotReached: "No llegaste a la meta en (4, 1).",
        missingCondition: "Usa 'anotar traza en prueba de escritorio' para registrar el seguimiento."
      }
    }
  },
  {
    id: 26,
    level: 9,
    title: "Detección y corrección de errores",
    learningGoal: "Distinguir errores lógicos y de escritura, identificar casos normales y casos borde, detectar ciclos infinitos y corregir fallos.",
    conceptDiscovery: "Si tu programa funciona bien en casos normales pero falla justo en el límite (como cuando el contador llega a 0), encontraste un caso borde.",
    theory: "• Un error lógico ocurre cuando el programa corre sin fallar de sintaxis, pero el resultado es incorrecto por mal razonamiento.\n• Los casos normales son situaciones habituales; los casos borde son límites o situaciones especiales (como 0 elementos o una pared justo enfrente).\n• Detectar y corregir fallos (depurar) asegura que la solución sea confiable.",
    workedExample: {
      problem: "Detectar por qué un robot choca con un muro al avanzar 4 casillas si solo hay 2 libres.",
      steps: "1. Caso borde: hay un muro en la tercera casilla.\n2. Avanzar 4 veces rompe la regla del camino.\n3. Corregimos a 2 avances y un giro."
    },
    pseudocode: "INICIO\n  REPETIR 2 VECES\n    AVANZAR\n  FIN REPETIR\n  GIRAR derecha\nFIN",
    deskCheck: [
      { step: "Error previo", state: "4 avances -> choca en 3", output: "Error WALL" },
      { step: "Corrección", state: "2 avances + giro", output: "Sin choque" }
    ],
    exampleBlocks: ["repetir %1 veces", "si hay camino adelante / si no", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 26: Evita el caso borde del muro en la esquina",
    objective: "Llegar a la meta en (5, 5) en máximo 12 pasos sin chocar en los giros del borde.",
    instructions: "1. Cuidado con los giros cerca de los muros.\n2. Usa 'si hay camino adelante / si no' para proteger tus avances.\n3. Llega a (5, 5) en 12 pasos o menos.\n4. Ejecuta y comprueba.",
    extra: "¿Cuál sería un caso borde en este pasillo?",
    hints: [
      "Usa 'si hay camino adelante / si no' para evitar chocar.",
      "Revisa la ruta desde (1, 1) hasta (5, 5).",
      "Mantente en 12 pasos o menos."
    ],
    goalIcon: "🛠️",
    lab: {
      mode: "if_else",
      maxSteps: 12,
      conditionText: "Llegar a la meta en máximo 12 pasos usando 'si hay camino adelante / si no'.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 5 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 1, 1, 1, 1],
        [1, 1, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"],
      messages: {
        stepLimit: "Excediste los 12 pasos. Depura la cantidad de movimientos.",
        goalNotReached: "No llegaste a la meta en (5, 5).",
        missingCondition: "Utiliza 'si hay camino adelante / si no' para depurar el avance."
      }
    }
  },
  {
    id: 27,
    level: 9,
    title: "Eficiencia y optimización de algoritmos",
    learningGoal: "Diferenciar solución correcta y solución eficiente, comparar algoritmos, entender tiempo y memoria, e introducir Big O: O(1), O(n) y O(n²).",
    conceptDiscovery: "Buscar un nombre en una hoja suelta toma un instante (O(1)); revisar una lista de n nombres uno por uno crece con n (O(n)); comparar todos contra todos crece mucho más rápido (O(n²)).",
    theory: "• Un algoritmo correcto resuelve el problema; un algoritmo eficiente lo hace usando pocos pasos o poca memoria.\n• Al crecer el tamaño del problema (n), el número de operaciones puede crecer de distintas maneras.\n• Notación Big O (idea intuitiva): O(1) es tiempo constante, O(n) crece de forma lineal con n y O(n²) crece de forma cuadrática (por ejemplo, bucles anidados sobre n elementos).\n• Optimizar significa reducir trabajo innecesario manteniendo el resultado correcto.",
    workedExample: {
      problem: "Comparar avanzar 3 casillas con 3 bloques sueltos vs. usar 'repetir 3 veces'.",
      steps: "1. Ambos llegan a la meta (ambos son correctos).\n2. Usar 'repetir' reduce instrucciones repetidas y hace el algoritmo más limpio y fácil de mantener."
    },
    pseudocode: "INICIO\n  REPETIR 3 VECES\n    AVANZAR\n  FIN REPETIR\nFIN",
    deskCheck: [
      { step: "O(1) - Constante", state: "Acceso directo a 1 dato", output: "1 paso" },
      { step: "O(n) - Lineal", state: "Recorre n elementos", output: "Hasta n pasos" },
      { step: "O(n²) - Cuadrático", state: "Pares de n elementos", output: "Hasta n*n pasos" }
    ],
    exampleBlocks: ["repetir %1 veces", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 27: Ruta óptima en máximo 7 pasos",
    objective: "Llegar a la meta en (5, 3) usando como máximo 7 pasos (eficiencia).",
    instructions: "1. Busca el camino más corto desde (1, 3) hasta (5, 3).\n2. Usa 'repetir' para optimizar tu código.\n3. Completa en 7 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "Si el camino tiene 4 casillas, su recorrido lineal es O(n) en el número de casillas.",
    hints: [
      "El camino directo de (1, 3) a (5, 3) toma solo 4 avances.",
      "Usa 'repetir 4 veces' con 'avanzar ⬆'.",
      "No te desvíes para mantenerte en 7 pasos o menos."
    ],
    goalIcon: "⚡",
    lab: {
      mode: "strict_steps",
      maxSteps: 7,
      conditionText: "Llegar a la meta en máximo 7 pasos (ruta eficiente).",
      start: { x: 1, y: 3, dir: 1 },
      goal: { x: 5, y: 3 },
      cellValues: {},
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"],
      messages: {
        stepLimit: "Usaste más de 7 pasos. ¡Optimiza tu ruta para ser más eficiente!",
        goalNotReached: "No llegaste a la meta en (5, 3).",
        missingCondition: "Completa la ruta dentro del límite eficiente de 7 pasos."
      }
    }
  },

  // ================= NIVEL 10: PROYECTOS Y DESAFÍOS ALGORÍTMICOS =================
  {
    id: 28,
    level: 10,
    title: "Diseño de algoritmos para problemas reales",
    learningGoal: "Analizar problemas reales (gastos, puntajes, registros), definir entradas/procesos/salidas, elegir datos y estructuras, descomponer y escribir pseudocódigo.",
    conceptDiscovery: "Para administrar los puntajes de un torneo escolar, primero defines qué datos guardas (nombre y puntos), cómo se suman y cómo se muestra la tabla final.",
    theory: "• Resolver un problema real comienza por comprender bien qué se pide y qué datos existen.\n• Se divide en partes pequeñas, se eligen variables o listas adecuadas y se diseña el algoritmo en pseudocódigo.\n• Combinar operaciones, condiciones y ciclos permite modelar situaciones reales con claridad.",
    workedExample: {
      problem: "Calcular el gasto total de 3 compras registradas en una lista.",
      steps: "1. Entrada: lista de gastos [12, 8, 10], total = 0.\n2. Proceso: sumar cada gasto a total.\n3. Salida: mostrar total = 30."
    },
    pseudocode: "INICIO\n  ASIGNAR gastos = [12, 8, 10]\n  ASIGNAR total = 0\n  PARA cada monto EN gastos HACER\n    ASIGNAR total = total + monto\n  FIN PARA\n  ESCRIBIR total\nFIN",
    deskCheck: [
      { step: "Monto 12", state: "total = 12", output: "-" },
      { step: "Monto 8", state: "total = 20", output: "-" },
      { step: "Monto 10", state: "total = 30", output: "30" }
    ],
    exampleBlocks: ["sumar %1 al valor", "leer dato de casilla (lista)", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 28: Suma de gastos/puntajes en la ruta",
    objective: "Acumular un valor total >= 9 pasando por las casillas de datos y llegar a la meta en (5, 4) en máximo 14 pasos.",
    instructions: "1. Recorre el mapa leyendo los datos o sumando valores hasta alcanzar al menos 9.\n2. Llega a la meta en (5, 4) en 14 pasos o menos.\n3. Ejecuta y comprueba.",
    extra: "¿Cómo adaptarías esta misma lógica para sumar los puntos de un equipo?",
    hints: [
      "Las casillas con '2' tienen valores (5 y 4) que puedes leer con 'leer dato de casilla (lista)' o sumar con 'sumar al valor'.",
      "Asegúrate de que 'Valor / Dato' sea >= 9 al llegar a (5, 4).",
      "No superes los 14 pasos."
    ],
    goalIcon: "🎯",
    lab: {
      mode: "variable_target",
      targetValue: 9,
      maxSteps: 14,
      conditionText: "Llegar a la meta en máximo 14 pasos con Valor / Dato >= 9.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 4 },
      cellValues: { "2,1": 5, "4,2": 4 },
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 2, 0, 1, 1, 1],
        [1, 1, 1, 0, 2, 1, 1],
        [1, 1, 1, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "var_add_value", "list_read_cell"],
      messages: {
        stepLimit: "Excediste los 14 pasos permitidos.",
        goalNotReached: "No llegaste a la meta en (5, 4).",
        missingCondition: "Necesitas acumular un valor >= 9 antes de llegar a la meta."
      }
    }
  },
  {
    id: 29,
    level: 10,
    title: "Algoritmos de búsqueda y resolución de desafíos",
    learningGoal: "Repasar búsqueda secuencial, introducir búsqueda binaria en listas ordenadas, comparar ambos enfoques y elegir el algoritmo adecuado.",
    conceptDiscovery: "Buscar un número en una lista desordenada exige revisar uno por uno; si la lista está ordenada, mirar el medio y descartar la mitad reduce mucho los pasos.",
    theory: "• La búsqueda secuencial funciona en cualquier lista, orden esté o no, revisando elemento por elemento.\n• La búsqueda binaria divide una lista ORDENADA por la mitad en cada paso, descartando la mitad donde no puede estar el valor.\n• Elegir el algoritmo correcto depende de si los datos están ordenados, su tamaño y el tipo de desafío.",
    workedExample: {
      problem: "Buscar el número 18 en la lista ordenada [4, 9, 18, 25, 31].",
      steps: "1. Miramos el centro (18).\n2. Como 18 es igual al valor buscado, lo encontramos en el primer paso."
    },
    pseudocode: "INICIO\n  ASIGNAR ordenada = [4, 9, 18, 25, 31]\n  ASIGNAR buscado = 18\n  REVISAR centro\n  SI centro = buscado ENTONCES\n    ESCRIBIR 'Encontrado'\n  FIN SI\nFIN",
    deskCheck: [
      { step: "Paso 1", state: "centro = 18 == buscado", output: "Encontrado" }
    ],
    exampleBlocks: ["leer dato de casilla (lista)", "marcar elemento encontrado", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "Desafío 29: Localiza el valor objetivo (12) en la ruta",
    objective: "Encontrar la casilla de valor 12, marcarla y llegar a la meta en (5, 5) en máximo 14 pasos.",
    instructions: "1. Avanza y revisa las casillas con datos.\n2. Al hallar la casilla de valor 12 en (3, 3), usa 'marcar elemento encontrado'.\n3. Llega a la meta en (5, 5) en 14 pasos o menos.\n4. Ejecuta y verifica.",
    extra: "¿Por qué la búsqueda binaria requiere que los datos estén ordenados?",
    hints: [
      "Usa 'leer dato de casilla (lista)' en (3, 3) donde está el valor 12 y luego 'marcar elemento encontrado'.",
      "Continúa hasta la meta en (5, 5).",
      "Mantente en 14 pasos o menos."
    ],
    goalIcon: "🧭",
    lab: {
      mode: "linear_search",
      targetCellKey: "3,3",
      maxSteps: 14,
      conditionText: "Leer y marcar la casilla objetivo (3,3) de valor 12 y llegar a la meta en máximo 14 pasos.",
      start: { x: 1, y: 3, dir: 1 },
      goal: { x: 5, y: 5 },
      cellValues: { "2,3": 6, "3,3": 12, "4,5": 18 },
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 2, 2, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 1, 2, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "list_read_cell", "search_mark_found"],
      messages: {
        stepLimit: "Excediste los 14 pasos en este desafío de búsqueda.",
        goalNotReached: "No llegaste a la meta en (5, 5).",
        missingCondition: "Debes leer y marcar la casilla (3,3) de valor 12 antes de terminar."
      }
    }
  },
  {
    id: 30,
    level: 10,
    title: "Proyecto final: creación de un sistema algorítmico",
    learningGoal: "Integrar análisis, datos/estructuras, decisiones, ciclos, pseudocódigo/diagramas, prueba de escritorio, depuración y eficiencia en un proyecto completo.",
    conceptDiscovery: "Un sistema de registro de estudiantes reúne nombres, calificaciones, promedios, búsqueda y ordenamiento en un plan ordenado y probado.",
    theory: "• Un proyecto algorítmico completo une todas las fases del pensamiento computacional.\n• Comienza definiendo datos y estructuras (como listas de estudiantes y notas), aplica cálculos, decisiones y ciclos, y se documenta con pseudocódigo y diagramas.\n• Termina comprobando con pruebas de escritorio, corrigiendo errores y analizando cómo mejorar su eficiencia.",
    workedExample: {
      problem: "Sistema de consulta de estudiantes: registrar nombres y notas, calcular promedio y mostrar aprobados.",
      steps: "1. Guardar nombres y calificaciones en listas.\n2. Calcular el promedio de cada estudiante.\n3. Evaluar si promedio >= 11 para mostrar su estado."
    },
    pseudocode: "INICIO\n  ASIGNAR nombres = ['Ana', 'Luis']\n  ASIGNAR notas = [16, 10]\n  PARA i DESDE 1 HASTA 2 HACER\n    SI notas[i] >= 11 ENTONCES\n      ESCRIBIR nombres[i], 'Aprobado'\n    SINO\n      ESCRIBIR nombres[i], 'Refuerzo'\n    FIN SI\n  FIN PARA\nFIN",
    deskCheck: [
      { step: "i = 1 (Ana)", state: "nota = 16 >= 11", output: "Ana Aprobado" },
      { step: "i = 2 (Luis)", state: "nota = 10 < 11", output: "Luis Refuerzo" }
    ],
    exampleBlocks: ["repetir %1 veces", "si hay camino adelante / si no", "leer dato de casilla (lista)", "ESCRIBIR valor (salida)", "avanzar ⬆", "girar izquierda ↺", "girar derecha ↻"],
    challengeTitle: "PROYECTO FINAL: META DE GRADUACIÓN",
    objective: "Completar el reto final en máximo 16 pasos: leer al menos 1 dato de lista, emitir salida y llegar a la meta en (5, 5).",
    instructions: "1. Recorre el tablero desde (1, 1) hasta la meta en (5, 5).\n2. Usa 'leer dato de casilla (lista)' en alguna casilla de datos y 'ESCRIBIR valor (salida)' al finalizar.\n3. Completa en 16 pasos o menos.\n4. ¡Llega a la meta de graduación!",
    extra: "Reflexiona sobre cómo usarías algoritmos, variables, condiciones, ciclos y análisis de eficiencia en futuros proyectos.",
    hints: [
      "Pasa por una casilla de datos (como (2, 1) o (4, 3)) y usa 'leer dato de casilla (lista)'.",
      "Usa 'ESCRIBIR valor (salida)' y llega a (5, 5) en 16 pasos o menos.",
      "¡Último reto del curso!"
    ],
    goalIcon: "👑",
    lab: {
      mode: "capstone_project",
      maxSteps: 16,
      conditionText: "Leer dato de lista, emitir salida y llegar a la meta en máximo 16 pasos.",
      start: { x: 1, y: 1, dir: 1 },
      goal: { x: 5, y: 5 },
      cellValues: { "2,1": 15, "4,3": 18 },
      map: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 2, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 2, 1, 1],
        [1, 1, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path", "list_read_cell", "pseudo_write"],
      messages: {
        stepLimit: "Excediste los 16 pasos del proyecto final. Optimiza tu algoritmo.",
        goalNotReached: "Aún no llegas a la meta en (5, 5).",
        missingCondition: "Para completar el proyecto final debes leer un dato de lista, usar ESCRIBIR salida y llegar a la meta."
      }
    }
  }
];
