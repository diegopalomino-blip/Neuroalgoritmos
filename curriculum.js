/**
 * curriculum.js - Manual de Algoritmos y Programación por Bloques para Primaria
 * 3 Niveles • 30 Sesiones completas (Teoría, Ejemplo, Reto Guiado y Desafío Extra)
 */

const COURSE_LEVELS = [
  {
    id: 1,
    name: "Nivel 1: Fundamentos y Pensamiento Lógico",
    range: "Sesiones 1–10",
    objective: "Comprender que una computadora es una máquina precisa que obedece instrucciones exactas, aprender a dividir problemas en pasos pequeños y dominar el control básico del movimiento y la repetición."
  },
  {
    id: 2,
    name: "Nivel 2: Lógica de Decisiones y Datos",
    range: "Sesiones 11–20",
    objective: "Dotar de memoria a los algoritmos mediante variables, enseñar a los programas a tomar decisiones lógicas con condicionales y construir videojuegos interactivos con reglas claras."
  },
  {
    id: 3,
    name: "Nivel 3: Estructuras, Modularidad y Algoritmos Clásicos",
    range: "Sesiones 21–30",
    objective: "Dar el salto al pensamiento de ingeniería de software aprendiendo a manejar colecciones de datos, crear funciones reutilizables y comprender los algoritmos clásicos de búsqueda, ordenamiento y recursividad."
  }
];

