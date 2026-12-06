/* Contenido didáctico de la exposición.
   Los textos de los juegos (descripción, normas, variantes...) NO están aquí:
   salen de data.js, que reproduce el Excel. Aquí va el análisis del grupo.
   Convención: **texto** se muestra en negrita. */

window.CONTENIDO = {
  meta: {
    titulo: 'El cuerpo dispone, la mente predispone',
    subtitulo: 'Seis juegos en progresión para iniciarse en los deportes de invasión',
    destinatarios: 'Alumnado de 10 a 12 años (5.º y 6.º de Primaria)',
    asignatura: 'Juegos e Iniciación Deportiva',
    curso: '3.º de CAFyD',
    universidad: 'Universidad Europea del Atlántico (Santander)',
    /* Escribid aquí vuestros nombres para que aparezcan en la portada y en el pie. */
    autores: ''
  },

  /* ---------- PUNTO DE PARTIDA ---------- */
  puntoDePartida: {
    meta: 'Que el alumnado pase de **responder a una señal** a **resolver un partido**: conservar el móvil, ayudar al compañero, atacar el espacio rival y finalizar.',
    aprendizajes: [
      { t: 'Percibir mejor', d: 'Atender a la vez a señales, compañeros, adversarios y espacio.' },
      { t: 'Decidir mejor', d: 'Elegir a quién pasar, cuándo moverse y cuándo atacar o defender.' },
      { t: 'Ejecutar mejor', d: 'Pasar y recibir en movimiento, esquivar, botar y lanzar.' },
      { t: 'Cooperar y oponerse', d: 'Entender roles, normas compartidas y el juego en equipo.' }
    ],
    grupo: 'Pensada para **10-12 años**, la etapa de formación deportiva multilateral, cuyo objetivo en nuestros apuntes es «desarrollar coordinación múltiple y familiarización táctica general».',
    regla: 'En cada paso sube **al menos una** de las dos dimensiones y **ninguna baja**.',
    apoyo: 'Los apuntes del Tema 2 piden progresar en dificultad **motriz** y **cognitiva** (Viciana, 2002). Por eso valoramos cada juego en dos escalas separadas.',
    aviso: 'Las puntuaciones de 1 a 5 son una valoración pedagógica del grupo, razonada juego a juego. No son datos medidos.'
  },

  escalas: {
    fisica: [
      'Movimientos simples, casi sin desplazamiento e intensidad baja.',
      'Desplazamientos variados a intensidad baja o moderada con habilidades básicas.',
      'Intensidad moderada-alta e intermitente: esquivas, cambios de dirección y habilidades combinadas.',
      'Intensidad alta y continua: acciones encadenadas a velocidad y coordinación con compañeros en movimiento.',
      'Exigencia de partido: habilidades específicas (lanzar, botar, fintar) a ritmo de juego real y de forma sostenida.'
    ],
    cognitiva: [
      'Un estímulo conocido y una respuesta.',
      'Pocos estímulos y un código o norma que recordar, sin adversarios.',
      'Compañeros y adversarios en movimiento; elegir entre varias opciones con algo de prisa.',
      'Leer a la vez a compañeros y adversarios, anticipar y aplicar varias normas restrictivas.',
      'Juego global: muchos estímulos, decisiones encadenadas (conservar, progresar, finalizar, defender) y roles diferenciados.'
    ]
  },

  /* ---------- MODELOS DE ENSEÑANZA (según los apuntes del Tema 2) ---------- */
  modelos: {
    intro: 'Los apuntes clasifican los modelos de iniciación deportiva en **verticales** (un deporte concreto) y **horizontales** (varios deportes que comparten estructura). Dentro de cada uno hay dos aproximaciones.',
    vertical: {
      nombre: 'Modelo vertical',
      idea: '«Cada deporte es diferente a los demás y requiere una enseñanza específica y diferenciada.» La progresión se dirige a una modalidad concreta.',
      variantes: [
        {
          nombre: 'Vertical tradicional o técnico',
          cita: 'De lo particular y preciso (la técnica) a lo general y complejo (la situación real de juego) por acumulación (Blázquez Sánchez, 1995).',
          pasos: ['Adquirir la habilidad específica en situaciones descontextualizadas', 'Aplicarla en situaciones parciales de juego', 'Integrarla en situaciones reales de juego'],
          rasgos: 'Directivo, mando directo y asignación de tareas, repetición en filas, poco lúdico.'
        },
        {
          nombre: 'Vertical centrado en el juego',
          cita: 'Se asume que lo aprendido en los juegos que se usan como recurso se transfiere al deporte en cuestión.',
          pasos: ['Juegos simplificados', 'Minideporte', 'Forma adulta'],
          rasgos: 'Más lúdico, pero sigue orientado a un solo deporte desde el principio.'
        }
      ],
      objetivo: 'Aprender un deporte concreto.',
      riesgo: 'Especialización temprana y poca transferencia a otros deportes.'
    },
    horizontal: {
      nombre: 'Modelo horizontal',
      idea: 'Trabaja aprendizajes comunes a varias modalidades que comparten estructura y principios de juego. Rasgos de los apuntes: reflexivo, transversal, lúdico, comprensivo y táctico.',
      variantes: [
        {
          nombre: 'Horizontal estructural',
          cita: 'Parte de globalizar la iniciación de los deportes que comparten una misma naturaleza estructural y funcional, sobre todo los de cooperación-oposición de espacio común y participación simultánea.',
          pasos: ['Relación del jugador con el adversario', 'Relación con compañeros y adversarios', 'Equipos, espacio propio y rival, meta', 'Integración del móvil y del reglamento'],
          pasosNota: 'Los apuntes no fijan unos pasos para este enfoque: esta ordenación es nuestra, a modo de ejemplo.',
          rasgos: 'Desarrolla progresivamente los elementos de la estructura (espacio, compañeros, adversarios, móvil, meta, reglas) y sus relaciones. La variante fenómeno-estructural se apoya en la transferencia: el jugador reconoce esa estructura en otros deportes.'
        },
        {
          nombre: 'Horizontal comprensivo',
          cita: 'Comprender la lógica del juego y tomar decisiones mediante juegos modificados (TGfU, Bunker y Thorpe). «Entender por qué se necesita una técnica para luego aplicarla.»',
          pasos: ['Iniciación integrada con juegos deportivos modificados', 'Transición: juegos modificados, situaciones de juego y minideportes', 'Introducción al deporte estándar'],
          rasgos: 'Agrupa los juegos por su lógica: blanco y diana, bate y campo, cancha dividida, muro-red e invasión. El docente diseña el juego, exagera el problema táctico y pregunta.'
        }
      ],
      objetivo: 'Aprender principios comunes a varios deportes.',
      riesgo: 'Quedarse en el juego sin llegar a ningún deporte.'
    },
    comparativa: [
      ['Qué se aprende', 'Un deporte concreto', 'Principios comunes a varios deportes'],
      ['Punto de partida', 'La técnica, o juegos simplificados de ese deporte', 'Juegos modificados con la lógica de una familia de deportes'],
      ['Cómo progresa', 'Técnica → situación parcial → juego real, o juego simplificado → minideporte → forma adulta', 'Estructura del juego, o fases de iniciación, transición y deporte estándar'],
      ['Papel del alumnado', 'Ejecuta la tarea que se le propone', 'Resuelve problemas y explica por qué'],
      ['Papel del docente', 'Instruye, demuestra y corrige', 'Diseña y modifica el juego, y hace preguntas'],
      ['Transferencia que busca', 'Del juego al deporte concreto', 'Entre deportes con la misma estructura'],
      ['Riesgo', 'Especialización temprana y desmotivación', 'No llegar a profundizar en ningún deporte']
    ],
    tacticaVsTecnica: {
      tactica: '**Comprensión táctica**: saber qué hacer y por qué (conservar, progresar, apoyar, finalizar) leyendo la situación.',
      tecnica: '**Dominio técnico**: saber cómo hacerlo (el gesto del pase, del bote o del lanzamiento).',
      nota: 'En el enfoque comprensivo la técnica aparece cuando el juego la pide. Un alumno puede pasar de pecho perfectamente y aun así no saber a quién pasar.'
    },
    hibrido: 'Nuestra secuencia es **híbrida**, algo que los apuntes recogen como hibridación de modelos: abre con dos recursos de pase procedentes de sesiones de un deporte, construye los principios de invasión con juegos horizontales y termina en un minideporte, que es la puerta del modelo vertical.',
    ejemplosBD: [
      { modelo: 'Vertical tradicional o técnico', juegos: ['J001', 'J094', 'J095', 'J086', 'J088', 'J074'], nota: 'Tareas técnicas cerradas: pases por parejas, aprendizajes de voleibol, ejercicios de técnica de pickleball y floorball.' },
      { modelo: 'Vertical centrado en el juego', juegos: ['J051', 'J052', 'J082'], nota: 'Progresiones de un solo deporte que acaban en minideporte (rugby, baloncesto).' },
      { modelo: 'Horizontal estructural', juegos: ['J034', 'J046', 'J012'], nota: 'Juegos de persecución e invasión sin un deporte concreto.' },
      { modelo: 'Horizontal comprensivo', juegos: ['J039', 'J042', 'J043'], nota: 'Juegos modificados que exageran un problema táctico de invasión.' }
    ]
  },

  /* ---------- TRANSFERENCIA (no confundir con los modelos) ---------- */
  transferencia: {
    def: 'Hay transferencia cuando lo aprendido en una tarea influye en otra. Los apuntes la clasifican así:',
    tipos: [
      ['Según el efecto', 'Positiva (ayuda), negativa (estorba) o nula'],
      ['Según el orden', 'Proactiva (lo anterior influye en lo nuevo) o retroactiva (lo nuevo modifica lo anterior)'],
      ['Según el nivel', 'Vertical (una tarea sencilla sirve de base a otra más compleja) o lateral (se aplica a otra tarea de complejidad parecida en otro contexto)']
    ],
    ejemploJudo: 'Aprender a caer en judo y usarlo luego para tirarse en voleibol o para ser placado en rugby es **transferencia positiva, lateral y proactiva** de una habilidad motriz. No es un modelo de enseñanza: es lo que ocurre con un aprendizaje concreto.',
    ejemploBD: 'En nuestra base de datos pasa algo parecido: en «El foso» (Grupo 1) hay que recepcionar la caída con una voltereta, y en «Rompe defensas» (Grupo 1) se puede anotar lanzándose a la colchoneta.',
    noConfundir: '«Modelo vertical» y «modelo horizontal» describen **cómo se organiza la enseñanza** (un deporte o varios con la misma estructura). «Transferencia vertical» y «lateral» describen **cómo pasa un aprendizaje** de una tarea a otra. Que compartan las palabras no los hace equivalentes.',
    enLaSecuencia: 'Dentro de la secuencia, cada juego aprovecha el anterior (transferencia **vertical y proactiva**). Entre el juego 5 (ultimate) y el 6 (balonmano) los principios de invasión pasan de un deporte a otro (transferencia **lateral**).'
  },

  /* ---------- PROCESAMIENTO DE LA INFORMACIÓN ---------- */
  procesamiento: {
    intro: 'Cuando alguien juega, el cuerpo no actúa solo: antes hay que captar información y decidir. Usamos el modelo de procesamiento de la información (Marteniuk, 1976) y los factores de complejidad de cada mecanismo (Sánchez Bañuelos, 1986).',
    mecanismos: [
      { id: 'P', nombre: 'Mecanismo perceptivo', verbo: 'Percibe', d: 'Capta, selecciona e interpreta los estímulos del entorno: visuales, auditivos, táctiles, espaciales y del propio movimiento.',
        factores: ['Número de estímulos', 'Velocidad de aparición', 'Intensidad', 'Distancia', 'Estáticos o dinámicos', 'Conocidos o imprevisibles'] },
      { id: 'D', nombre: 'Mecanismo de decisión', verbo: 'Decide', d: 'Procesa lo percibido y elige la respuesta más adecuada entre las posibles.',
        factores: ['Respuestas posibles', 'Decisiones que tomar', 'Tiempo para decidir', 'Información que recordar', 'Necesidad de anticipar a otros'] },
      { id: 'E', nombre: 'Mecanismo efector', verbo: 'Ejecuta', d: 'Organiza y realiza la respuesta motriz elegida.',
        factores: ['Movimiento que realizar', 'Coordinación necesaria', 'Segmentos corporales implicados', 'Exigencia física y motriz'] },
      { id: 'F', nombre: 'Feedback', verbo: 'Se corrige', d: 'Información sobre el resultado que permite ajustar la siguiente acción.',
        factores: ['Interno: sensaciones del propio cuerpo (propiocepción)', 'Externo: el resultado visible, el docente, los compañeros, el marcador'] }
    ],
    progresion: 'De la primera a la sexta actividad pasamos de **pocos estímulos estáticos y una respuesta casi fijada** a **muchos estímulos imprevisibles, varias respuestas posibles y poco tiempo para elegir**.',
    noConfundir: 'Los cuatro mecanismos actúan en **cada acción**, en cualquier momento de la sesión. Las fases de Santos Berrocal ordenan **el tiempo de la sesión**. Son cosas distintas.'
  },

  /* ---------- MODELO DE SESIÓN DE SANTOS BERROCAL ---------- */
  santos: {
    intro: 'Las cinco fases del modelo de sesión de Santos Berrocal, con los tiempos que nos indica la asignatura:',
    fases: [
      { nombre: 'Información', min: 3, max: 5, d: 'Explicar objetivos y normas, formar grupos y preparar el material. Según los apuntes, pensar qué se quiere explicar en 15-30 segundos y tener a todo el grupo junto y a la vista.' },
      { nombre: 'Animación', min: 8, max: 10, d: 'Activar y motivar con juegos sencillos que preparen la parte principal.' },
      { nombre: 'Parte principal', min: 30, max: 30, d: 'Juegos que trabajan los objetivos de la sesión, ordenados en progresión.' },
      { nombre: 'Vuelta a la calma', min: 5, max: 5, d: 'Bajar la intensidad: juegos tranquilos, respiración o estiramientos.' },
      { nombre: 'Análisis de resultados', min: 3, max: 5, d: 'Reflexionar con el alumnado sobre lo aprendido y cómo se ha sentido.' }
    ],
    relacion: 'En el Excel, la columna «Clasificación» usa estas fases. La fase de información no aparece como fila en ninguna práctica, aunque siempre se hace.',
    seis: 'La progresión no reparte un juego por fase: es una secuencia de aprendizaje que ocupa más de una sesión, y cada sesión conserva sus cinco fases. Por su clasificación original, «Pasa y cambia» y «Balón salvador» son juegos de animación y «Minibalonmano» de parte principal; los otros tres no tienen fase en el Excel.'
  },

  /* ---------- LÓGICA INTERNA Y CLASIFICACIÓN CAI ---------- */
  logica: {
    intro: 'La lógica interna son los rasgos pertinentes de una situación motriz (Parlebas, 2001): espacio, participantes, material, tiempo, normas y comunicación. Al modificar cualquiera de ellos, cambia el juego y cambia lo que se aprende.',
    cai: 'Parlebas clasifica las situaciones según haya **C**ompañeros, **A**dversarios e **I**ncertidumbre del medio. Todos nuestros juegos se hacen en una pista conocida, sin incertidumbre del medio; lo que cambia es la presencia de compañeros y adversarios.',
    estrategias: ['Más móviles', 'Grupos más pequeños', 'Compensar dificultades', 'Delimitar zonas', 'Regla: todos tocan', 'Modular el sistema de puntuación', 'Cambio de equipo', 'Evitar la victoria', 'Marcador al azar', 'Más equipos', 'Objetivo de empate', 'Favorecer al perdedor']
  },

  /* ---------- LOS SEIS JUEGOS ---------- */
  seis: [
    {
      id: 'J003', corto: { P: 'Quién dice el número y si alguien más habla a la vez.', D: '¿Digo yo el siguiente número o espero?', E: 'Pase corto y recepción del disco en estático.', F: 'El disco llega o cae; si dos coinciden, se empieza de cero.' }, puenteCorto: 'Del círculo al movimiento: pasar en carrera y traducir códigos.', rol: 'Atender antes de lanzar',
      objetivo: 'Pasar y recibir el disco con precisión mientras se atiende a una señal auditiva y se anticipa lo que va a hacer el grupo.',
      f: 1, c: 2,
      rf: 'En círculo y casi sin desplazarse: el esfuerzo está en el pase corto y la recepción.',
      rc: 'Pocos estímulos y estáticos, pero hay que escuchar, recordar la cuenta y decidir cuándo hablar sin coincidir con otro.',
      factoresF: ['Coordinación óculo-manual para lanzar y atrapar un disco', 'Sin desplazamiento', 'Intensidad muy baja'],
      factoresC: ['Atención auditiva selectiva', 'Memoria de la cuenta y de quién ya ha pasado', 'Anticipar al grupo para no decir el número a la vez'],
      cai: { c: true, a: false, i: false, tipo: 'Cooperación sin adversarios' },
      pi: {
        estimulo: 'Un compañero dice en voz alta el número siguiente.',
        P: 'Localizar quién ha hablado (por la voz y su sitio en el círculo), comprobar si alguien más ha dicho el mismo número y seguir el disco en el aire. Los estímulos son pocos, cercanos y estáticos.',
        D: 'Quien tiene el disco no elige receptor: se lo da a quien ha dicho el número. La decisión de verdad es del resto: ¿digo yo el siguiente número ahora o espero? Hay que anticipar a los compañeros para no coincidir.',
        E: 'Pase corto de disco y recepción a una o dos manos, en estático. Trabajan sobre todo brazo, muñeca y mano.',
        F: 'Externo e inmediato: el disco llega o cae, y si dos hablan a la vez todo el grupo vuelve a cero. Interno: la sensación del lanzamiento (fuerza y giro de muñeca).',
        niveles: { P: 1, D: 2, E: 1 }
      },
      modelo: {
        etiqueta: 'Recurso transversal', variante: 'De origen vertical (iniciación al ultimate)',
        porque: 'Procede de la práctica de iniciación al ultimate, que es un enfoque vertical, pero en nuestra secuencia no lo usamos para enseñar ultimate sino como recurso de atención y pase. No lo clasificamos como comprensivo porque no plantea un problema táctico.',
        aprendizaje: 'Pase y recepción con un móvil poco habitual, atención a una señal y coordinación con el grupo.',
        transferencia: 'La precisión del pase corto y la atención a una señal sirven para cualquier juego de pase. El lanzamiento de disco reaparece en el juego 5.'
      },
      adaptaciones: [
        { tipo: 'facilitar', elemento: 'Participantes', texto: 'Contar hasta 4 con grupos de 4: menos voces que vigilar.' },
        { tipo: 'facilitar', elemento: 'Material', texto: 'Usar un balón blando en lugar del disco hasta dominar la recepción.' },
        { tipo: 'dificultar', elemento: 'Espacio', texto: 'Abrir el círculo para alargar el pase.' },
        { tipo: 'dificultar', elemento: 'Normas', texto: 'Prohibir pasar al compañero de al lado.' }
      ],
      posicion: 'Es el juego con menos carga física de los seis y el único estático. Lo elegimos para abrir porque ya obliga a pensar: así, desde el primer minuto, el mensaje es que la mente trabaja aunque el cuerpo apenas se mueva.',
      puente: {
        porque: 'El pase deja de ser estático: hay que pasar y recibir en desplazamiento, con un compañero que también se mueve y entre otras parejas.',
        motriz: 'Coordinar distintos desplazamientos (lateral, skipping, talones al glúteo) con tres tipos de pase y la regla de 3 pasos.',
        cognitiva: 'Traducir códigos numéricos («1», «2», «3») a un tipo de pase y buscar pareja nueva al oír «¡cambio!». La carga cognitiva cambia de naturaleza (de anticipar al grupo a descifrar en movimiento) más que de nivel.',
        aprovecha: 'La atención a una señal auditiva y la precisión del pase corto.',
        prepara: 'Pasar en movimiento y localizar rápido a un compañero libre es justo lo que pide el juego 3 para salvar a quien está en peligro.'
      },
      guion: 'Empezamos por lo más sencillo para el cuerpo: seis alumnos en círculo, casi sin moverse. Pero fijaos en que la cabeza ya trabaja: hay que escuchar quién dice el número, recordar la cuenta y no hablar a la vez que otro. Es nuestro punto de partida: atender antes de lanzar. En la escala física le damos un 1 y en la cognitiva un 2.'
    },
    {
      id: 'J100', corto: { P: 'El código del docente y hacia dónde va el compañero.', D: 'Qué pase toca y con quién me emparejo.', E: 'Tres tipos de pase en carrera, sin botar.', F: 'El pase llega o no; el docente corrige el tipo.' }, puenteCorto: 'Aparecen adversarios: el pase sirve para salvar a un compañero.', rol: 'Pasar en movimiento',
      objetivo: 'Pasar y recibir en desplazamiento eligiendo el pase que indica el código y respetando la regla de 3 pasos.',
      f: 2, c: 2,
      rf: 'Pase y recepción mientras cambia la forma de desplazarse; intensidad baja-moderada y solo 3 minutos.',
      rc: 'No hay adversarios, pero hay que traducir códigos a pases, recordar las normas y localizar una pareja nueva.',
      factoresF: ['Coordinar desplazamiento y pase', 'Tres técnicas: pecho a dos manos, por encima del hombro y picado', 'Controlar los pasos sin botar'],
      factoresC: ['Descifrar un código auditivo con tres respuestas', 'Ajustar el pase a un receptor que se mueve', 'Elegir pareja nueva entre todo el grupo'],
      cai: { c: true, a: false, i: false, tipo: 'Cooperación sin adversarios' },
      pi: {
        estimulo: 'El docente grita un número o «¡cambio!».',
        P: 'Oír el código entre el ruido de la pista, ver dónde está y hacia dónde va el compañero y esquivar a las demás parejas. Los estímulos ya son dinámicos.',
        D: 'Elegir el pase que corresponde al código (tres opciones), calcular fuerza y dirección para un receptor en movimiento y decidir con quién emparejarse al oír «¡cambio!». Además hay que administrar los pasos sin botar.',
        E: 'Tres tipos de pase y recepción en carrera suave, lateral, skipping o talones al glúteo. Se coordinan el tren inferior (desplazamiento) y el superior (pase).',
        F: 'Externo: el pase llega o no, y el docente corrige si el tipo de pase no era el pedido. Interno: el ritmo de los pasos y la diferencia entre el pase picado y el de pecho.',
        niveles: { P: 2, D: 2, E: 2 }
      },
      modelo: {
        etiqueta: 'Vertical centrado en el juego', variante: 'Juego simplificado de balonmano',
        porque: 'Es el calentamiento de una sesión de balonmano y ya usa normas reales del deporte (sin bote, máximo 3 pasos): un juego simplificado dentro de una progresión vertical hacia el balonmano. En nuestra secuencia aporta la base técnica del pase en movimiento.',
        aprendizaje: 'Repertorio de pases y recepción en carrera.',
        transferencia: 'Los tres pases son comunes a balonmano y baloncesto; la regla de los pasos vuelve en los juegos 3 y 6.'
      },
      adaptaciones: [
        { tipo: 'facilitar', elemento: 'Normas', texto: 'Empezar con un solo tipo de pase hasta que salga fluido.' },
        { tipo: 'facilitar', elemento: 'Participantes', texto: 'Parejas fijas, sin «¡cambio!».' },
        { tipo: 'dificultar', elemento: 'Normas', texto: 'Añadir un cuarto código, por ejemplo pase de béisbol.' },
        { tipo: 'dificultar', elemento: 'Normas', texto: 'El pase solo vale si el receptor está en movimiento.' }
      ],
      posicion: 'Mantiene el pase del juego 1 pero lo pone en movimiento: sube la exigencia física mientras la cognitiva se queda en un nivel parecido, así el alumnado puede centrarse en coordinar carrera y pase.',
      puente: {
        porque: 'Aparecen adversarios. El pase deja de ser un ejercicio y se convierte en la forma de ayudar a un compañero en peligro.',
        motriz: 'Correr, esquivar y cambiar de dirección; pases rápidos con presión de tiempo. La intensidad sube.',
        cognitiva: 'Vigilar a tres pillos a la vez, detectar quién está amenazado y decidir a quién pasar antes de que lo toquen.',
        aprovecha: 'El pase en movimiento y la búsqueda rápida de un compañero (el «¡cambio!»).',
        prepara: 'Leer a compañeros y adversarios al mismo tiempo, que es la base de los juegos de equipo del 4 al 6.'
      },
      guion: 'Segundo paso: el mismo pase, pero en movimiento. El docente cambia la forma de correr y, con un número, el tipo de pase: uno, de pecho; dos, por encima del hombro; tres, picado. Sube lo físico porque hay que coordinar desplazamiento y pase. Lo cognitivo se queda en 2: no hay adversarios, aunque sí un código que traducir. Este juego nos da el repertorio de pases para todo lo que viene.'
    },
    {
      id: 'J101', corto: { P: 'Dónde están los tres pillos y quién no tiene balón.', D: '¿A quién paso antes de que lo toquen?', E: 'Correr, esquivar y pasar rápido.', F: 'Me salvan o me tocan, y cambio el peto.' }, puenteCorto: 'Dos equipos y campo rival: atacar, defender y rescatar.', rol: 'Pasar para ayudar',
      objetivo: 'Usar el pase para proteger a un compañero amenazado: detectar el peligro y pasar a tiempo.',
      f: 3, c: 3,
      rf: 'Carrera, esquivas y cambios de dirección con pases rápidos; intermitente y de intensidad moderada-alta.',
      rc: 'Tres adversarios en movimiento y varios compañeros: hay que elegir a quién pasar con prisa.',
      factoresF: ['Velocidad de reacción y de desplazamiento', 'Esquivas y cambios de dirección', 'Pase y recepción bajo presión (3 pasos, 3 segundos)'],
      factoresC: ['Atención repartida entre pillos, compañeros y balones', 'Anticipar la trayectoria del pillo', 'Decidir el receptor en muy poco tiempo'],
      cai: { c: true, a: true, i: false, tipo: 'Cooperación-oposición (asimétrica: los pillos no tienen balón)' },
      pi: {
        estimulo: 'Un pillo se acerca a un compañero sin balón, o a mí.',
        P: 'Posición y dirección de los tres pillos, qué compañeros tienen balón y cuáles no, y los espacios libres. Estímulos dinámicos, imprevisibles y a distancia media.',
        D: '¿Quién está en peligro? ¿Llego a pasarle antes que el pillo? Si el amenazado soy yo: ¿pido el balón o huyo? Y siempre con el límite de 3 segundos y 3 pasos con el balón.',
        E: 'Carrera con cambios de dirección, esquivas, pases rápidos a media distancia y recepción con un rival cerca.',
        F: 'Externo: me salvan o me tocan (y cambio el peto), y lo ve todo el grupo. Interno: la sensación de llegar o no a tiempo. Además está el refuerzo social del compañero salvado.',
        niveles: { P: 3, D: 3, E: 3 }
      },
      modelo: {
        etiqueta: 'Horizontal comprensivo', variante: 'Fase de iniciación con juego modificado',
        porque: 'Es un juego modificado que exagera un problema táctico común a los deportes de invasión: mantener la posesión ayudando al compañero en apuros. El alumnado entiende para qué sirve el pase antes de perfeccionarlo. Corresponde a la primera fase del modelo comprensivo.',
        aprendizaje: 'Pase de apoyo y lectura del peligro.',
        transferencia: 'Ayudar al compañero amenazado vale en balonmano, baloncesto, fútbol, ultimate o rugby.'
      },
      adaptaciones: [
        { tipo: 'facilitar', elemento: 'Material', texto: 'Más balones que pillos, por ejemplo 8 balones.' },
        { tipo: 'facilitar', elemento: 'Espacio', texto: 'Reducir el campo para que los pases sean más cortos.' },
        { tipo: 'dificultar', elemento: 'Material', texto: 'Menos balones o un pillo más.' },
        { tipo: 'dificultar', elemento: 'Normas', texto: 'No se puede devolver el balón a quien te lo acaba de pasar.' }
      ],
      posicion: 'Es el primer juego con adversarios. Sube las dos dimensiones a la vez porque aparece algo nuevo para el cuerpo (huir y esquivar) y para la mente (vigilar a otros), y ya tenemos el pase del juego 2 como herramienta.',
      puente: {
        porque: 'Pasamos de todos contra unos pocos pillos a dos equipos enfrentados con campo propio y campo rival: la estructura de un deporte de invasión.',
        motriz: 'Sprints de ida y vuelta, fintas en espacio reducido y transporte de un objeto sin ser tocado. La intensidad es parecida; cambia el tipo de esfuerzo, más de agilidad.',
        cognitiva: 'Cada jugador ataca y defiende a la vez; hay que decidir cuándo invadir, a quién rescatar y cómo se reparte el equipo. Aparece la estrategia.',
        aprovecha: 'Leer a los adversarios y ayudar al compañero: rescatar al congelado es la misma idea que salvar con el balón.',
        prepara: 'Entrar en el campo rival y volver con el «tesoro» es la lógica de anotar en una zona, que llega en el juego 5.'
      },
      guion: 'Tercer paso, y aquí aparece el adversario. Tres pillos persiguen a todos y solo está a salvo quien tiene un balón. El pase ya no es un ejercicio: es la forma de salvar a un compañero. Por eso suben a la vez lo físico, porque hay que correr y esquivar, y lo cognitivo, porque hay que vigilar a tres pillos y decidir a quién pasar. Es nuestro primer juego del modelo horizontal comprensivo.'
    },
    {
      id: 'J034', corto: { P: 'Huecos en la defensa rival y compañeros congelados.', D: '¿Ataco, defiendo o rescato?', E: 'Sprints, fintas y transporte del tesoro.', F: 'Tesoro conseguido o congelado; recuento por ronda.' }, puenteCorto: 'Vuelve el móvil: conservar, progresar y anotar con oposición.', rol: 'Invadir y defender',
      objetivo: 'Comprender la estructura de un juego de invasión (atacar el campo rival, defender el propio y cooperar para rescatar) sin la dificultad añadida del móvil.',
      f: 3, c: 4,
      rf: 'Sprints cortos, fintas y cambios de dirección en espacio reducido: una exigencia parecida a la del juego 3, más centrada en la agilidad.',
      rc: 'Roles dobles (atacar y defender), rescates y estrategia de equipo con un marcador por rondas.',
      factoresF: ['Aceleraciones y frenadas', 'Fintas y agilidad en espacio reducido', 'Coger y transportar un objeto'],
      factoresC: ['Decidir cuándo y por dónde entrar', 'Repartir el equipo entre ataque y defensa', 'Rescatar a congelados y ajustar la estrategia entre rondas'],
      cai: { c: true, a: true, i: false, tipo: 'Cooperación-oposición por equipos' },
      pi: {
        estimulo: 'Un hueco en la defensa rival, un compañero congelado o un rival que entra en mi campo.',
        P: 'Posición de los defensores rivales, compañeros congelados, tesoros que quedan y límites del cuadrante. Muchos estímulos dinámicos a la vez.',
        D: '¿Ataco, defiendo o rescato? ¿Por dónde entro y cuándo? Hay que valorar el riesgo de que te toquen y coordinarse para no dejar el castillo sin defensa.',
        E: 'Sprints cortos, fintas, frenadas, coger y llevar un objeto, y chocar la mano para rescatar.',
        F: 'Externo: consigo el tesoro o me congelan, y al final de cada ronda de 3 minutos hay un recuento que permite cambiar la estrategia. Interno: la sensación de velocidad y de engaño en la finta.',
        niveles: { P: 4, D: 4, E: 3 }
      },
      modelo: {
        etiqueta: 'Horizontal estructural', variante: 'Estructura de invasión sin móvil',
        porque: 'Trabaja los elementos de la estructura común de los juegos de invasión (espacio propio y rival, compañeros, adversarios, meta y reglamento) y las relaciones entre ellos, sin un deporte concreto. El jugador aprende a reconocer esa estructura, que luego encontrará en otros deportes.',
        aprendizaje: 'Atacar y defender, ocupar el espacio y cooperar ante la oposición.',
        transferencia: 'La lógica «entrar, conseguir y volver» se reconoce en los deportes de invasión; el rescate prepara la ayuda defensiva.'
      },
      adaptaciones: [
        { tipo: 'facilitar', elemento: 'Espacio', texto: 'Marcar una zona segura dentro del campo rival.' },
        { tipo: 'facilitar', elemento: 'Tiempo', texto: 'Rondas de 2 minutos con una pausa para hablar la estrategia.' },
        { tipo: 'dificultar', elemento: 'Normas', texto: 'El tesoro solo puede llegar al castillo pasándoselo a un compañero.' },
        { tipo: 'dificultar', elemento: 'Normas', texto: 'Como máximo dos defensores cerca del castillo propio.' }
      ],
      posicion: 'Aquí retiramos el balón a propósito. La exigencia física se queda como en el juego 3 y toda la subida es cognitiva: es el paso que mejor muestra nuestro lema.',
      puente: {
        porque: 'Recuperamos el móvil y lo unimos a la estructura de invasión: ahora hay que conservarlo, hacerlo avanzar y anotar en una zona, con oposición directa por el disco.',
        motriz: 'Desmarques continuos en 40x20, lanzamientos de disco a distintas distancias y recepciones en carrera. La intensidad sube y se mantiene.',
        cognitiva: 'Contar diez pases, elegir receptor entre varios, desmarcarse a un espacio libre, defender líneas de pase y cambiar de rol al perder el disco.',
        aprovecha: 'La estructura de invasión de este juego, el pase de apoyo del juego 3 y el pase de disco del juego 1.',
        prepara: 'El minideporte final solo añade lo propio del balonmano: portero, área y lanzamiento.'
      },
      guion: 'Cuarto paso: quitamos el balón a propósito. Dos equipos, cada uno con su castillo de tesoros: hay que entrar en el campo rival, robar un objeto y volver sin que te toquen. Lo físico se queda en 3, pero lo cognitivo sube a 4: atacas y defiendes a la vez, rescatas a compañeros congelados y el equipo necesita una estrategia. Aquí se ve nuestro lema: el cuerpo hace lo mismo y la mente hace mucho más.'
    },
    {
      id: 'J004', corto: { P: 'Desmarques, defensores, vuelo del disco y la cuenta.', D: '¿A quién paso? ¿Llevamos ya diez pases?', E: 'Lanzar y recibir el disco en carrera; defender.', F: 'Pase completado o interceptado; el punto.' }, puenteCorto: 'Minideporte: portero, área, lanzamiento y normas del balonmano.', rol: 'Conservar, progresar y anotar',
      objetivo: 'Conservar el disco con oposición durante al menos diez pases y después progresar hasta anotar en la zona.',
      f: 4, c: 4,
      rf: 'Desmarques continuos y lanzamientos de disco de distinta distancia; intensidad alta y sostenida durante 10 minutos.',
      rc: 'Oposición directa por el móvil, cuenta de pases, elección de receptor y cambio de rol al perder la posesión.',
      factoresF: ['Carrera con cambios de ritmo y dirección para desmarcarse', 'Lanzamientos y recepciones de disco en carrera', 'Acciones defensivas'],
      factoresC: ['Leer líneas de pase y anticipar intercepciones', 'Contar pases y decidir cuándo atacar la zona', 'Transición ataque-defensa al perder el disco'],
      cai: { c: true, a: true, i: false, tipo: 'Cooperación-oposición en espacio común' },
      pi: {
        estimulo: 'Mi equipo recupera el disco, un compañero se desmarca o un defensor cierra la línea de pase.',
        P: 'Compañeros que se desmarcan, defensores, trayectoria del disco (que planea y puede desviarse), cuenta de pases y situación de la zona de anotación. Estímulos numerosos, rápidos e imprevisibles.',
        D: '¿A quién paso y cuándo? ¿Hacia dónde me desmarco? ¿Llevamos ya diez pases para poder atacar la zona? En defensa: ¿marco al jugador o la línea de pase? El tiempo para decidir es corto. Si se aplica la norma básica del ultimate (quien tiene el disco no corre con él), los desmarques se vuelven imprescindibles.',
        E: 'Lanzamientos de disco a distancias variables, recepciones en carrera, desmarques con cambios de ritmo y acciones defensivas.',
        F: 'Externo: pase completado o interceptado, la cuenta en voz alta y el punto. Interno: el control del vuelo del disco. Los compañeros informan todo el rato: piden el disco y cuentan.',
        niveles: { P: 4, D: 4, E: 4 }
      },
      modelo: {
        etiqueta: 'Horizontal comprensivo', variante: 'Fase de transición',
        porque: 'Es un juego modificado de invasión que plantea los problemas tácticos comunes de la familia (conservar, progresar, anotar) con un móvil distinto. La norma de los diez pases exagera la conservación antes de permitir el ataque. Encaja en la fase de transición del modelo comprensivo.',
        aprendizaje: 'Desmarque, pase de apoyo y progresión hacia una meta con oposición.',
        transferencia: 'Los mismos principios valen para el balonmano del juego 6: cambian el móvil y la meta, no la lógica. Es transferencia lateral entre deportes de invasión.'
      },
      adaptaciones: [
        { tipo: 'facilitar', elemento: 'Normas', texto: 'Bajar a 6 pases antes de poder anotar.' },
        { tipo: 'facilitar', elemento: 'Participantes', texto: 'Añadir un comodín que siempre ataca (superioridad numérica).' },
        { tipo: 'dificultar', elemento: 'Normas', texto: 'El pase no cuenta si se devuelve a quien te lo dio.' },
        { tipo: 'dificultar', elemento: 'Espacio', texto: 'Hacer más pequeña la zona de anotación.' }
      ],
      posicion: 'Reúne por primera vez los tres principios de ataque de la invasión (conservar, progresar y anotar) con oposición directa por el móvil. Sube lo físico respecto al juego 4 y mantiene una carga cognitiva alta.',
      puente: {
        porque: 'Llegamos al minideporte: normas de balonmano adaptadas, portero, área y finalización a portería.',
        motriz: 'Lanzamiento a portería, bote, fintas y paradas del portero, a ritmo de partido durante 14 minutos.',
        cognitiva: 'Más opciones en cada posesión (pasar, botar, lanzar), un rol nuevo (portero), la regla del área y la decisión de buscar el gol rápido (1 punto) o que toquen todos (2 puntos).',
        aprovecha: 'Todo lo anterior: pase en movimiento, apoyo, estructura de invasión y progresión hacia la meta.',
        prepara: 'Deja al grupo delante de la forma adaptada del deporte, que es el siguiente paso del modelo vertical.'
      },
      guion: 'Quinto paso: volvemos al disco, ahora con dos equipos enfrentados. Hay que dar diez pases sin perderlo y luego anotar en la zona. Es la primera vez que se juntan las tres cosas de los deportes de invasión: conservar, avanzar y anotar. Sube lo físico por los desmarques continuos, y lo cognitivo sigue alto porque hay que leer a todos. La lógica es la misma que en balonmano, solo cambia el móvil.'
    },
    {
      id: 'J105', corto: { P: 'Portero, defensa, área y quién ha tocado el balón.', D: '¿Paso, boto o lanzo? ¿Gol rápido o que toquen todos?', E: 'Pase, bote, lanzamiento y acciones de portero.', F: 'Gol, parada o pérdida; el marcador.' }, puenteCorto: 'Formas más cercanas al reglamento, o el mismo principio en otro deporte de invasión.', rol: 'Jugar el deporte',
      objetivo: 'Aplicar en una forma adaptada de balonmano lo aprendido: conservar, progresar y finalizar con portero y normas reales simplificadas, haciendo participar a todo el equipo.',
      f: 5, c: 5,
      rf: 'Partido con lanzamiento, bote, fintas y portero, a ritmo de juego durante 14 minutos.',
      rc: 'Situación global: muchos estímulos, varias opciones en cada posesión, roles diferenciados y una puntuación que obliga a decidir en equipo.',
      factoresF: ['Lanzamiento a portería', 'Bote, pase y cambios de ritmo', 'Desplazamientos defensivos y acciones de portero'],
      factoresC: ['Leer al portero y a la defensa', 'Elegir entre pasar, botar o lanzar', 'Recordar área de 5 m, 3 pasos y 3 segundos', 'Buscar que todos toquen para el punto doble'],
      cai: { c: true, a: true, i: false, tipo: 'Cooperación-oposición (minideporte)' },
      pi: {
        estimulo: 'La situación de juego en cada posesión: dónde están el portero, la defensa y mis compañeros.',
        P: 'Compañeros, defensores, portero, área de 5 m, portería y quién ha tocado ya el balón en la jugada. Es la situación con más estímulos de la secuencia.',
        D: '¿Paso, boto o lanzo? ¿Lanzo ya (1 punto) o hago circular el balón para que toquen todos (2 puntos)? En defensa, a quién marco; como portero, anticipar el lanzamiento. Todo con un límite de 3 segundos con el balón.',
        E: 'Pase, bote, lanzamiento en apoyo o en carrera, desplazamientos defensivos y paradas.',
        F: 'Externo: gol, parada, pérdida y marcador; el puesto de portero, que rota cada 2 minutos, da otra perspectiva del juego. Interno: la sensación del lanzamiento y del bote.',
        niveles: { P: 5, D: 5, E: 5 }
      },
      modelo: {
        etiqueta: 'Vertical centrado en el juego', variante: 'Minideporte',
        porque: 'Es el minideporte de la progresión vertical (juegos simplificados → minideporte → forma adulta): balonmano con normas reales adaptadas. Desde el modelo comprensivo sería la puerta de la tercera fase, la introducción al deporte estándar.',
        aprendizaje: 'Integrar técnica y táctica en una forma reducida del deporte.',
        transferencia: 'Vertical dentro del balonmano: de aquí se pasaría a formas cada vez más cercanas al reglamento.'
      },
      adaptaciones: [
        { tipo: 'facilitar', elemento: 'Normas', texto: 'Quitar al principio el límite de 3 segundos.' },
        { tipo: 'facilitar', elemento: 'Participantes', texto: 'Jugar 5 contra 5 para que cada uno toque más el balón.' },
        { tipo: 'dificultar', elemento: 'Espacio', texto: 'Reducir el campo: menos espacio y más presión.' },
        { tipo: 'dificultar', elemento: 'Puntuación', texto: 'El gol vale doble si llega tras un pase desde el lado contrario.' }
      ],
      posicion: 'Cierra la secuencia porque es la única actividad que exige todo a la vez: las habilidades específicas del deporte, todas las normas y decisiones de equipo. Es el 5 en las dos escalas.',
      siguiente: 'Formas más cercanas al reglamento del balonmano, o aplicar los mismos principios en otro deporte de invasión.',
      guion: 'Último paso: minibalonmano. Es el deporte adaptado: portero, área de cinco metros, tres pasos, tres segundos y bote permitido. Por eso es un 5 en las dos escalas. Y tiene un detalle que nos parece clave: el gol vale doble si han tocado el balón todos los jugadores de campo, así que el equipo tiene que decidir si lanza rápido o hace participar a todos. Es el minideporte al que llevaba todo el recorrido.'
    }
  ],

  /* ---------- ANÁLISIS COMPARATIVO ---------- */
  comparativa: {
    lectura: 'El orden no sale de la intensidad física. Si ordenáramos solo por lo físico, los juegos 3 y 4 empatarían; el 4 va antes que el 5 por lo que pide a la cabeza. Si ordenáramos solo por lo cognitivo, empatarían el 1 y el 2, y lo que los separa es lo físico.',
    regla: 'Regla de la secuencia: en cada paso sube al menos una dimensión y ninguna baja. La suma de las dos escalas lo resume: 3, 4, 6, 7, 8 y 10.',
    escalera: 'Los dos pasos en los que solo sube una dimensión son intencionados: cuando el cuerpo tiene una tarea nueva, la mente mantiene su carga (juegos 1 → 2 y 4 → 5), y cuando la mente da un salto, el cuerpo se queda donde estaba (juego 3 → 4).',
    nuevo: ['Disco y señal auditiva', 'Desplazamiento y códigos', 'Adversarios', 'Equipos y campo rival', 'Zona de anotación con móvil', 'Portero y normas del deporte']
  },

  /* ---------- CONCLUSIÓN ---------- */
  conclusion: {
    puntos: [
      { t: 'Qué se consigue', d: 'El alumnado pasa de reaccionar a una señal (juego 1) a resolver un partido (juego 6). Cada juego deja algo que el siguiente necesita y los principios de invasión pasan del ultimate al balonmano.' },
      { t: 'Por qué respetar la progresión', d: 'Si una tarea pide más de lo que el alumno puede percibir, decidir o ejecutar, el error se repite y se pierde la motivación; si pide poco, no hay aprendizaje. Subir una dimensión cada vez permite saber de dónde viene la dificultad y ajustar la lógica interna del juego.' },
      { t: 'El cuerpo dispone, la mente predispone', d: 'La preparación física pone al cuerpo en condiciones de actuar; la cognitiva decide qué acción tiene sentido. En la iniciación deportiva hay que entrenar las dos, y por eso las valoramos por separado.' }
    ],
    cierre: 'No hemos elegido seis juegos que nos gustaran: hemos buscado en toda la base de datos los que permitían una escalera en la que cada peldaño tiene un motivo para estar donde está.'
  },

  /* ---------- INFORME: SELECCIÓN ---------- */
  seleccion: {
    embudo: [
      { n: 114, t: 'registros en el Excel', d: '31 prácticas de cinco grupos y una práctica de ultimate sin grupo' },
      { n: 78, t: 'son juegos', d: 'quitamos 29 dinámicas de feedback, 5 de vuelta a la calma y 2 de movilidad articular' },
      { n: 77, t: 'se pueden valorar', d: '«Mato» no tiene descripción ni normas' },
      { n: 19, t: 'encajan en 10-12 años', d: 'edad 10-12, 11-12 u 8-12, o sin edad indicada' },
      { n: 6, t: 'forman la progresión', d: 'una escalera sin bajadas en ninguna dimensión' }
    ],
    criterios: [
      { t: 'Una misma edad', d: 'Todos son de 10-12 años o compatibles (8-12, sin edad indicada), la etapa de formación multilateral.' },
      { t: 'Un mismo hilo', d: 'Juegos de cooperación-oposición que llevan a los deportes de invasión, la familia más presente en la base de datos.' },
      { t: 'Dos dimensiones', d: 'En cada paso sube al menos la complejidad física o la cognitiva y ninguna baja.' },
      { t: 'Continuidad', d: 'Cada juego aporta algo que el siguiente necesita.' },
      { t: 'Modelos', d: 'Que aparezcan el enfoque vertical y las dos aproximaciones horizontales.' },
      { t: 'Datos suficientes', d: 'Descripción y normas completas en el Excel e imagen propia.' }
    ],
    alternativas: [
      { j: 'J001', en: 'J003', t: '«Pases por parejas» (1 y 1) era más sencillo que «Pases en orden», pero es una tarea técnica cerrada. Preferimos abrir con un juego que ya hace pensar.' },
      { j: 'J102', en: 'J034', t: '«Los cazadores» tiene la misma valoración (3 y 4) que «Los cuatro castillos», pero es de la misma sesión de balonmano y no muestra el enfoque estructural.' },
      { j: 'J103', en: 'J004', t: '«Los 10 pases» de balonmano es muy parecido al de ultimate, pero el de ultimate incluye anotar en zona y nos permite enseñar la transferencia entre deportes.' },
      { j: 'J104', en: null, t: '«La zona de gol» (4 y 4) podría entrar entre el 5 y el 6 si la secuencia tuviera siete juegos.' },
      { j: 'J030', en: 'J100', t: '«Pasa y escapa» (2 y 2) podía ser el juego 2, pero su cambio brusco de rol encaja mejor cuando ya hay adversarios.' }
    ],
    otraProgresion: {
      t: 'Otra progresión posible, para 12-14 años',
      d: 'Con juegos del Grupo 1 y del Grupo 3 se puede construir una escalera hacia el rugby: «A por la seta» (2 y 1) → «El duelo» (3 y 2) → «Corta hilos» (4 y 3) → «Rompe defensas» (4 y 4) → «Rugby sin contacto» (5 y 5). No la elegimos porque es de otra franja de edad y solo llega a cinco juegos sin repetir valores.',
      ids: ['J006', 'J028', 'J012', 'J051', 'J052']
    }
  },

  /* ---------- INFORME: RÚBRICA ---------- */
  rubrica: [
    { c: 'Contenido', d: 'Los 114 registros del Excel con todos sus campos; ficha didáctica completa de los seis juegos; marco teórico de modelos, procesamiento, transferencia y sesión.', donde: 'Base de datos · Fichas · Teoría' },
    { c: 'Clasificación', d: 'Tipo de práctica, deporte, grupo, fase de la sesión, edad, participantes y espacio en cada registro; clasificación CAI de Parlebas y modelo de enseñanza en los seis juegos.', donde: 'Base de datos (filtros) · Fichas' },
    { c: 'Descripciones', d: 'Descripción y normas originales de cada juego, con las erratas corregidas sin cambiar el contenido.', donde: 'Base de datos · Fichas' },
    { c: 'Variantes', d: 'Variantes originales en cada ficha (36 juegos tienen variante; 10 indican «Ninguna»). En los seis juegos, propuestas de adaptación separadas y marcadas como nuestras.', donde: 'Fichas · Base de datos' },
    { c: 'Estructura', d: 'Inicio con la progresión, recorrido por secciones y modo exposición con el orden de la presentación: introducción, marco, procesamiento, juegos, comparativa y conclusión.', donde: 'Inicio · Modo exposición' },
    { c: 'Visibilidad', d: 'Tipografía grande y contraste alto para proyector, imágenes del Excel en cada juego, diseño adaptable a móvil.', donde: 'Toda la web' },
    { c: 'Funcionalidad', d: 'Buscador, filtros, vista de tarjetas y de tabla, fichas, navegación con teclado en el modo exposición, gráficos con tabla de datos. Funciona abriendo index.html, sin Internet.', donde: 'Base de datos · Modo exposición · Gráficos' },
    { c: 'Bonus Track', d: 'Constructor de sesiones según Santos Berrocal, laboratorio de lógica interna y test para la clase.', donde: 'Bonus' },
    { c: 'Gráficos', d: 'Mínimo 15: el apartado de gráficos incluye 18 hechos con los datos reales del Excel, más la matriz de valoración de los 77 juegos y el gráfico de la progresión.', donde: 'Gráficos · Inicio' }
  ],

  /* ---------- INFORME: REVISIÓN DE DATOS ---------- */
  revision: [
    'Edades del feedback que no coinciden con las de su práctica: Grupo 3 (finalidad motriz: juegos de 10-12, feedback 8-10), Grupo 2 (datchball: 11-12 y 8-10), Grupo 4 (floorball: 13-15 y 12-14) y Grupo 5 (kin-ball: 8-10 y 12-14).',
    '«Los cuatro castillos» indica un espacio de 5x15 m. La práctica usa una pista de 60x30 dividida en cuatro cuadrantes, así que conviene revisar ese dato.',
    '«Mato» (Grupo 3) no tiene descripción, normas ni variante.',
    '«Béisbol de dos pelotas» aparece dos veces, la segunda con la nota «Continuación del juego». Se ha registrado una sola vez.',
    'En la práctica de pickleball cinco filas tienen el nombre en blanco («-»). Se han nombrado con el título de su imagen o con su fase.',
    'La práctica de ultimate no indica grupo ni edad, y la de baloncesto del Grupo 2 tampoco indica edad.',
    'Una imagen de la página 4 está descolocada, montada sobre las de pickleball. Podría ser la de «Que no caiga» de voleibol (Grupo 4), pero no la hemos asignado para no atribuirla mal. «Que no caiga» de kin-ball (Grupo 3) y «Mato» no tienen imagen.',
    'En la exportación a PDF algunas celdas aparecen cortadas (floorball, pickleball, bádminton). El texto completo se ha recuperado del propio PDF.',
    'Se han corregido erratas evidentes («realiazran», «círuclo», «silvato», «salor»…) sin cambiar el contenido. En «Caza aros», «se cambiará de posición» se ha corregido a «posesión», como en el resto de juegos.',
    'El Grupo 5 aparece en algunas prácticas con cuatro nombres y una «y» final. Se usan los seis nombres que aparecen completos en otras prácticas.',
    'Las imágenes del Excel son esquemas de pizarra táctica, no fotografías.'
  ],

  faltan: [
    'El PDF con las instrucciones y la rúbrica del profesor: la comprobación se ha hecho con los criterios enumerados en el encargo, sin los descriptores de cada nivel.',
    'El Word con el modelo de sesión de Santos Berrocal: se han usado las cinco fases y los tiempos indicados en el encargo.',
    'El Excel original: se ha trabajado con su exportación a PDF.',
    'Las fotografías: se usan los esquemas que contiene el Excel. Si tenéis fotos, basta con sustituir las imágenes de la carpeta img/juegos manteniendo el nombre.'
  ],

  referencias: [
    { r: 'Maniega, F. Tema 2. Teoría y práctica de los juegos y los deportes; La iniciación deportiva [apuntes de clase]. Universidad Europea del Atlántico.', apuntes: true },
    { r: 'Blázquez Sánchez (1995): modelos tradicionales verticales.', apuntes: true },
    { r: 'Bunker y Thorpe: Teaching Games for Understanding (TGfU).', apuntes: true },
    { r: 'Metzler (2005): modelos basados en la práctica.', apuntes: true },
    { r: 'Méndez (2003): clasificación de los juegos deportivos por su complejidad táctica.', apuntes: true },
    { r: 'Parlebas (2001): lógica interna y universales ludomotores.', apuntes: true },
    { r: 'Romero Granados (2021): fases de la iniciación deportiva.', apuntes: true },
    { r: 'Viciana (2002): progresión en dificultad motriz y cognitiva en las sesiones de juegos.', apuntes: true },
    { r: 'Modelo de sesión de Santos Berrocal: documento de la asignatura (no recibido; fases y tiempos tomados del encargo).', apuntes: true },
    { r: 'Marteniuk, R. G. (1976). Information processing in motor skills. Holt, Rinehart and Winston.', apuntes: false },
    { r: 'Sánchez Bañuelos, F. (1986). Bases para una didáctica de la educación física y el deporte. Gymnos.', apuntes: false }
  ],

  /* ---------- BONUS: TEST ---------- */
  quiz: [
    { q: '¿Qué modelo sigue la secuencia «juego simplificado → minideporte → forma adulta» de un solo deporte?', o: ['Vertical centrado en el juego', 'Horizontal comprensivo', 'Horizontal estructural', 'Vertical tradicional'], a: 0, e: 'Es la progresión del modelo vertical centrado en el juego: todo se orienta a un deporte concreto.' },
    { q: '«Los cuatro castillos» trabaja campo propio y rival, compañeros, adversarios y meta sin un deporte concreto. ¿Qué enfoque es?', o: ['Vertical tradicional', 'Horizontal estructural', 'Vertical centrado en el juego', 'Ninguno: es solo un calentamiento'], a: 1, e: 'Desarrolla los elementos de la estructura común de los juegos de invasión: es horizontal estructural.' },
    { q: 'En «Balón salvador», elegir a quién pasar antes de que llegue el pillo corresponde al mecanismo…', o: ['Perceptivo', 'De decisión', 'Efector', 'De feedback'], a: 1, e: 'Detectar al pillo es percepción; elegir el receptor es decisión; pasar es ejecución.' },
    { q: 'Aprender a caer en judo y usarlo luego en voleibol es un ejemplo de…', o: ['Modelo horizontal', 'Modelo vertical', 'Transferencia positiva lateral', 'Feedback externo'], a: 2, e: 'Es transferencia de una habilidad motriz entre deportes; no es un modelo de enseñanza.' },
    { q: '¿Qué juego mantiene la exigencia física del anterior pero sube la cognitiva?', o: ['Pasa y cambia', 'Los cuatro castillos', 'Juego de los 10 pases', 'Minibalonmano'], a: 1, e: 'Pasa de 3 y 3 (Balón salvador) a 3 y 4: el cuerpo hace lo mismo y la mente mucho más.' },
    { q: 'En el modelo de Santos Berrocal, ¿cuánto dura la parte principal?', o: ['8-10 minutos', '15 minutos', '30 minutos', '45 minutos'], a: 2, e: 'Información 3-5, animación 8-10, parte principal 30, vuelta a la calma 5 y análisis de resultados 3-5.' }
  ],

  /* ---------- BONUS: LABORATORIO DE LÓGICA INTERNA ---------- */
  laboratorio: [
    { id: 'esp-', el: 'Espacio', t: 'Reducir el espacio', f: -1, c: 1, e: 'Menos metros que correr, pero menos tiempo para decidir y más presión del rival.' },
    { id: 'esp+', el: 'Espacio', t: 'Ampliar el espacio', f: 1, c: -1, e: 'Más carrera y más tiempo para pensar.' },
    { id: 'part-', el: 'Participantes', t: 'Grupos más pequeños', f: 1, c: -1, e: 'Cada jugador participa más (más esfuerzo) y hay menos estímulos que vigilar.' },
    { id: 'part+', el: 'Participantes', t: 'Más jugadores por equipo', f: -1, c: 1, e: 'Menos participación individual y más estímulos a la vez.' },
    { id: 'mov+', el: 'Material', t: 'Más móviles en juego', f: 1, c: 1, e: 'Más acciones por jugador y más cosas que atender.' },
    { id: 'movblando', el: 'Material', t: 'Móvil más grande o más blando', f: -1, c: 0, e: 'Más fácil de controlar; la decisión no cambia.' },
    { id: 'todos', el: 'Normas', t: 'Regla: todos tocan antes de anotar', f: 0, c: 1, e: 'Obliga a ver a todos los compañeros y a organizar la posesión.' },
    { id: 'limite', el: 'Normas', t: 'Limitar pasos o segundos con el móvil', f: 0, c: 1, e: 'Menos tiempo para decidir.' },
    { id: 'zonas', el: 'Normas', t: 'Delimitar zonas prohibidas o de puntuación', f: 0, c: 1, e: 'Una norma espacial más que recordar.' },
    { id: 'silencio', el: 'Comunicación', t: 'Jugar en silencio', f: 0, c: 1, e: 'Se pierde la información que dan los compañeros al hablar.' },
    { id: 'llamar', el: 'Comunicación', t: 'Obligar a pedir el móvil por el nombre', f: 0, c: -1, e: 'La comunicación verbal reduce la incertidumbre de quién va a recibir.' },
    { id: 'rondas', el: 'Tiempo', t: 'Rondas más cortas con pausa', f: -1, c: 0, e: 'Baja la carga física acumulada; permite hablar la estrategia.' },
    { id: 'puntos', el: 'Puntuación', t: 'Modular la puntuación (punto doble por una acción)', f: 0, c: 1, e: 'Añade una decisión estratégica: buscar el punto fácil o el doble.' }
  ],

  /* ---------- MODO EXPOSICIÓN: guion de las diapositivas no ligadas a un juego ---------- */
  guiones: {
    portada: 'Vamos a presentar una progresión de seis juegos sacados de nuestra base de datos. La frase que la guía es esta: el cuerpo dispone, la mente predispone. No buscamos solo que el alumnado se mueva más, sino que perciba y decida mejor. Por eso los seis juegos están ordenados de menos a más en dos dimensiones: la física y la cognitiva.',
    partida: 'Partimos de un objetivo: que un grupo de 10 a 12 años pase de responder a una señal a resolver un partido de un deporte de invasión. Para ordenar los juegos usamos dos escalas de 1 a 5, una para el cuerpo y otra para la mente. Son valoraciones nuestras y en cada juego explicaremos el porqué. Y seguimos una regla: en cada paso sube al menos una de las dos y ninguna baja.',
    modelos: 'Antes de los juegos, el marco. Los apuntes distinguen modelos verticales, centrados en un deporte, y horizontales, que trabajan lo común a varios. En el vertical hay una versión tradicional, que empieza por la técnica, y otra centrada en el juego. En el horizontal, una estructural, que construye los elementos del juego, y otra comprensiva, que trabaja la táctica con juegos modificados. Nuestra secuencia mezcla los dos: es híbrida.',
    procesamiento: 'Y lo que pasa dentro del jugador: primero percibe, luego decide, después ejecuta y, con el feedback, corrige. En cada juego vamos a señalar qué estímulo dispara la acción y qué tiene que decidir el alumno. De uno a seis pasamos de pocos estímulos y una respuesta casi fija a muchos estímulos y poco tiempo para elegir.',
    comparativa: 'Si juntamos los seis juegos, se ve la escalera. La línea naranja es la complejidad física y la morada la cognitiva. Ninguna baja nunca. Y fijaos en los tramos planos: cuando el cuerpo tiene una tarea nueva, la mente mantiene su carga, y al revés. Por eso el orden no lo decide la intensidad física sola.',
    conclusion: 'Para terminar: con esta secuencia el alumnado pasa de reaccionar a una señal a resolver un partido, y cada juego deja algo que necesita el siguiente. Respetar la progresión importa porque, si la tarea pide más de lo que el alumno puede percibir, decidir o ejecutar, se frustra, y si pide poco, no aprende. El cuerpo dispone, pero es la mente la que predispone.',
    santos: 'Como anexo, el modelo de sesión de Santos Berrocal: información, animación, parte principal, vuelta a la calma y análisis de resultados. Ojo: son fases de la sesión, no mecanismos de procesamiento. Y nuestros seis juegos no se reparten uno por fase: ocupan más de una sesión.',
    transferencia: 'Y una aclaración que nos parecía importante: transferencia vertical o lateral no es lo mismo que modelo vertical u horizontal. El ejemplo de las caídas de judo aplicadas a otros deportes es transferencia de una habilidad, no un modelo de enseñanza.'
  }
};
