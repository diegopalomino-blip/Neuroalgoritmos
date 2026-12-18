/**
 * curriculum.js - Neurobot Academy
 * Curso: Algoritmos y Programación por Bloques (3 Niveles • 30 Sesiones de 60 min)
 * Estructura: Teoría (10 min) -> Ejemplos (10 min) -> Programación (35 min)
 */

const COURSE_LEVELS = [
  {
    id: 1,
    name: "Nivel 1: Pensamiento Lógico y Construcción de Algoritmos",
    range: "Sesiones 1–10",
    platform: "Blockly Games",
    platformUrl: "https://blockly.games/",
    objective: "Desarrollar el pensamiento lógico y comprender cómo se construyen los algoritmos mediante instrucciones ordenadas, secuencias, movimientos, repeticiones y condiciones."
  },
  {
    id: 2,
    name: "Nivel 2: Desarrollo de Videojuegos con Programación por Bloques",
    range: "Sesiones 11–20",
    platform: "Microsoft MakeCode Arcade",
    platformUrl: "https://arcade.makecode.com/",
    objective: "Aprender a crear videojuegos 2D utilizando programación por bloques, incorporando personajes, escenarios, eventos, controles, coordenadas, variables, condiciones, colisiones y temporizadores."
  },
  {
    id: 3,
    name: "Nivel 3: Programación Aplicada y Automatización",
    range: "Sesiones 21–30",
    platform: "Minecraft MakeCode",
    platformUrl: "https://minecraft.makecode.com/",
    objective: "Aplicar algoritmos para controlar un agente, construir estructuras, utilizar coordenadas, automatizar tareas, organizar información y crear funciones reutilizables."
  }
];