const SESSIONS = [
  // ================= NIVEL 1 =================
  {
    id: 1,
    level: 1,
    title: "¿Qué es un Algoritmo?",
    theory: "Un algoritmo es una secuencia ordenada, finita y clara de pasos diseñados para resolver un problema o realizar una tarea. Todos los algoritmos comparten tres características fundamentales:\n• Precisión: Cada paso debe ser claro y no dejar lugar a dudas.\n• Orden: La secuencia importa; alterar el orden cambia el resultado o provoca un error.\n• Finitud: Debe tener un inicio y un final definidos.\n\nAdemás, todo algoritmo sigue el ciclo básico de la informática: Entrada (los datos o materiales que necesitamos), Proceso (los pasos que realizamos) y Salida (el resultado final).",
    example: "Algoritmo: Lavarse los dientes\n• Entrada: Cepillo, pasta dental, agua.\n• Proceso:\n  1. Abrir la llave del agua y mojar el cepillo.\n  2. Colocar un poco de pasta dental sobre las cerdas.\n  3. Cepillar los dientes superiores e inferiores durante dos minutos.\n  4. Enjuagar la boca con agua.\n  5. Enjuagar y guardar el cepillo.\n• Salida: Dientes limpios.",
    practice: "Ordenar una secuencia de 3 bloques de flecha (Avanzar derecha, Avanzar arriba) para llevar a un personaje desde la casilla de inicio hasta su objetivo en línea recta y con un solo giro.",
    extra: "Resolver el mismo camino evitando un obstáculo intermedio, agregando un paso adicional para rodearlo sin tocarlo.",
    goalIcon: "⚡",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 2,
    level: 1,
    title: "Secuenciación e Instrucciones Exactas",
    theory: "En el lenguaje humano solemos usar instrucciones ambiguas (por ejemplo: 've hacia allá' o 'camina un poquito'). Las computadoras no pueden adivinar ni interpretar intenciones; necesitan instrucciones atómicas, es decir, órdenes mínimas, exactas y medibles. A la acción de encadenar estas instrucciones una detrás de otra se le llama secuenciación.",
    example: "• Instrucción ambigua: 'Dibuja una esquina.'\n• Instrucciones exactas:\n  1. Avanzar 3 casillas hacia adelante.\n  2. Girar 90 grados a la derecha.\n  3. Avanzar 2 casillas hacia adelante.",
    practice: "Programar una secuencia de bloques de Avanzar, Girar derecha y Girar izquierda para cruzar un laberinto sencillo de 6 casillas sin chocar contra las paredes.",
    extra: "Recoger un objeto ubicado en una desviación del laberinto antes de llegar a la meta final.",
    goalIcon: "🏁",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 3,
    level: 1,
    title: "Eventos y Disparadores (Triggers)",
    theory: "Un programa no siempre empieza a ejecutarse por sí solo ni hace todo al mismo tiempo. La mayoría de los programas modernos funcionan mediante eventos (también llamados disparadores o triggers). Un evento es una acción externa que despierta una parte del código. Sin un evento inicial, una pila de bloques permanece inactiva.\n\nLos eventos más comunes son:\n• Iniciar el programa (por ejemplo, pulsar una bandera verde o el botón Jugar).\n• Presionar una tecla específica del teclado.\n• Hacer clic o tocar un objeto en la pantalla.",
    example: "• En la vida real: El timbre de una casa es un evento. Solo suena cuando alguien presiona el botón.\n• En bloques:\n  - Al presionar la tecla [Flecha derecha] → Mover 10 pasos.\n  - Al presionar la tecla [Espacio] → Saltar.",
    practice: "Asignar controles básicos a un personaje utilizando cuatro eventos de teclado (arriba, abajo, izquierda y derecha) para moverlo libremente por el escenario.",
    extra: "Añadir el evento Al hacer clic en este objeto para que el personaje emita un sonido o muestre un saludo.",
    goalIcon: "🚀",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 4,
    level: 1,
    title: "Coordenadas Cartesianas (Ejes X y Y)",
    theory: "Para ubicar cualquier objeto en una pantalla digital, los programadores utilizan el plano cartesiano. Está formado por dos líneas imaginarias que se cruzan en el centro:\n• Eje X (horizontal): Controla el movimiento de izquierda a derecha. Los valores negativos están a la izquierda y los positivos a la derecha.\n• Eje Y (vertical): Controla el movimiento de arriba hacia abajo. Los valores negativos están abajo y los positivos arriba.\n• Origen (0, 0): Es el punto exacto en el centro de la pantalla.\n\nDiferencia clave: el movimiento absoluto envía al objeto a un punto exacto sin importar dónde estaba (Ir a X: 50, Y: 0), mientras que el movimiento relativo lo desplaza desde su posición actual (Sumar 10 a X).",
    example: "Si un personaje está en (0, 0) y queremos llevarlo a la esquina superior derecha, necesitamos un valor positivo en X y un valor positivo en Y, por ejemplo: (150, 120).",
    practice: "Utilizar el bloque Ir a X: [ ] Y: [ ] para teletransportar a un personaje exactamente sobre tres puntos marcados en el escenario.",
    extra: "Configurar un evento de reinicio para que, al comenzar el programa, el personaje siempre regrese a la coordenada central (0, 0).",
    goalIcon: "💰",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 5,
    level: 1,
    title: "Depuración (Debugging)",
    theory: "En programación, un error recibe el nombre de bug (bicho o defecto). La historia cuenta que en los inicios de la computación una polilla real quedó atrapada en una máquina y provocó un fallo. Al proceso sistemático de encontrar y corregir estos errores se le denomina depuración (debugging).\n\nExisten dos tipos principales de errores:\n• Error de sintaxis: Usar un bloque incorrecto o no conectar bien las piezas.\n• Error lógico: El programa funciona sin detenerse, pero hace algo diferente a lo que esperábamos (por ejemplo, girar a la izquierda cuando debíamos ir a la derecha).\n\nLa mejor estrategia para depurar es ejecutar el algoritmo paso a paso, observando exactamente en qué instrucción ocurre el fallo.",
    example: "Si un personaje debe dibujar un cuadrado pero termina haciendo una línea recta en zigzag, el error lógico probablemente está en la dirección o en el ángulo de giro (por ejemplo, girar 45° en lugar de 90°).",
    practice: "Analizar un algoritmo ya construido con un error oculto (un giro invertido) que impide llegar a la meta, identificar el bloque culpable y reemplazarlo.",
    extra: "Depurar una secuencia que contiene dos errores simultáneos: una coordenada inicial equivocada y un paso de avance extra.",
    goalIcon: "🐛",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"]
  },
  {
    id: 6,
    level: 1,
    title: "Bucles Finitos (Repetición Controlada)",
    theory: "Uno de los principios más importantes en programación es evitar la repetición innecesaria (conocido en ingeniería como DRY: Do not Repeat Yourself). Cuando una secuencia de instrucciones debe realizarse exactamente igual varias veces, utilizamos un bucle finito (Repetir [N] veces).\n\nLas ventajas de usar bucles son:\n• El código es más corto y fácil de leer.\n• Es más rápido de modificar (si cambias un paso dentro del bucle, cambia para todas las repeticiones).\n• Se cometen menos errores al programar.",
    example: "• Sin bucle (8 bloques): Avanzar, girar 90°, avanzar, girar 90°, avanzar, girar 90°, avanzar, girar 90°.\n• Con bucle (3 bloques): Repetir [4] veces: { Avanzar, Girar 90° }.",
    practice: "Dibujar un cuadrado utilizando el lápiz digital y un bucle Repetir [4] veces.",
    extra: "Modificar el número de repeticiones y el ángulo (recordando que la suma de los giros exteriores de un polígono regular es 360°) para dibujar un triángulo equilátero (3 veces, 120°) y un hexágono (6 veces, 60°).",
    goalIcon: "⭐",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 7,
    level: 1,
    title: "Bucles Infinitos (Por siempre)",
    theory: "Un bucle infinito es una estructura que repite un conjunto de instrucciones de manera continua mientras el programa o videojuego esté encendido. A diferencia del bucle finito, no tiene un contador fijo de vueltas. En el desarrollo de software y videojuegos, este ciclo principal se conoce como Game Loop (bucle del juego) y es lo que mantiene el programa vivo, revisando constantemente si el usuario presiona una tecla o si un objeto se mueve.",
    example: "Un semáforo en la calle ejecuta un bucle infinito: luz verde → luz amarilla → luz roja → y vuelve a empezar con la luz verde sin detenerse.",
    practice: "Colocar los bloques Mover 10 pasos y Rebotar si toca un borde dentro de un bloque Por siempre para lograr un movimiento continuo.",
    extra: "Incorporar un cambio suave de color o tamaño dentro del mismo ciclo infinito.",
    goalIcon: "♾️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 8,
    level: 1,
    title: "Bucles Anidados",
    theory: "Un bucle anidado ocurre cuando colocamos un bucle completo dentro de otro bucle.\n• El bucle externo controla las repeticiones generales o grandes.\n• El bucle interno ejecuta todas sus repeticiones completas por cada una de las vueltas del bucle externo.\n\nSi el bucle externo se repite A veces y el interno se repite B veces, la acción interior se ejecutará un total de A × B veces.",
    example: "El funcionamiento de un reloj: por cada hora que avanza la aguja pequeña (bucle externo), el minutero debe dar una vuelta completa de 60 minutos (bucle interno).\n\nEn geometría con bloques:\n• Repetir [6] veces: (bucle externo)\n  - Repetir [4] veces: { Avanzar 50, Girar 90° } (bucle interno que dibuja un cuadrado)\n  - Girar 60°\nResultado: 6 cuadrados acomodados formando una flor geométrica.",
    practice: "Replicar el algoritmo anterior de dos bucles anidados para dibujar un patrón floral de 6 cuadrados.",
    extra: "Experimentar cambiando el bucle externo a 12 repeticiones y un giro de 30° para crear una mandala más compleja.",
    goalIcon: "🌸",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 9,
    level: 1,
    title: "Apariencia, Disfraces y Temporizadores",
    theory: "Las computadoras ejecutan millones de operaciones por segundo. Si le pedimos a un programa que cambie la imagen (o disfraz) de un personaje varias veces sin ninguna pausa, lo hará tan rápido que el ojo humano solo verá la última imagen o un parpadeo confuso.\n\nLa animación digital funciona igual que el cine o los dibujos animados: mostrando una serie de imágenes estáticas consecutivas a una velocidad controlada (medida en cuadros por segundo o FPS). El bloque Esperar [X] segundos actúa como temporizador para regular el ritmo y crear una ilusión de movimiento natural.",
    example: "Para simular que un personaje camina con dos disfraces (pierna izquierda adelante y pierna derecha adelante):\n• Por siempre:\n  - Siguiente disfraz\n  - Esperar [0.2] segundos",
    practice: "Animar a un personaje alternando entre sus disfraces con una pausa equilibrada de 0.2 segundos mientras avanza.",
    extra: "Agregar un diálogo inicial (Decir ¡Hola! por 2 segundos) antes de comenzar el ciclo de caminata.",
    goalIcon: "🏆",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },
  {
    id: 10,
    level: 1,
    title: "Proyecto Integrador Nivel 1 — Escena Animada Interactiva",
    theory: "Antes de comenzar a programar un proyecto más grande, los desarrolladores realizan una planificación previa utilizando un diagrama de flujo o una lista de requisitos. Planificar permite organizar las ideas, decidir qué personajes participarán y saber qué bloques se necesitarán antes de arrastrarlos al área de trabajo.",
    example: "Ejemplo de planificación:\n• Escenario: Un bosque o el espacio exterior.\n• Personaje principal: Se mueve con las flechas del teclado (Eventos + Coordenadas).\n• Elemento secundario: Se desplaza automáticamente de lado a lado (Bucle infinito + Rebote).\n• Efecto visual: Ambos cambian de disfraz con temporizador (Animación).",
    practice: "Diseñar una escena animada completa que incluya obligatoriamente: 1. Evento de inicio en coordenadas iniciales. 2. Personaje controlado con teclado. 3. Objeto con movimiento automático en bucle Por siempre. 4. Animación de disfraces con Esperar.",
    extra: "Optimizar la escena usando el menor número de bloques posible y sin dejar bloques sueltos.",
    goalIcon: "🎬",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat"]
  },

  // ================= NIVEL 2 =================
  {
    id: 11,
    level: 2,
    title: "Variables (La Memoria del Algoritmo)",
    theory: "Una variable es un espacio en la memoria de la computadora que tiene un nombre único (etiqueta) y almacena un dato que puede cambiar durante la ejecución del programa.\n\nToda variable atraviesa tres momentos importantes:\n1. Declaración / Creación: Elegir un nombre claro y descriptivo (ejemplo: Puntos, Vidas, Tiempo).\n2. Inicialización: Darle un valor inicial al comenzar el programa (por ejemplo, Dar a [Puntos] el valor 0).\n3. Modificación: Cambiar su valor cuando ocurre un evento (por ejemplo, Sumar 1 a [Puntos]).",
    example: "En un partido de fútbol, el marcador funciona como dos variables (Goles_Local y Goles_Visitante). Al inicio del partido ambas se inicializan en 0 y se incrementan en 1 cada vez que el balón entra en la portería.",
    practice: "Crear la variable Puntos, inicializarla en 0 al pulsar la bandera verde y aumentarla en 1 cada vez que el usuario haga clic sobre una estrella.",
    extra: "Hacer que la estrella se teletransporte a una nueva coordenada después de cada clic.",
    goalIcon: "🪙",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_path"]
  },
  {
    id: 12,
    level: 2,
    title: "Tipos de Datos",
    theory: "No toda la información que guarda una computadora es del mismo tipo. Para procesarla correctamente, los datos se clasifican en tres categorías básicas:\n• Numéricos (Números): Cantidades con las que se puede sumar, restar, multiplicar o dividir (ej. 10, 0, -5, 3.5).\n• Cadenas de texto (Strings): Palabras, frases o símbolos encerrados entre comillas (ej. 'Hola', 'Ana', 'Nivel 1'). No se pueden multiplicar matemáticamente, pero sí unir (concatenar).\n• Booleanos: Datos lógicos que solo pueden tener uno de dos valores posibles: Verdadero (True) o Falso (False).",
    example: "• Edad: 9 (Número).\n• Nombre: 'Sofía' (Texto).\n• ¿Está lloviendo?: Falso (Booleano).\n• Concatenación: Unir '¡Hola, ' + 'Sofía' produce '¡Hola, Sofía'.",
    practice: "Programar un asistente interactivo que pregunte el nombre del usuario, guarde la respuesta y muestre un saludo personalizado usando el bloque Unir [ ] y [ ].",
    extra: "Realizar una segunda pregunta (por ejemplo, sobre su pasatiempo favorito) e incluir ambas respuestas en una misma frase final.",
    goalIcon: "📘",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_if_path"]
  },
  {
    id: 13,
    level: 2,
    title: "Condicionales Simples (Si... entonces)",
    theory: "Hasta ahora los programas seguían un único camino recto. Un condicional simple permite que el algoritmo tome una decisión y ejecute un bloque de código únicamente si se cumple una condición booleana (Verdadero). Si la condición es Falsa, el programa simplemente ignora esas instrucciones y continúa.\n\nEstructura: Si <condición> entonces [acción]",
    example: "• En la vida real: Si está lloviendo, entonces abre el paraguas. (Si no llueve, no haces nada).\n• En un videojuego: Si el personaje toca una moneda, entonces suma 1 punto y reproduce un sonido.",
    practice: "Dentro de un bucle Por siempre, colocar el condicional Si <tocando [manzana]?> entonces para sumar 1 a la variable Puntos y ocultar la manzana.",
    extra: "Añadir un mensaje breve ('¡Muy bien!') que aparezca solo en el instante en que se recoge el objeto.",
    goalIcon: "🍎",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_path"]
  },
  {
    id: 14,
    level: 2,
    title: "Condicionales Dobles (Si... entonces... si no)",
    theory: "A veces no basta con actuar solo cuando la condición es verdadera; también necesitamos definir una respuesta alternativa cuando es falsa. El condicional doble ofrece dos caminos mutuamente excluyentes (el programa siempre tomará uno de los dos, nunca ambos a la vez).\n\nEstructura: Si <condición> entonces [acción A] si no [acción B]",
    example: "• En la vida real: Si tienes la llave, entonces abres la puerta; si no, tocas el timbre.\n• En una trivia: Si la respuesta del usuario es 'París', entonces decir '¡Correcto!'; si no, decir 'Respuesta incorrecta'.",
    practice: "Crear una pregunta matemática usando Preguntar [ ] y esperar y evaluar el resultado con un bloque Si... entonces... si no.",
    extra: "Sumar 1 a Puntos cuando el usuario acierte y restar 1 a la variable Vidas cuando se equivoque.",
    goalIcon: "💎",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 15,
    level: 2,
    title: "Operadores Matemáticos y Relacionales",
    theory: "Los operadores son herramientas que permiten transformar o comparar datos:\n• Operadores matemáticos: Realizan cálculos (+ suma, - resta, * multiplicación, / división y módulo que calcula el residuo de una división).\n• Operadores relacionales: Comparan dos valores y siempre devuelven un resultado booleano (Verdadero o Falso):\n  - > (Mayor que)\n  - < (Menor que)\n  - = (Igual a)",
    example: "• 10 > 5 devuelve Verdadero.\n• 3 = 7 devuelve Falso.\n• 10 módulo 2 es 0 (sirve para saber si un número es par).",
    practice: "Programar el sistema de una tienda virtual: solo se puede comprar un objeto si Monedas > 4. Si la condición se cumple, se restan 5 monedas al saldo.",
    extra: "Utilizar la rama si no para informar al usuario cuántas monedas le faltan para realizar la compra.",
    goalIcon: "🧪",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 16,
    level: 2,
    title: "Operadores Lógicos (Y, O, NO)",
    theory: "Cuando necesitamos evaluar más de una condición al mismo tiempo, combinamos expresiones booleanas usando operadores lógicos:\n• Y (AND): El resultado es verdadero solo si ambas condiciones son verdaderas.\n• O (OR): El resultado es verdadero si al menos una de las condiciones es verdadera.\n• NO (NOT): Invierte el resultado (lo verdadero se vuelve falso y viceversa).",
    example: "• Operador Y: Para entrar a la montaña rusa debes tener altura > 120 Y boleto = Verdadero.\n• Operador O: Puedes pagar con efectivo = Verdadero O tarjeta = Verdadero.\n• Operador NO: Avanza mientras NO <tocando la pared>.",
    practice: "Programar una puerta secreta que solo se abra si el jugador cumple dos requisitos a la vez: <Llave = 1> Y <Nivel > 1>.",
    extra: "Programar un peligro ambiental donde el jugador pierda una vida si toca el agua O toca el fuego.",
    goalIcon: "🔐",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 17,
    level: 2,
    title: "Bucle Condicional (Repetir hasta que)",
    theory: "Existen situaciones en las que no sabemos de antemano cuántas repeticiones serán necesarias para completar una tarea. Para estos casos utilizamos el bucle controlado por condición: Repetir hasta que <condición>. El ciclo continuará ejecutándose mientras la condición sea falsa y se detendrá exactamente en el momento en que se vuelva verdadera.",
    example: "• Bucle finito: 'Camina 10 pasos.'\n• Bucle condicional: 'Camina hasta que llegues a la puerta.'",
    practice: "Hacer que una abeja avance hacia la derecha utilizando Repetir hasta que <tocando [flor]?> y que diga '¡Llegué!' al salir del bucle.",
    extra: "Combinar el desplazamiento con un cambio de disfraz dentro del mismo bucle para que mueva sus alas durante el vuelo.",
    goalIcon: "🌻",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 18,
    level: 2,
    title: "Eventos de Mensajería (Broadcast)",
    theory: "En proyectos con varios personajes o escenarios, los objetos necesitan comunicarse y coordinarse entre sí. La mensajería (o broadcast) funciona como una señal invisible enviada a todo el programa: un objeto emite un mensaje con un nombre clave y cualquier otro objeto que tenga el bloque Al recibir [mensaje] reaccionará al instante.",
    example: "Cuando el árbitro hace sonar el silbato (emite el mensaje '¡Fin del partido!'), todos los jugadores se detienen, el cronómetro se apaga y el marcador muestra el resultado final al mismo tiempo.",
    practice: "Programar un botón de Nivel 2 que, al ser presionado, envíe el mensaje 'CambiarNivel'. El escenario recibe el mensaje para cambiar el fondo y el propio botón se oculta.",
    extra: "Hacer que un personaje enemigo también escuche 'CambiarNivel' para aumentar su velocidad de movimiento.",
    goalIcon: "🔔",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_path"]
  },
  {
    id: 19,
    level: 2,
    title: "Números Aleatorios",
    theory: "En informática, la aleatoriedad (técnicamente pseudoaleatoriedad) permite generar un número impredecible dentro de un rango mínimo y máximo. Es una herramienta esencial en videojuegos y simulaciones para evitar que todas las partidas sean exactamente iguales.",
    example: "• El lanzamiento de un dado se simula con Número al azar entre [1] y [6].\n• Para que un objeto aparezca en cualquier punto horizontal de una pantalla de 400 píxeles de ancho centrada en 0, usamos Número al azar entre [-200] y [200].",
    practice: "Hacer que una fruta aparezca en la parte superior de la pantalla (Y: 160) pero con una coordenada X aleatoria en cada repetición.",
    extra: "Hacer que la fruta caiga verticalmente y, al tocar el suelo, vuelva a subir a una nueva posición X aleatoria.",
    goalIcon: "🎁",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 20,
    level: 2,
    title: "Proyecto Integrador Nivel 2 — Videojuego de Recolección",
    theory: "La mayoría de los videojuegos se organizan mediante una Máquina de Estados Finitos, que divide la experiencia en fases claras:\n1. Estado Inicio: Muestra el título, instrucciones y botón de jugar; reinicia las variables.\n2. Estado Jugando: Activa los controles, la aparición aleatoria de objetos y la suma/resta de puntos y vidas.\n3. Estado Fin (Game Over): Se activa cuando Vidas = 0; detiene el movimiento y muestra el puntaje final.",
    example: "Ejemplo de flujo de variables:\nAl iniciar: Puntos = 0, Vidas = 3.\nDurante el juego: Si atrapa una fruta → Puntos + 1. Si la fruta cae al suelo → Vidas - 1.\nCondición de fin: Si Vidas = 0 → Enviar mensaje 'GameOver'.",
    practice: "Construir un videojuego completo ('Atrapa la Fruta') que integre: 1. Canasta controlada por teclado. 2. Frutas que caen desde coordenadas X aleatorias. 3. Contadores visibles de Puntos y Vidas. 4. Pantalla de Game Over cuando Vidas = 0.",
    extra: "Optimizar la estructura lógica utilizando bloques condicionales y repeticiones.",
    goalIcon: "🍓",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },

  // ================= NIVEL 3 =================
  {
    id: 21,
    level: 3,
    title: "Listas (Arreglos / Arrays)",
    theory: "Cuando necesitamos guardar muchos datos relacionados (por ejemplo, 20 puntajes o los objetos de una mochila), crear 20 variables distintas sería muy desordenado. Una lista (o arreglo) permite almacenar múltiples valores bajo un solo nombre, organizados en casilleros numerados.\n\nConceptos clave de una lista:\n• Índice: El número de posición que ocupa cada elemento (1, 2, 3...).\n• Longitud: La cantidad total de elementos guardados en la lista actualmente.\n• Operaciones básicas: Añadir al final, insertar en una posición, eliminar un elemento y leer un elemento según su índice.",
    example: "Lista Inventario:\n• Posición 1: 'Llave dorada'\n• Posición 2: 'Poción'\n• Posición 3: 'Mapa'\nLongitud de la lista = 3.",
    practice: "Crear una lista llamada Inventario y programar que, cada vez que el personaje toque un objeto coleccionable, su nombre se añada a la lista.",
    extra: "Asegurarse de que la lista se vacíe por completo (Eliminar todos de [Inventario]) al reiniciar el juego.",
    goalIcon: "🎒",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 22,
    level: 3,
    title: "Recorrido de Listas e Iteradores",
    theory: "Recorrer una lista significa visitar cada uno de sus elementos desde el primero hasta el último para leerlos, sumarlos, filtrarlos o buscar un valor específico. Para hacerlo automáticamente, combinamos un bucle con una variable llamada iterador (o índice) que empieza en 1 y aumenta de 1 en 1 hasta alcanzar la longitud de la lista.",
    example: "Algoritmo para sumar una lista de 4 números [5, 10, 3, 2]:\n1. Total = 0, índice = 1.\n2. Repetir (longitud de lista) veces:\n   • Total = Total + elemento (índice) de [lista]\n   • índice = índice + 1\nResultado final: Total = 20.",
    practice: "Crear una lista con 5 calificaciones y usar un iterador para que el personaje las lea y muestre una por una.",
    extra: "Modificar el recorrido usando un condicional Si > para descubrir y mostrar cuál es el número más alto guardado en la lista.",
    goalIcon: "🔍",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 23,
    level: 3,
    title: "Funciones y Bloques Personalizados (Modularidad)",
    theory: "La modularidad consiste en dividir un problema grande en subproblemas pequeños y manejables. En programación por bloques, esto se logra creando funciones o bloques personalizados. Una vez que defines un bloque nuevo con un conjunto de instrucciones internas, puedes llamarlo (usarlo) tantas veces como necesites con una sola pieza.\n\nVentajas principales:\n• Abstracción: Simplifica la lectura del programa principal.\n• Reutilización: Evita copiar y pegar la misma pila de bloques en varios lugares.\n• Mantenimiento: Si deseas mejorar una acción, solo la editas dentro de su definición.",
    example: "En lugar de repetir 5 bloques cada vez que un personaje debe saltar, creamos el bloque Saltar que contiene: subir en Y, esperar un instante y bajar en Y.",
    practice: "Definir un bloque personalizado llamado Celebrar (que haga girar al personaje, cambiar de color y decir '¡Bien!') y llamarlo al presionar una tecla.",
    extra: "Reutilizar el mismo bloque Celebrar dentro del condicional que ocurre cuando el jugador alcanza 5 puntos.",
    goalIcon: "⚙️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 24,
    level: 3,
    title: "Parámetros y Argumentos",
    theory: "Una función se vuelve mucho más poderosa cuando puede recibir datos de entrada para adaptarse a distintas situaciones.\n• Parámetro: Es la variable de entrada que se define dentro del título del bloque personalizado (por ejemplo, lados o tamaño).\n• Argumento: Es el valor real que le entregamos cuando usamos ese bloque (por ejemplo, 3 y 100).",
    example: "Definición: DibujarPoligono (lados, tamaño)\n• Repetir (lados) veces:\n  - Mover (tamaño) pasos\n  - Girar (360 / lados) grados\nAl llamar a DibujarPoligono (4, 80) dibuja un cuadrado mediano; al llamar a DibujarPoligono (8, 40) dibuja un octágono pequeño.",
    practice: "Crear el bloque DibujarPoligono (lados, tamaño) utilizando la fórmula 360 / lados para el ángulo de giro.",
    extra: "Llamar al bloque tres veces seguidas con distintos argumentos para dibujar un triángulo, un cuadrado y un pentágono en la misma pantalla.",
    goalIcon: "🎨",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 25,
    level: 3,
    title: "Clonación e Instancias",
    theory: "En videojuegos y simulaciones es común necesitar decenas de objetos idénticos al mismo tiempo (como balas, asteroides, burbujas o gotas de lluvia). En lugar de duplicar el código en 20 personajes distintos, utilizamos clonación:\n• El personaje original actúa como un molde o plantilla (suele mantenerse oculto).\n• Cada clon es una instancia independiente que nace con el evento Al comenzar como clon y tiene su propio ciclo de vida.\n• Siempre es buena práctica usar Eliminar este clon cuando el objeto deja de ser necesario para no saturar la memoria.",
    example: "Una nave espacial clona un único objeto llamado Láser cada vez que el jugador presiona la barra espaciadora. Cada clon del láser sube verticalmente hasta tocar el borde superior y se destruye a sí mismo.",
    practice: "Programar un sistema de disparos usando Crear clon de mí mismo, Al comenzar como clon y Eliminar este clon.",
    extra: "Crear una lluvia continua de estrellas que caen desde posiciones aleatorias en la parte superior cada 0.5 segundos.",
    goalIcon: "🛸",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 26,
    level: 3,
    title: "Búsqueda Lineal vs. Búsqueda Binaria",
    theory: "Encontrar un dato específico dentro de una lista es uno de los problemas clásicos de la informática. Existen dos estrategias fundamentales:\n• Búsqueda Lineal: Revisar los elementos uno por uno desde el inicio hasta encontrar el buscado. Funciona en listas desordenadas, pero si la lista es muy grande puede tardar mucho tiempo.\n• Búsqueda Binaria: Requiere que la lista esté ordenada. Consiste en ir siempre al elemento del medio: si el número buscado es mayor, se descarta toda la mitad izquierda; si es menor, se descarta toda la mitad derecha. Es muchísimo más rápida porque divide el problema a la mitad en cada paso.",
    example: "Para adivinar un número entre 1 y 100:\n• Lineal: En el peor caso necesita hasta 100 intentos.\n• Binaria: En el peor caso necesita como máximo 7 intentos (100 → 50 → 25 → 12 → 6 → 3 → 1).",
    practice: "Programar el juego 'Adivina mi número' (del 1 al 20): el programa elige un número al azar y le indica al jugador si su intento es 'Más alto' o 'Más bajo' hasta acertar.",
    extra: "Añadir una variable Intentos para contar e informar en cuántos pasos se logró encontrar el número.",
    goalIcon: "🔑",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 27,
    level: 3,
    title: "Algoritmo de Ordenamiento Burbuja (Bubble Sort)",
    theory: "El ordenamiento burbuja es un algoritmo clásico para organizar una lista de números de menor a mayor. Su principio es muy sencillo:\n1. Comparar dos elementos vecinos (posición i y posición i + 1).\n2. Si el de la izquierda es mayor que el de la derecha, intercambiarlos de lugar.\n3. Repetir el recorrido hasta que toda la lista quede ordenada. Se llama burbuja porque los números más grandes flotan poco a poco hacia el final de la lista.\n\nPara intercambiar dos valores sin perder ninguno en el proceso, siempre se necesita una tercera variable auxiliar llamada Temporal.",
    example: "Ejemplo de intercambio con Temporal:\nSi A = 9 y B = 3:\n1. Temporal = A (Temporal guarda el 9).\n2. A = B (A ahora vale 3).\n3. B = Temporal (B ahora vale 9).",
    practice: "Practicar el intercambio correcto de dos variables (A y B) utilizando una variable Temporal.",
    extra: "Aplicar esta misma lógica de comparación e intercambio para ordenar dos casilleros vecinos dentro de una lista de puntajes.",
    goalIcon: "🥇",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 28,
    level: 3,
    title: "Recursividad Visual",
    theory: "La recursividad ocurre cuando una función o bloque personalizado se llama a sí mismo para resolver una versión más pequeña del mismo problema.\n\nPara que una función recursiva no se ejecute eternamente (lo que causaría un error de desbordamiento de memoria), siempre debe incluir un caso base: una condición que detiene las llamadas recursivas.",
    example: "Bloque recursivo: Espiral (tamaño)\n• Si <tamaño < 5> entonces → Detener (Caso base).\n• Mover (tamaño) pasos.\n• Girar 90°.\n• Espiral (tamaño - 5) (Llamada recursiva más pequeña).",
    practice: "Programar el bloque recursivo Espiral (tamaño) con su caso base y ejecutarlo partiendo desde tamaño = 100.",
    extra: "Cambiar el ángulo de giro de 90° a 85° para observar cómo la recursividad genera un efecto visual de túnel giratorio.",
    goalIcon: "🌳",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 29,
    level: 3,
    title: "Optimización y Complejidad Básica",
    theory: "En informática, que un algoritmo funcione no siempre es suficiente; también importa su eficiencia. Dos programas pueden producir exactamente el mismo resultado en pantalla, pero uno puede usar menos memoria y realizar muchos menos pasos internos. A la medida de cómo crece el trabajo de un algoritmo cuando aumentan los datos se le llama complejidad computacional.\n\nOptimizar (o refactorizar) significa mejorar la estructura de un código existente para hacerlo más corto, limpio y rápido sin cambiar lo que hace.",
    example: "• Código sin optimizar: Escribir 16 bloques seguidos para mover y girar un objeto.\n• Código optimizado: Encapsular el patrón repetitivo en un bucle o función personalizada, reduciendo el programa a 4 o 5 bloques fáciles de entender.",
    practice: "Analizar un programa proporcionado que funciona correctamente pero contiene 16 bloques redundantes, y reescribirlo usando bucles y funciones para lograr el mismo resultado con 6 bloques o menos.",
    extra: "Revisar el código de un proyecto anterior propio y proponer al menos una mejora de optimización.",
    goalIcon: "⏱️",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  },
  {
    id: 30,
    level: 3,
    title: "Proyecto Final — Desarrollo de Aplicación Integradora",
    theory: "Un proyecto de software completo reúne todos los pilares del pensamiento computacional aprendidos a lo largo de los tres niveles:\n1. Descomposición: Dividir la idea en pantallas y reglas claras.\n2. Estructuras de datos: Elegir las variables y listas necesarias.\n3. Lógica y control: Conectar eventos, bucles, condicionales y mensajes.\n4. Modularidad y pruebas: Usar funciones propias y depurar el programa antes de presentarlo.",
    example: "Opciones de proyecto modelo:\n• Opción A — Trivia Inteligente: Utiliza listas para almacenar preguntas y respuestas, variables para puntaje/vidas y condicionales para evaluar el rendimiento final.\n• Opción B — Defensor del Espacio: Nave controlada con teclado, sistema de clonación para disparos láser, aparición aleatoria de obstáculos y estados de juego (Inicio / Jugando / Game Over).\n• Opción C — Estudio de Arte Geométrico: Panel interactivo con botones que ejecutan funciones con parámetros y trazos recursivos para dibujar figuras complejas.",
    practice: "Seleccionar una de las tres opciones, planificar su funcionamiento por escrito, construir el programa integrando al menos cinco conceptos clave del curso (eventos, bucles, variables, condicionales, listas o funciones propias) y realizar una prueba completa de depuración.",
    extra: "¡Felicitaciones! Has completado las 30 sesiones del Manual de Algoritmos y Programación por Bloques.",
    goalIcon: "👑",
    tools: ["robot_move", "robot_turn_left", "robot_turn_right", "robot_repeat", "robot_if_else_path"]
  }
];