const SESSIONS = [
  // ================= NIVEL 1: BLOCKLY GAMES =================
  {
    id: 1,
    level: 1,
    title: "Introducción a los Algoritmos",
    topic: "¿Qué es un algoritmo y cómo funciona la programación?",
    theory: "Un algoritmo es una secuencia ordenada de pasos que permite resolver un problema o realizar una tarea.\n• ¿Para qué sirven los algoritmos?: Para dar soluciones claras y organizadas.\n• Características de un algoritmo: Inicio, proceso y resultado.\n• ¿Qué es la programación por bloques?: Es una forma visual de programar conectando piezas llamadas bloques.\n• Diferencia entre algoritmo y programa: El algoritmo es la idea paso a paso; el programa es ese algoritmo traducido a bloques o código para la computadora.",
    dailyExample: "Preparar un sándwich siguiendo instrucciones ordenadas.",
    questions: [
      "¿Qué es un algoritmo?",
      "¿Por qué las instrucciones deben tener un orden?",
      "¿Qué sucede cuando falta un paso?"
    ],
    exampleProblem: "Un personaje necesita llegar desde una casilla inicial hasta una casilla de destino.",
    exampleSteps: "1. Identificar dónde comienza el personaje.\n2. Observar dónde está la meta.\n3. Identificar el recorrido.\n4. Ordenar las instrucciones.\n5. Ejecutar el algoritmo.\n6. Comprobar si llegó al destino.",
    exampleBlocks: ["Avanzar", "Girar a la izquierda", "Girar a la derecha"],
    challengeTitle: "Reto: Mi primer algoritmo",
    objective: "Guiar a un personaje hasta la meta utilizando bloques.",
    instructions: "1. Observa el punto de inicio.\n2. Identifica la ubicación de la meta.\n3. Arrastra los bloques necesarios.\n4. Conecta las instrucciones.\n5. Ejecuta el programa.\n6. Comprueba si el personaje llega al destino.",
    extra: "Resolver un segundo recorrido que tenga un giro y un obstáculo.",
    hints: [
      "Cuenta cuántas casillas separan al robot de la meta.",
      "Conecta todos los bloques en una sola torre sin dejar piezas sueltas.",
      "Usa el bloque 'avanzar ⬆' una vez por cada casilla."
    ],
    goalIcon: "⚡",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 2,
    level: 1,
    title: "Secuencia y Orden de Instrucciones",
    topic: "La importancia del orden en un algoritmo",
    theory: "Una secuencia es el orden exacto en el que se ejecutan las instrucciones de principio a fin.\n• Instrucciones correctas e incorrectas.\n• Inicio y final de un algoritmo.\n• Consecuencias de cambiar el orden.\n• Importancia de usar instrucciones precisas.",
    dailyExample: "Los pasos para cepillarse los dientes.",
    questions: [
      "¿Qué es una secuencia?",
      "¿Por qué no debemos cambiar el orden?",
      "¿Qué sucede si ejecutamos primero el último paso?"
    ],
    exampleProblem: "Un personaje debe avanzar, girar y continuar hasta llegar a una meta.",
    exampleSteps: "1. Identificar el primer movimiento.\n2. Determinar cuándo debe girar.\n3. Identificar el último movimiento.\n4. Organizar las instrucciones.\n5. Ejecutar el algoritmo.",
    exampleBlocks: ["Avanzar", "Girar a la izquierda", "Girar a la derecha"],
    challengeTitle: "Reto: Ordena las instrucciones",
    objective: "Organizar correctamente los bloques para completar un recorrido.",
    instructions: "1. Observa las instrucciones disponibles.\n2. Identifica cuál debe ejecutarse primero.\n3. Organiza los bloques.\n4. Ejecuta el programa.\n5. Corrige los errores de secuencia.",
    extra: "Resolver un recorrido utilizando más instrucciones y dos cambios de dirección.",
    hints: [
      "Revisa hacia dónde mira la punta amarilla del robot al inicio.",
      "Cuando llegues a una esquina, gira antes de seguir avanzando.",
      "Prueba tu programa y observa en qué paso exacto necesitas cambiar el orden."
    ],
    goalIcon: "🏁",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 3,
    level: 1,
    title: "Direcciones y Movimientos",
    topic: "Cómo controlar los movimientos de un personaje",
    theory: "Para mover un personaje en un escenario debemos indicar claramente su dirección:\n• Dirección hacia adelante y hacia atrás.\n• Movimiento hacia la izquierda y hacia la derecha.\n• Giros y cambios de dirección.\n• Diferencia entre avanzar (cambia de casilla) y girar (solo cambia la orientación del personaje).",
    dailyExample: "Seguir las indicaciones para llegar a una dirección.",
    questions: [
      "¿Qué diferencia existe entre avanzar y girar?",
      "¿Qué sucede si giramos hacia el lado incorrecto?",
      "¿Cómo podemos cambiar la dirección de un personaje?"
    ],
    exampleProblem: "Un personaje debe recorrer un camino con varios giros.",
    exampleSteps: "1. Identificar la dirección inicial.\n2. Avanzar hasta el primer giro.\n3. Girar en la dirección indicada.\n4. Continuar avanzando.\n5. Repetir hasta llegar a la meta.",
    exampleBlocks: ["Avanzar", "Girar a la izquierda", "Girar a la derecha", "Retroceder (cuando esté disponible)"],
    challengeTitle: "Reto: Guía al personaje",
    objective: "Controlar un personaje para recorrer un laberinto con diferentes direcciones.",
    instructions: "1. Observa el camino.\n2. Identifica los cambios de dirección.\n3. Selecciona los bloques necesarios.\n4. Organiza las instrucciones.\n5. Ejecuta el recorrido.\n6. Corrige los giros incorrectos.",
    extra: "Llegar a la meta recogiendo un objeto ubicado en un camino alternativo.",
    hints: [
      "Imagina que estás parado sobre el robot mirando hacia donde apunta su flecha.",
      "Un giro NO hace avanzar al robot; después de girar debes colocar 'avanzar ⬆'.",
      "Verifica cada giro: ¿es hacia tu izquierda (↺) o hacia tu derecha (↻)?"
    ],
    goalIcon: "🚀",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 4,
    level: 1,
    title: "Planificación y Descomposición",
    topic: "Cómo dividir un problema en pasos pequeños",
    theory: "La descomposición consiste en dividir un problema grande en tareas más pequeñas y fáciles de resolver.\n• Identificación del objetivo.\n• Planificación de instrucciones.\n• Análisis del recorrido.\n• Anticipación de posibles errores antes de programar.",
    dailyExample: "Organizar los pasos necesarios para preparar una mochila.",
    questions: [
      "¿Qué significa dividir un problema?",
      "¿Por qué es importante planificar antes de programar?",
      "¿Cómo podemos identificar los pasos necesarios?"
    ],
    exampleProblem: "Resolver un laberinto que contiene obstáculos y objetos que deben recogerse.",
    exampleSteps: "1. Observar el escenario completo.\n2. Identificar el inicio y el destino.\n3. Localizar los obstáculos.\n4. Dividir el recorrido en pequeñas partes.\n5. Planificar cada movimiento.\n6. Construir el algoritmo.",
    exampleBlocks: ["Avanzar", "Girar", "Recoger objeto (cuando esté disponible)"],
    challengeTitle: "Reto: Planifica antes de programar",
    objective: "Resolver un recorrido mediante la planificación de instrucciones.",
    instructions: "1. Analiza el escenario.\n2. Identifica los obstáculos.\n3. Determina una ruta.\n4. Divide el recorrido en pasos.\n5. Construye el algoritmo.\n6. Ejecuta el programa.",
    extra: "Encontrar una ruta alternativa que permita recoger todos los objetos disponibles.",
    hints: [
      "Divide el camino en tramos rectos y resuélvelos uno por uno.",
      "Antes de pulsar Ejecutar, sigue tu ruta con el dedo sobre la pantalla.",
      "Si chocas con un muro, ajusta solo el tramo donde ocurrió el choque."
    ],
    goalIcon: "🗺️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 5,
    level: 1,
    title: "Identificación y Corrección de Errores",
    topic: "¿Qué es un error de programación?",
    theory: "Un error de programación (bug) es un fallo que impide que el algoritmo logre su objetivo. Al proceso de encontrarlo y arreglarlo lo llamamos depuración.\n• Errores de secuencia.\n• Errores de dirección.\n• Errores en la cantidad de movimientos.\n• Pruebas del algoritmo: ejecutar, observar, corregir y volver a ejecutar.",
    dailyExample: "Seguir una receta y descubrir que falta un ingrediente.",
    questions: [
      "¿Qué es un error de programación?",
      "¿Qué significa depurar?",
      "¿Por qué debemos probar un programa?"
    ],
    exampleProblem: "Un personaje debe llegar a la meta, pero el programa contiene un giro incorrecto.",
    exampleSteps: "1. Ejecutar el algoritmo.\n2. Observar dónde ocurre el error.\n3. Identificar el bloque incorrecto.\n4. Cambiar la instrucción.\n5. Volver a ejecutar.\n6. Comprobar el resultado.",
    exampleBlocks: ["Avanzar", "Girar a la izquierda", "Girar a la derecha"],
    challengeTitle: "Reto: Encuentra el error",
    objective: "Identificar y corregir un algoritmo que no funciona.",
    instructions: "1. Abre el programa con errores.\n2. Ejecuta el algoritmo.\n3. Observa el comportamiento del personaje.\n4. Identifica el bloque incorrecto.\n5. Corrige la instrucción.\n6. Ejecuta nuevamente.",
    extra: "Resolver un programa que contiene dos errores en diferentes partes del recorrido.",
    hints: [
      "No borres todo si algo falla; observa en qué paso exacto ocurre el error.",
      "Cuenta si te falta o te sobra un bloque de 'avanzar ⬆'.",
      "Asegúrate de no tener bloques sueltos en el área de trabajo."
    ],
    goalIcon: "🐛",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 6,
    level: 1,
    title: "Repeticiones y Bucles Finitos",
    topic: "¿Cómo repetir instrucciones automáticamente?",
    theory: "Un bucle finito es una estructura que repite un conjunto de instrucciones un número exacto de veces.\n• Bloque repetir.\n• Número de repeticiones.\n• Instrucciones dentro de un bucle.\n• Ventajas: código más corto, ordenado y fácil de cambiar que escribir las mismas instrucciones muchas veces.",
    dailyExample: "Subir diez escalones realizando el mismo movimiento.",
    questions: [
      "¿Qué es un bucle?",
      "¿Para qué sirve repetir?",
      "¿Qué significa repetir una instrucción cuatro veces?"
    ],
    exampleProblem: "Un personaje necesita avanzar ocho casillas.",
    exampleSteps: "Sin bucle: Escribir ocho bloques de avanzar.\nCon bucle: Utilizar un bloque 'repetir 8 veces' y colocar dentro la instrucción 'avanzar'.",
    exampleBlocks: ["Repetir", "Avanzar", "Girar"],
    challengeTitle: "Reto: Repite y llega a la meta",
    objective: "Resolver un recorrido utilizando bucles finitos.",
    instructions: "1. Observa qué movimientos se repiten.\n2. Identifica cuántas veces deben realizarse.\n3. Coloca el bloque repetir.\n4. Introduce la cantidad de repeticiones.\n5. Coloca dentro los movimientos.\n6. Ejecuta el programa.",
    extra: "Resolver un recorrido utilizando dos bloques de repetición para reducir la cantidad de instrucciones.",
    hints: [
      "Busca una instrucción que se repita varias veces seguidas.",
      "Arrastra el bloque 'repetir' y coloca 'avanzar ⬆' DENTRO de él.",
      "Cambia el número dentro del bloque 'repetir' según cuántas casillas necesites avanzar."
    ],
    goalIcon: "⭐",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 7,
    level: 1,
    title: "Repeticiones Continuas",
    topic: "¿Cómo funciona una repetición por siempre?",
    theory: "A diferencia de la repetición finita (que tiene un número fijo), el bucle 'por siempre' ejecuta acciones de manera continua mientras el programa esté encendido.\n• Ejecución continua.\n• Condiciones para detener una acción.\n• Uso frecuente de repeticiones en videojuegos.",
    dailyExample: "Un ventilador que continúa girando mientras permanece encendido.",
    questions: [
      "¿Qué diferencia existe entre repetir cinco veces y repetir por siempre?",
      "¿Dónde encontramos repeticiones continuas?",
      "¿Por qué algunas acciones deben detenerse?"
    ],
    exampleProblem: "Un personaje se mueve continuamente dentro de un escenario.",
    exampleSteps: "1. Iniciar el programa.\n2. Activar el bloque por siempre.\n3. Colocar una instrucción de movimiento.\n4. Ejecutar el programa.\n5. Observar cómo se repite la acción.",
    exampleBlocks: ["Por siempre", "Mover", "Rebotar en el borde", "Esperar"],
    challengeTitle: "Reto: Movimiento continuo",
    objective: "Crear un personaje que se mueva constantemente.",
    instructions: "1. Selecciona un personaje.\n2. Coloca un evento de inicio.\n3. Agrega el bloque por siempre.\n4. Inserta una instrucción de movimiento.\n5. Ejecuta el programa.\n6. Observa el movimiento continuo.",
    extra: "Incorporar una segunda acción que se repita dentro del mismo ciclo.",
    hints: [
      "Usa el bloque 'repetir' para mantener el avance en nuestro simulador.",
      "Asegúrate de colocar el movimiento dentro del ciclo.",
      "Cuenta exactamente cuántas casillas hay antes del muro."
    ],
    goalIcon: "♾️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 8,
    level: 1,
    title: "Condiciones y Toma de Decisiones",
    topic: "¿Cómo puede un algoritmo tomar decisiones?",
    theory: "Una condición permite que un programa evalúe si algo es verdadero o falso y actúe en consecuencia.\n• Bloque si.\n• Evaluación de una condición.\n• Acciones que dependen de una condición.\n• Uso de condiciones en videojuegos.",
    dailyExample: "Si está lloviendo, utilizar un paraguas.",
    questions: [
      "¿Qué es una condición?",
      "¿Qué significa verdadero?",
      "¿Qué sucede cuando una condición es falsa?"
    ],
    exampleProblem: "Un personaje debe recoger un objeto cuando lo encuentra.",
    exampleSteps: "1. Observar el objeto.\n2. Evaluar si el personaje está tocándolo.\n3. Si la condición se cumple, recoger el objeto.\n4. Si no se cumple, continuar el recorrido.",
    exampleBlocks: ["Si", "Tocar objeto", "Recoger objeto", "Movimiento"],
    challengeTitle: "Reto: Decide y avanza",
    objective: "Crear un algoritmo que realice una acción cuando se cumpla una condición.",
    instructions: "1. Selecciona un personaje.\n2. Identifica el objeto del escenario.\n3. Coloca un bloque de condición.\n4. Configura la condición correspondiente.\n5. Agrega una acción dentro del bloque si.\n6. Ejecuta y comprueba.",
    extra: "Incorporar una segunda condición para que el personaje realice otra acción cuando encuentre un obstáculo.",
    hints: [
      "Usa el bloque 'si hay camino adelante'.",
      "Coloca 'avanzar ⬆' dentro del bloque condicional.",
      "Si el camino está bloqueado, el robot deberá girar."
    ],
    goalIcon: "🔀",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_if_path"]
  },
  {
    id: 9,
    level: 1,
    title: "Bucles y Condiciones Combinadas",
    topic: "Combinar repeticiones y decisiones",
    theory: "Al combinar bucles y condiciones creamos algoritmos inteligentes que pueden adaptarse al camino.\n• Uso de condiciones dentro de repeticiones.\n• Repetir hasta que.\n• Evaluación continua de una condición.",
    dailyExample: "Caminar hasta llegar a una puerta, observando continuamente si el camino está libre.",
    questions: [
      "¿Qué sucede cuando colocamos una condición dentro de un bucle?",
      "¿Para qué sirve repetir hasta que?",
      "¿Cómo podemos combinar diferentes instrucciones?"
    ],
    exampleProblem: "Un personaje debe avanzar hasta encontrar una meta.",
    exampleSteps: "1. Iniciar el algoritmo.\n2. Ejecutar el bucle.\n3. Comprobar la condición.\n4. Continuar avanzando mientras corresponda.\n5. Detener la repetición al cumplir el objetivo.",
    exampleBlocks: ["Repetir hasta que", "Si", "Avanzar", "Detectar obstáculo"],
    challengeTitle: "Reto: Supera el recorrido inteligente",
    objective: "Resolver un laberinto combinando bucles y condiciones.",
    instructions: "1. Observa el laberinto.\n2. Identifica la condición que indica que llegaste al destino.\n3. Selecciona el bucle adecuado.\n4. Incorpora las condiciones necesarias.\n5. Programa los movimientos.\n6. Ejecuta y corrige el algoritmo.",
    extra: "Resolver un recorrido diferente utilizando menos bloques.",
    hints: [
      "Coloca el bloque 'si hay camino adelante / si no' DENTRO de un bloque 'repetir'.",
      "En la parte 'hacer', pon 'avanzar ⬆'.",
      "En la parte 'si no', pon el giro correcto para esquivar el muro."
    ],
    goalIcon: "🧩",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 10,
    level: 1,
    title: "Proyecto Integrador del Nivel 1",
    topic: "Planificación y construcción de un algoritmo completo",
    theory: "Un proyecto de programación integra todo lo aprendido en el nivel:\n• Análisis del problema.\n• Identificación de entradas y resultados.\n• Planificación de instrucciones.\n• Secuencias, repeticiones, condiciones y depuración.",
    dailyExample: "Un personaje necesita atravesar un laberinto, recoger tres objetos y llegar a una salida.",
    questions: [
      "¿Qué debemos hacer antes de programar?",
      "¿Qué bloques podemos utilizar?",
      "¿Cómo comprobamos que el algoritmo funciona?"
    ],
    exampleProblem: "Laberinto con punto de inicio, obstáculos, objetos recolectables, camino con giros y meta final.",
    exampleSteps: "1. Planificar el recorrido.\n2. Combinar secuencias, bucles y condiciones.\n3. Ejecutar y probar.\n4. Depurar cualquier error encontrado.",
    exampleBlocks: ["Avanzar", "Girar", "Repetir", "Si / Si no"],
    challengeTitle: "PROYECTO: AVENTURA EN EL LABERINTO",
    objective: "Crear un algoritmo que permita completar un laberinto y recolectar objetos antes de llegar a la meta.",
    instructions: "1. Utilizar un evento de inicio.\n2. Programar una secuencia de movimientos.\n3. Incorporar al menos un bucle.\n4. Utilizar una condición.\n5. Recoger los objetos indicados.\n6. Llegar al destino.\n7. Comprobar que el programa funciona.",
    extra: "Resolver un segundo laberinto con una ruta diferente y reducir los bloques utilizados.",
    hints: [
      "Aplica la misma estrategia: usa 'repetir' con un condicional adentro.",
      "Revisa que no queden bloques desconectados.",
      "¡Completa la ruta para obtener el producto final del Nivel 1!"
    ],
    goalIcon: "🏆",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },

  // ================= NIVEL 2: MAKECODE ARCADE =================
  {
    id: 11,
    level: 2,
    title: "Conociendo MakeCode Arcade",
    topic: "Introducción al entorno de programación MakeCode Arcade",
    theory: "MakeCode Arcade es una plataforma para crear videojuegos 2D mediante bloques.\n• Interfaz del editor y área de programación.\n• Categorías de bloques.\n• Simulador del videojuego.\n• Botones ejecutar, detener, reiniciar y guardado del proyecto.",
    dailyExample: "Explorar el control y la pantalla de una consola portátil antes de empezar a jugar.",
    questions: [
      "¿Qué es MakeCode Arcade?",
      "¿Para qué sirve el simulador?",
      "¿Dónde se encuentran los bloques?"
    ],
    exampleProblem: "Crear un proyecto nuevo y mostrar un mensaje inicial.",
    exampleSteps: "1. Crear un proyecto.\n2. Identificar el bloque de inicio.\n3. Agregar un bloque de mensaje.\n4. Escribir un texto.\n5. Ejecutar el programa.\n6. Observar el resultado.",
    exampleBlocks: ["Al iniciar", "Mostrar texto", "Mostrar icono o imagen"],
    challengeTitle: "Reto: Mi primer programa en Arcade",
    objective: "Crear un proyecto inicial que muestre un mensaje de bienvenida.",
    instructions: "1. Ingresa al editor de MakeCode Arcade.\n2. Crea un proyecto nuevo.\n3. Identifica las categorías de bloques.\n4. Programa un mensaje de bienvenida.\n5. Ejecuta el programa.\n6. Comprueba el resultado en el simulador.",
    extra: "Crear una pantalla de bienvenida con un título y un mensaje adicional.",
    hints: [
      "Usa el botón 'Abrir plataforma' en la parte superior si deseas probar MakeCode Arcade.",
      "En el simulador integrado, lleva al robot hasta la meta para registrar tu sesión.",
      "Usa 'avanzar ⬆' y 'girar' según el camino."
    ],
    goalIcon: "🎮",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 12,
    level: 2,
    title: "Personajes y Escenarios",
    topic: "Crear personajes y diseñar escenarios",
    theory: "En un videojuego 2D:\n• Un sprite es un personaje u objeto programable.\n• El escenario es el fondo donde ocurre la acción.\n• Con el editor de imágenes puedes diseñar y personalizar tu propia imagen digital.",
    dailyExample: "Los actores y la escenografía en una obra de teatro.",
    questions: [
      "¿Qué es un sprite?",
      "¿Para qué sirve un escenario?",
      "¿Cómo podemos personalizar un personaje?"
    ],
    exampleProblem: "Crear un videojuego donde un explorador aparece en un bosque.",
    exampleSteps: "1. Crear el personaje.\n2. Seleccionar o dibujar su imagen.\n3. Configurar el fondo.\n4. Crear el evento de inicio.\n5. Mostrar el personaje en el escenario.\n6. Ejecutar el videojuego.",
    exampleBlocks: ["Crear sprite", "Establecer fondo", "Al iniciar", "Mostrar personaje"],
    challengeTitle: "Reto: Diseña tu primer escenario",
    objective: "Crear un escenario con un personaje principal.",
    instructions: "1. Crea un proyecto.\n2. Diseña un personaje.\n3. Selecciona un fondo.\n4. Configura la aparición del personaje.\n5. Ejecuta el videojuego.\n6. Comprueba que el personaje aparece correctamente.",
    extra: "Agregar un segundo personaje que represente un objeto o elemento del escenario.",
    hints: [
      "Identifica el punto de inicio y la meta.",
      "Usa giros para orientar al robot antes de avanzar.",
      "Asegúrate de no dejar bloques sueltos."
    ],
    goalIcon: "🖼️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 13,
    level: 2,
    title: "Eventos y Controles del Jugador",
    topic: "Controlar un videojuego mediante eventos",
    theory: "Un evento es una acción que dispara código en respuesta al usuario:\n• Eventos de inicio.\n• Eventos de teclado o botones.\n• Diferencia entre movimiento automático y movimiento controlado por el jugador.",
    dailyExample: "Presionar los botones de un control para hacer saltar a un personaje.",
    questions: [
      "¿Qué es un evento?",
      "¿Qué sucede cuando presionamos un botón?",
      "¿Cómo podemos controlar un personaje?"
    ],
    exampleProblem: "Un personaje se mueve utilizando los controles del simulador.",
    exampleSteps: "1. Crear un personaje.\n2. Identificar el bloque de control.\n3. Configurar el movimiento.\n4. Ejecutar el videojuego.\n5. Presionar los controles.\n6. Observar el movimiento.",
    exampleBlocks: ["Mover con botones", "Al presionar botón", "Movimiento del sprite"],
    challengeTitle: "Reto: Controla a tu personaje",
    objective: "Programar un personaje que se mueva utilizando los controles del videojuego.",
    instructions: "1. Crea un personaje.\n2. Configura el movimiento.\n3. Asigna los controles.\n4. Ejecuta el videojuego.\n5. Presiona los diferentes botones.\n6. Comprueba que el personaje responde correctamente.",
    extra: "Agregar un segundo control para que el personaje realice una acción diferente.",
    hints: [
      "Combina 'avanzar ⬆' con giros precisos.",
      "Verifica cuántas veces debes avanzar en cada tramo.",
      "Ejecuta para comprobar tu ruta."
    ],
    goalIcon: "🕹️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_path"]
  },
  {
    id: 14,
    level: 2,
    title: "Coordenadas y Movimiento",
    topic: "Ubicación de personajes mediante coordenadas X e Y",
    theory: "Las coordenadas indican la posición exacta de un personaje en pantalla:\n• Eje horizontal X (izquierda / derecha).\n• Eje vertical Y (arriba / abajo).\n• Límites del escenario y ubicación inicial.",
    dailyExample: "Encontrar una casilla en un tablero usando su fila y su columna.",
    questions: [
      "¿Qué representa el eje X?",
      "¿Qué representa el eje Y?",
      "¿Cómo podemos cambiar la posición de un personaje?"
    ],
    exampleProblem: "Colocar un personaje en el centro del escenario y moverlo hacia una posición determinada.",
    exampleSteps: "1. Crear un personaje.\n2. Identificar su posición inicial.\n3. Observar los valores X e Y.\n4. Modificar su posición.\n5. Ejecutar el programa.\n6. Comprobar el desplazamiento.",
    exampleBlocks: ["Establecer posición X", "Establecer posición Y", "Cambiar X", "Cambiar Y"],
    challengeTitle: "Reto: Ubica al personaje",
    objective: "Controlar la ubicación de un personaje mediante coordenadas.",
    instructions: "1. Crea un personaje.\n2. Configura su posición inicial.\n3. Cambia el valor de X.\n4. Modifica el valor de Y.\n5. Ejecuta el videojuego.\n6. Observa cómo cambia su ubicación.",
    extra: "Programar el desplazamiento del personaje entre tres posiciones diferentes.",
    hints: [
      "Observa cómo cada 'avanzar ⬆' cambia la coordenada X o Y del robot.",
      "Usa 'repetir' si tienes que moverte varias casillas seguidas.",
      "Comprueba no salirte del camino."
    ],
    goalIcon: "🎯",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 15,
    level: 2,
    title: "Colisiones e Interacciones",
    topic: "¿Cómo interactúan los personajes y objetos?",
    theory: "Una colisión ocurre cuando dos sprites entran en contacto en el escenario.\n• Detección de contacto.\n• Acciones al tocar un objeto.\n• Recolección de elementos y respuesta del videojuego.",
    dailyExample: "Un jugador que atrapa una pelota con sus manos.",
    questions: [
      "¿Qué es una colisión?",
      "¿Qué sucede cuando dos personajes se encuentran?",
      "¿Cómo podemos detectar que un objeto fue recogido?"
    ],
    exampleProblem: "Un personaje recoge una moneda cuando entra en contacto con ella.",
    exampleSteps: "1. Crear un personaje.\n2. Crear una moneda.\n3. Detectar el contacto entre ambos.\n4. Programar una acción.\n5. Ocultar o retirar la moneda.\n6. Ejecutar el videojuego.",
    exampleBlocks: ["Al ocurrir una superposición", "Sprite", "Destruir sprite", "Mostrar efecto o sonido"],
    challengeTitle: "Reto: Recoge las monedas",
    objective: "Crear un videojuego donde el personaje recolecte objetos mediante colisiones.",
    instructions: "1. Crea un personaje.\n2. Crea tres monedas.\n3. Configura el movimiento.\n4. Detecta el contacto entre el personaje y las monedas.\n5. Programa la acción de recoger.\n6. Comprueba que los objetos desaparecen al recogerlos.",
    extra: "Agregar un objeto especial que produzca una reacción diferente cuando el personaje lo toque.",
    hints: [
      "Lleva al robot hasta la moneda para simular la colisión.",
      "Puedes usar un bucle 'repetir' para ahorrar bloques.",
      "Verifica la dirección antes de cada movimiento."
    ],
    goalIcon: "🪙",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_path"]
  },
  {
    id: 16,
    level: 2,
    title: "Variables y Sistema de Puntuación",
    topic: "Guardar y modificar información mediante variables",
    theory: "Una variable permite guardar información que puede cambiar mientras se ejecuta el juego.\n• Nombre de la variable y valor inicial.\n• Incrementar y disminuir valores.\n• Uso de variables numéricas para sistemas de puntuación.",
    dailyExample: "El marcador de goles en un partido de fútbol.",
    questions: [
      "¿Qué es una variable?",
      "¿Por qué debemos asignarle un valor inicial?",
      "¿Cómo podemos aumentar una puntuación?"
    ],
    exampleProblem: "Un videojuego donde el jugador gana puntos al recoger monedas.",
    exampleSteps: "1. Crear la variable Puntos.\n2. Inicializarla en cero.\n3. Detectar cuando se recoge una moneda.\n4. Sumar un punto.\n5. Mostrar la puntuación.\n6. Comprobar el resultado.",
    exampleBlocks: ["Establecer variable", "Cambiar variable", "Mostrar puntuación", "Al ocurrir una superposición"],
    challengeTitle: "Reto: Crea un contador de puntos",
    objective: "Crear un sistema de puntuación que aumente cada vez que el personaje recolecta un objeto.",
    instructions: "1. Crea la variable Puntos.\n2. Configura su valor inicial en cero.\n3. Crea los objetos recolectables.\n4. Programa las colisiones.\n5. Aumenta un punto por cada objeto recogido.\n6. Muestra la puntuación en pantalla.",
    extra: "Crear una segunda variable llamada Bonificación y aumentar dos puntos cuando se recoja un objeto especial.",
    hints: [
      "Recuerda llegar a la meta usando la ruta más corta.",
      "Puedes combinar 'repetir' con 'avanzar ⬆'.",
      "Asegúrate de conectar todos los bloques."
    ],
    goalIcon: "💯",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 17,
    level: 2,
    title: "Condicionales y Reglas del Videojuego",
    topic: "Crear reglas mediante condiciones",
    theory: "Los condicionales permiten programar las reglas del juego:\n• Si... entonces y Si... entonces... si no.\n• Comparación de valores: mayor que (>), menor que (<) e igual a (=).\n• Resultados verdaderos y falsos.",
    dailyExample: "Solo puedes abrir una puerta cerrada si tienes la llave.",
    questions: [
      "¿Qué es un condicional?",
      "¿Qué diferencia existe entre si y si no?",
      "¿Cómo podemos comprobar si un jugador tiene suficientes puntos?"
    ],
    exampleProblem: "Un personaje necesita cinco monedas para abrir una puerta.",
    exampleSteps: "1. Crear la variable Puntos.\n2. Establecer un valor inicial.\n3. Obtener las monedas.\n4. Comprobar si Puntos es mayor o igual a cinco.\n5. Si se cumple, abrir la puerta.\n6. Si no se cumple, mostrar un mensaje.",
    exampleBlocks: ["Si", "Si... si no", "Comparación", "Variable", "Mostrar mensaje"],
    challengeTitle: "Reto: Abre la puerta secreta",
    objective: "Crear una regla que permita abrir una puerta cuando se cumpla una condición.",
    instructions: "1. Crea una variable Puntos.\n2. Configura un personaje.\n3. Crea una puerta.\n4. Programa una condición.\n5. Comprueba si el jugador tiene cinco puntos.\n6. Si cumple la condición, permite abrir la puerta.\n7. Si no cumple, muestra un mensaje.",
    extra: "Incorporar una segunda puerta que necesite una cantidad diferente de puntos.",
    hints: [
      "Usa el bloque 'si hay camino adelante / si no'.",
      "Colócalo dentro de un bucle 'repetir' para revisar cada casilla.",
      "En 'si no', gira hacia el lado libre."
    ],
    goalIcon: "🚪",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 18,
    level: 2,
    title: "Temporizadores y Control del Tiempo",
    topic: "Controlar el tiempo en un videojuego",
    theory: "Un temporizador mide el tiempo disponible en una partida.\n• Cuenta regresiva.\n• Esperar una cantidad de segundos.\n• Eventos temporizados y tiempo límite en un videojuego.",
    dailyExample: "El cronómetro que marca el final de un partido o de una prueba.",
    questions: [
      "¿Qué es un temporizador?",
      "¿Para qué sirve una cuenta regresiva?",
      "¿Qué sucede cuando el tiempo llega a cero?"
    ],
    exampleProblem: "Un jugador debe recoger objetos antes de que termine una cuenta regresiva.",
    exampleSteps: "1. Crear una variable Tiempo.\n2. Establecer un valor inicial.\n3. Iniciar el temporizador.\n4. Disminuir el tiempo.\n5. Comprobar cuándo llega a cero.\n6. Finalizar el juego.",
    exampleBlocks: ["Variable Tiempo", "Esperar", "Repetir", "Cambiar variable", "Si", "Detener juego"],
    challengeTitle: "Reto: Juega contra el tiempo",
    objective: "Crear un videojuego donde el jugador tenga un tiempo limitado para recoger objetos.",
    instructions: "1. Crear un personaje.\n2. Crear objetos recolectables.\n3. Crear la variable Tiempo.\n4. Establecer un tiempo inicial.\n5. Programar la cuenta regresiva.\n6. Permitir que el personaje recoja objetos.\n7. Finalizar el juego cuando el tiempo llegue a cero.",
    extra: "Mostrar un mensaje diferente cuando el jugador consiga una puntuación determinada antes de terminar el tiempo.",
    hints: [
      "Usa bucles para hacer tu código más rápido y limpio.",
      "Observa el camino antes de ejecutar.",
      "Conecta todas las piezas en una sola torre."
    ],
    goalIcon: "⏱️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_path"]
  },
  {
    id: 19,
    level: 2,
    title: "Aleatoriedad, Enemigos y Obstáculos",
    topic: "Crear elementos que aparecen en lugares diferentes",
    theory: "Un número aleatorio genera un valor impredecible dentro de un rango.\n• Objetos y enemigos en diferentes posiciones.\n• Movimiento automático y colisiones.\n• Pérdida de vidas y dificultad del videojuego.",
    dailyExample: "Lanzar un dado para saber qué número saldrá en un juego de mesa.",
    questions: [
      "¿Qué significa aleatorio?",
      "¿Por qué los objetos pueden aparecer en diferentes posiciones?",
      "¿Qué sucede cuando el personaje toca un enemigo?"
    ],
    exampleProblem: "Un objeto aparece en una posición aleatoria cada vez que inicia una nueva ronda.",
    exampleSteps: "1. Crear el objeto.\n2. Identificar los límites del escenario.\n3. Generar una posición aleatoria.\n4. Colocar el objeto.\n5. Repetir el proceso.\n6. Comprobar el resultado.",
    exampleBlocks: ["Número aleatorio", "Establecer posición", "Crear sprite", "Por siempre", "Si", "Colisión"],
    challengeTitle: "Reto: Evita los obstáculos",
    objective: "Crear un videojuego con obstáculos que aparecen en diferentes posiciones.",
    instructions: "1. Crea un personaje.\n2. Crea un obstáculo.\n3. Configura una posición aleatoria.\n4. Programa la aparición del obstáculo.\n5. Detecta las colisiones.\n6. Configura la pérdida de vidas.\n7. Ejecuta el videojuego.",
    extra: "Aumentar progresivamente la dificultad del videojuego mediante la velocidad o frecuencia de aparición de los obstáculos.",
    hints: [
      "Esquiva las paredes grises del mapa.",
      "Prueba usando un condicional dentro de un bucle.",
      "Revisa cada giro antes de pulsar Ejecutar."
    ],
    goalIcon: "🎲",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 20,
    level: 2,
    title: "Proyecto Integrador del Nivel 2",
    topic: "Planificación y desarrollo de un videojuego completo",
    theory: "Un videojuego completo reúne:\n• Personajes, escenarios y controles.\n• Eventos, variables y puntuación.\n• Colisiones, condiciones y temporizadores.\n• Reglas de victoria, derrota y pruebas.",
    dailyExample: "Un videojuego donde un personaje recoge frutas, evita enemigos y consigue puntos antes de que termine el tiempo.",
    questions: [
      "¿Qué elementos componen un videojuego completo?",
      "¿Cómo se relacionan las variables con la victoria o derrota?",
      "¿Por qué es importante probar el juego antes de publicarlo?"
    ],
    exampleProblem: "Proyecto modelo: Atrapa los objetos.",
    exampleSteps: "1. El jugador controla un personaje.\n2. Los objetos aparecen en el escenario.\n3. El jugador recoge objetos.\n4. Cada objeto aumenta la puntuación.\n5. Los obstáculos provocan pérdida de vidas.\n6. El tiempo controla la duración.\n7. El juego termina por victoria o derrota.",
    exampleBlocks: ["Sprites", "Controles", "Variables", "Colisiones", "Condiciones", "Temporizador"],
    challengeTitle: "PROYECTO: ATRAPA LOS OBJETOS",
    objective: "Desarrollar un videojuego 2D utilizando los conceptos aprendidos durante el nivel.",
    instructions: "1. Crear un escenario.\n2. Crear un personaje principal.\n3. Configurar los controles.\n4. Crear objetos recolectables.\n5. Programar las colisiones.\n6. Crear una variable Puntos y mostrarla.\n7. Incorporar al menos una condición y un temporizador.\n8. Establecer una condición de victoria o derrota.",
    extra: "Agregar un enemigo con movimiento automático, vidas y un sistema de dificultad progresiva.",
    hints: [
      "Usa el enlace de MakeCode Arcade para armar tu juego completo.",
      "Resuelve el reto del simulador para completar el Nivel 2.",
      "¡Felicidades por llegar a la sesión 20!"
    ],
    goalIcon: "🍓",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },

  // ================= NIVEL 3: MINECRAFT MAKECODE =================
  {
    id: 21,
    level: 3,
    title: "Conociendo Minecraft MakeCode",
    topic: "Introducción a la programación en Minecraft MakeCode",
    theory: "Minecraft MakeCode permite programar en un mundo virtual 3D.\n• Interfaz del editor y categorías de bloques.\n• Eventos, chat y comandos.\n• Ejecución de programas.\n• Introducción al agente de Minecraft.",
    dailyExample: "Usar un asistente virtual que obedece órdenes escritas por ti.",
    questions: [
      "¿Qué es Minecraft MakeCode?",
      "¿Qué podemos programar en Minecraft?",
      "¿Para qué sirve un evento?"
    ],
    exampleProblem: "Crear un comando que muestre un mensaje en el mundo.",
    exampleSteps: "1. Abrir el entorno compatible.\n2. Crear un proyecto.\n3. Seleccionar un evento de chat.\n4. Configurar una palabra de activación.\n5. Agregar una instrucción de mensaje.\n6. Ejecutar el programa.\n7. Comprobar el resultado.",
    exampleBlocks: ["Al escribir comando en el chat", "Mostrar mensaje", "Ejecutar instrucción"],
    challengeTitle: "Reto: Mi primer comando",
    objective: "Crear un comando personalizado que ejecute una acción en Minecraft.",
    instructions: "1. Crea un nuevo proyecto.\n2. Selecciona el evento de chat.\n3. Configura el nombre del comando.\n4. Agrega un bloque para mostrar un mensaje.\n5. Ejecuta el comando.\n6. Comprueba que aparece el mensaje.",
    extra: "Crear dos comandos diferentes que muestren mensajes distintos.",
    hints: [
      "Abre Minecraft MakeCode con el enlace superior si dispones de una versión compatible.",
      "En el simulador integrado, lleva al robot hasta la meta para registrar la sesión.",
      "Usa 'avanzar ⬆' y 'girar' según corresponda."
    ],
    goalIcon: "⛏️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 22,
    level: 3,
    title: "El Agente: Movimiento y Orientación",
    topic: "Controlar un agente mediante instrucciones",
    theory: "El agente es un robot programable dentro de Minecraft.\n• Movimiento hacia adelante y hacia atrás.\n• Giros y orientación.\n• Distancia de desplazamiento.\n• Secuencia de movimientos y automatización de recorridos.",
    dailyExample: "Programar un robot aspiradora para que recorra una habitación.",
    questions: [
      "¿Qué es el agente?",
      "¿Qué instrucciones permiten moverlo?",
      "¿Por qué debemos indicar correctamente su dirección?"
    ],
    exampleProblem: "Un agente debe avanzar, girar y regresar a su posición inicial.",
    exampleSteps: "1. Activar el agente.\n2. Indicar la dirección.\n3. Programar el avance.\n4. Realizar un giro.\n5. Programar el regreso.\n6. Ejecutar el algoritmo.",
    exampleBlocks: ["Agente mover", "Agente girar", "Agente avanzar", "Agente retroceder"],
    challengeTitle: "Reto: Guía al agente",
    objective: "Programar un recorrido utilizando instrucciones de movimiento.",
    instructions: "1. Identifica la posición del agente.\n2. Programa un desplazamiento.\n3. Incorpora un giro.\n4. Programa un segundo desplazamiento.\n5. Ejecuta el programa.\n6. Comprueba que el agente llegue al destino.",
    extra: "Programar un recorrido que forme un cuadrado utilizando instrucciones de movimiento.",
    hints: [
      "Recuerda que un giro cambia la orientación del agente.",
      "Combina 'avanzar ⬆' con bucles si el tramo es largo.",
      "Comprueba tu ruta paso a paso."
    ],
    goalIcon: "🤖",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 23,
    level: 3,
    title: "Coordenadas Tridimensionales X, Y y Z",
    topic: "Ubicar objetos y agentes en un espacio tridimensional",
    theory: "En un mundo 3D necesitamos tres coordenadas:\n• Eje X: dirección horizontal.\n• Eje Y: altura.\n• Eje Z: profundidad.\n• Coordenadas absolutas y relativas.",
    dailyExample: "Ubicar un apartamento en una ciudad: calle (X), piso (Y) y avenida (Z).",
    questions: [
      "¿Qué representa el eje X?",
      "¿Qué representa el eje Y?",
      "¿Qué representa el eje Z?",
      "¿Cómo podemos indicar una ubicación exacta?"
    ],
    exampleProblem: "Colocar un bloque en una posición determinada del mundo virtual.",
    exampleSteps: "1. Identificar las coordenadas iniciales.\n2. Seleccionar el bloque.\n3. Establecer los valores X, Y y Z.\n4. Ejecutar la instrucción.\n5. Observar dónde aparece el bloque.\n6. Modificar una coordenada para comprobar cómo cambia la ubicación.",
    exampleBlocks: ["Posición", "Coordenadas X, Y y Z", "Colocar bloque", "Agente establecer posición"],
    challengeTitle: "Reto: Construye en las coordenadas indicadas",
    objective: "Colocar bloques en diferentes posiciones del mundo virtual.",
    instructions: "1. Identifica las coordenadas indicadas.\n2. Selecciona un tipo de bloque.\n3. Configura X, Y y Z.\n4. Programa la colocación.\n5. Ejecuta el algoritmo.\n6. Comprueba las ubicaciones.",
    extra: "Construir una figura utilizando cinco posiciones diferentes.",
    hints: [
      "Observa el plano del simulador antes de ejecutar.",
      "Usa 'avanzar ⬆' y giros para llegar a la meta.",
      "Evita dejar bloques sueltos."
    ],
    goalIcon: "🧊",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 24,
    level: 3,
    title: "Construcción mediante Instrucciones",
    topic: "Automatizar la colocación y modificación de bloques",
    theory: "Podemos construir automáticamente:\n• Colocar, retirar y reemplazar bloques.\n• Seleccionar materiales.\n• Secuencia de construcción y posición de las estructuras.",
    dailyExample: "Un albañil que coloca ladrillos uno al lado del otro siguiendo un plano.",
    questions: [
      "¿Cómo podemos colocar un bloque mediante código?",
      "¿Qué diferencia existe entre colocar y reemplazar?",
      "¿Por qué es importante planificar una construcción?"
    ],
    exampleProblem: "Construir una pared utilizando instrucciones.",
    exampleSteps: "1. Seleccionar el material.\n2. Identificar la posición inicial.\n3. Determinar el largo y la altura.\n4. Programar la colocación.\n5. Ejecutar el algoritmo.\n6. Comprobar la pared construida.",
    exampleBlocks: ["Colocar bloque", "Establecer posición", "Agente colocar bloque", "Retirar bloque"],
    challengeTitle: "Reto: Construye una pared automática",
    objective: "Crear un programa que construya una pared mediante instrucciones.",
    instructions: "1. Selecciona el material.\n2. Define la posición inicial.\n3. Determina el largo de la pared.\n4. Programa la colocación de los bloques.\n5. Ejecuta el algoritmo.\n6. Comprueba el resultado.",
    extra: "Construir una pared que tenga dos niveles de altura y una abertura para una puerta.",
    hints: [
      "Planifica los pasos antes de arrastrar los bloques.",
      "Usa 'repetir' para no escribir los mismos pasos varias veces.",
      "Prueba tu código con el botón Ejecutar."
    ],
    goalIcon: "🧱",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 25,
    level: 3,
    title: "Repeticiones y Bucles Anidados",
    topic: "Construir estructuras utilizando repeticiones",
    theory: "Un bucle anidado es un bucle dentro de otro bucle:\n• El bucle externo controla las filas.\n• El bucle interno construye cada columna.\n• Permiten crear plataformas y patrones usando muy pocos bloques.",
    dailyExample: "Llenar una caja de huevos recorriendo cada fila y cada espacio.",
    questions: [
      "¿Para qué sirve un bucle?",
      "¿Qué es un bucle anidado?",
      "¿Cómo podemos construir una estructura utilizando menos instrucciones?"
    ],
    exampleProblem: "Construir una plataforma cuadrada.",
    exampleSteps: "1. Identificar el tamaño de la plataforma.\n2. Determinar cuántas filas necesita.\n3. Programar el recorrido de cada fila.\n4. Repetir el procedimiento.\n5. Ejecutar la construcción.\n6. Comprobar el resultado.",
    exampleBlocks: ["Repetir", "Colocar bloque", "Avanzar", "Girar", "Bucles anidados"],
    challengeTitle: "Reto: Construye una plataforma automática",
    objective: "Crear una plataforma utilizando bucles.",
    instructions: "1. Selecciona un material.\n2. Determina el tamaño de la plataforma.\n3. Identifica las instrucciones que se repiten.\n4. Utiliza un bucle para construir una fila.\n5. Utiliza otro bucle para repetir las filas.\n6. Ejecuta el programa y comprueba la estructura.",
    extra: "Construir una plataforma rectangular con dimensiones diferentes de largo y ancho.",
    hints: [
      "Encuentra el patrón que se repite en el camino.",
      "Usa un bloque 'repetir' para reducir tu código.",
      "Asegúrate de girar en la dirección correcta."
    ],
    goalIcon: "🏗️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 26,
    level: 3,
    title: "Condiciones y Detección de Bloques",
    topic: "Tomar decisiones según las características del entorno",
    theory: "El agente puede analizar su entorno:\n• Condiciones Si... entonces y Si... entonces... si no.\n• Detección de bloques e identificación de materiales.\n• Resolución de obstáculos según el resultado.",
    dailyExample: "Una máquina recicladora que separa plástico y papel automáticamente.",
    questions: [
      "¿Qué es una condición?",
      "¿Cómo podemos identificar un bloque?",
      "¿Qué sucede cuando una condición no se cumple?"
    ],
    exampleProblem: "Un agente debe comprobar si encuentra un bloque determinado antes de realizar una acción.",
    exampleSteps: "1. Identificar el bloque que debe detectar.\n2. Programar la condición.\n3. Comprobar si el bloque coincide.\n4. Si coincide, ejecutar una acción.\n5. Si no coincide, realizar otra acción.\n6. Ejecutar el programa.",
    exampleBlocks: ["Si", "Comparación", "Detectar bloque", "Agente", "Colocar bloque"],
    challengeTitle: "Reto: Identifica y reemplaza bloques",
    objective: "Programar un agente que identifique un tipo de bloque y realice una acción cuando lo encuentre.",
    instructions: "1. Selecciona el material que debe identificar.\n2. Configura la condición.\n3. Programa la detección.\n4. Establece la acción cuando se cumpla.\n5. Configura una acción alternativa.\n6. Ejecuta y comprueba.",
    extra: "Crear un programa que diferencie dos tipos de materiales y realice una acción distinta para cada uno.",
    hints: [
      "Utiliza el bloque 'si hay camino adelante / si no'.",
      "Envuelve tu condicional dentro de un bloque 'repetir'.",
      "Revisa qué ocurre en cada rama del condicional."
    ],
    goalIcon: "🔍",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 27,
    level: 3,
    title: "Variables y Listas de Materiales",
    topic: "Almacenar y organizar información",
    theory: "Una variable guarda un solo dato; una lista almacena muchos datos ordenados en posiciones.\n• Agregar y consultar elementos.\n• Longitud de una lista.\n• Recorrido de listas.",
    dailyExample: "Una lista de compras con todos los productos que necesitas.",
    questions: [
      "¿Qué es una variable?",
      "¿Qué es una lista?",
      "¿Para qué sirve guardar varios elementos en una misma lista?"
    ],
    exampleProblem: "Crear una lista de materiales necesarios para construir una casa (Madera, Piedra, Cristal, Ladrillos).",
    exampleSteps: "1. Crear una lista.\n2. Agregar los materiales.\n3. Identificar sus posiciones.\n4. Consultar los elementos.\n5. Recorrer la lista.\n6. Mostrar los materiales.",
    exampleBlocks: ["Crear lista", "Agregar elemento", "Obtener elemento", "Longitud de lista", "Recorrer lista"],
    challengeTitle: "Reto: Mi inventario de materiales",
    objective: "Crear una lista de materiales y mostrar sus elementos mediante programación.",
    instructions: "1. Crea una lista llamada Materiales.\n2. Agrega cinco materiales.\n3. Programa un recorrido de la lista.\n4. Muestra los elementos.\n5. Ejecuta el programa.\n6. Comprueba que todos los materiales aparecen.",
    extra: "Agregar dos nuevos materiales y mostrar cuántos elementos contiene la lista.",
    hints: [
      "Usa bucles y condicionales para completar el recorrido.",
      "Verifica que no queden bloques desconectados.",
      "Pulsa Ejecutar para comprobar tu solución."
    ],
    goalIcon: "🎒",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 28,
    level: 3,
    title: "Funciones y Bloques Personalizados",
    topic: "Crear instrucciones reutilizables",
    theory: "Una función es un bloque personalizado que agrupa varias instrucciones bajo un nombre.\n• Definir y ejecutar una función.\n• Reutilizar instrucciones.\n• División de un problema en tareas y mejor organización del código.",
    dailyExample: "Un botón rápido en el microondas que realiza varios pasos con un solo toque.",
    questions: [
      "¿Qué es una función?",
      "¿Por qué podemos reutilizar una función?",
      "¿Qué ventajas tiene organizar un programa en diferentes funciones?"
    ],
    exampleProblem: "Crear una función llamada ConstruirPared.",
    exampleSteps: "1. Crear una función.\n2. Asignarle un nombre.\n3. Incorporar las instrucciones de construcción.\n4. Guardar la definición.\n5. Ejecutar la función.\n6. Utilizarla nuevamente.",
    exampleBlocks: ["Crear función", "Llamar función", "Repetir", "Colocar bloque", "Movimiento del agente"],
    challengeTitle: "Reto: Crea tu propia construcción automática",
    objective: "Crear una función que construya una estructura y pueda reutilizarse.",
    instructions: "1. Crea una función llamada ConstruirPared.\n2. Agrega las instrucciones de construcción.\n3. Ejecuta la función.\n4. Comprueba el resultado.\n5. Vuelve a llamar la función en otra posición.",
    extra: "Crear una segunda función llamada ConstruirPiso y utilizar ambas funciones para construir una pequeña habitación.",
    hints: [
      "Agrupa los movimientos repetitivos en un bucle 'repetir'.",
      "Usa el camino más corto y limpio posible.",
      "Revisa tu programa antes de ejecutar."
    ],
    goalIcon: "⚙️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 29,
    level: 3,
    title: "Búsqueda, Optimización y Depuración",
    topic: "Mejorar los algoritmos y encontrar información",
    theory: "Optimizar un algoritmo significa reducir instrucciones repetidas para hacerlo más claro y eficiente.\n• Búsqueda de un elemento recorriendo listas y comparando.\n• Identificación de coincidencias.\n• Depuración y eficiencia.",
    dailyExample: "Encontrar una palabra en un diccionario o tomar el camino más corto a casa.",
    questions: [
      "¿Qué significa buscar un elemento?",
      "¿Cómo podemos encontrar un material dentro de una lista?",
      "¿Qué significa optimizar un algoritmo?",
      "¿Por qué debemos corregir errores?"
    ],
    exampleProblem: "Buscar un material específico dentro de una lista de elementos.",
    exampleSteps: "1. Crear una lista de materiales.\n2. Indicar qué material se necesita encontrar.\n3. Recorrer los elementos.\n4. Comparar cada elemento con el buscado.\n5. Mostrar un mensaje cuando exista coincidencia.\n6. Informar cuando no se encuentre.",
    exampleBlocks: ["Listas", "Recorrer lista", "Comparación", "Si", "Variable de búsqueda", "Mostrar mensaje"],
    challengeTitle: "Reto: Encuentra el material",
    objective: "Crear un algoritmo que busque un material dentro de una lista.",
    instructions: "1. Crea una lista de materiales.\n2. Agrega varios elementos.\n3. Define el material que deseas encontrar.\n4. Recorre la lista y compara los elementos.\n5. Muestra si el material fue encontrado.\n6. Ejecuta y comprueba.",
    extra: "Analizar un programa de construcción que contiene instrucciones repetidas y mejorarlo utilizando bucles y funciones.",
    hints: [
      "Usa el menor número posible de bloques.",
      "Combina bucles con condicionales si es necesario.",
      "Asegúrate de llegar a la meta sin chocar."
    ],
    goalIcon: "💡",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 30,
    level: 3,
    title: "Proyecto Final del Nivel 3",
    topic: "Diseño de un proyecto de automatización",
    theory: "La automatización permite que una computadora o un agente realice tareas complejas siguiendo un algoritmo completo:\n• Coordenadas y movimiento del agente.\n• Construcción automatizada.\n• Repeticiones, condiciones, variables, listas y funciones.\n• Pruebas y depuración.",
    dailyExample: "Construir automáticamente una pequeña casa utilizando un agente programado.",
    questions: [
      "¿Qué es la automatización?",
      "¿Cómo organizaste las tareas de tu proyecto?",
      "¿Qué ventajas tuvo usar bucles y funciones?"
    ],
    exampleProblem: "Proyecto modelo: Constructor Automático.",
    exampleSteps: "1. Activar el programa.\n2. Posicionar al agente.\n3. Seleccionar los materiales.\n4. Construir las paredes.\n5. Construir el piso.\n6. Construir el techo.\n7. Finalizar la construcción.",
    exampleBlocks: ["Agente", "Coordenadas", "Funciones", "Repeticiones", "Condiciones", "Materiales"],
    challengeTitle: "PROYECTO: CONSTRUCTOR AUTOMÁTICO",
    objective: "Crear un programa que permita construir una estructura en Minecraft utilizando programación por bloques.",
    instructions: "1. Crear un evento para iniciar el proyecto.\n2. Programar el movimiento del agente.\n3. Utilizar coordenadas para ubicar la construcción.\n4. Seleccionar los materiales.\n5. Construir una estructura mediante instrucciones.\n6. Utilizar al menos un bucle y una función.\n7. Incorporar una condición.\n8. Ejecutar, comprobar y corregir errores.",
    extra: "Crear una construcción con piso, cuatro paredes, puerta, ventanas, techo y diferentes materiales.",
    hints: [
      "¡Última sesión del curso! Aplica todo lo aprendido en los 3 niveles.",
      "Usa bucles y condicionales en una sola torre conectada.",
      "Al llegar a la corona habrás completado las 30 sesiones."
    ],
    goalIcon: "👑",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  }
];
