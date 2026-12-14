/*
  ============================================
  LISTA DE TAREAS DE IPE 2
  ============================================
  Para añadir una tarea nueva, copia un bloque { ... }, pégalo
  al final de la lista (con una coma entre bloques) y cambia los datos.

  num        número de la tarea
  titulo     título corto
  fecha      fecha de entrega, en formato AAAA-MM-DD
  tema       tema o unidad (sale como filtro arriba)
  estado     "entregada" o "en curso"
  resumen    una o dos frases que salen en la tarjeta
  contenido  el texto completo de la tarea (puede llevar <h3>, <p>, <ul><li>…)
  archivos   lista de archivos para descargar; guárdalos en la carpeta /tareas
             ejemplo: { nombre: "Tarea 1 (PDF)", ruta: "tareas/tarea-01.pdf" }
*/

const TAREAS = [
  {
    num: 1,
    titulo: "Emprendimiento, precios dinámicos y estudios",
    fecha: "2026-12-17",
    tema: "Tema 3",
    estado: "en curso",
    resumen: "Concursos de emprendimiento, precios dinámicos y opciones de ciclos de grado superior.",
    contenido: `
      <h3>Parte 1. Concursos de emprendimiento</h3>
      <p><em>¿Te interesa apuntarte a alguno de los concursos de emprendimiento (martes 22 de diciembre, con la ayuda de un técnico)?</em></p>
      <p>Después de leer la propuesta, me parece una gran idea y una buena oportunidad para desarrollar un proyecto que tengas en mente y presentarlo ante gente relevante. Así puedes ponerlo en práctica y comprobar si de verdad funcionaría en la vida real o no.</p>
      <p>Me llama la atención participar, pero ahora mismo no tengo a nadie con quien formar equipo. Es verdad que hoy en día, con la inteligencia artificial, una sola persona puede sacar adelante muchos proyectos, pero mi problema principal es que todavía no tengo una idea clara. Encontrarla me costaría bastante y ahora mismo no me apetece centrarme en eso.</p>
      <p>Por eso, esta vez he decidido no apuntarme, aunque no descarto participar más adelante si se me ocurre un proyecto que me motive de verdad.</p>

      <h3>Parte 2. Precios dinámicos</h3>
      <p><em>¿En qué situación se encuentra la tecnología que los permite? ¿Es legal? ¿Cómo nos afecta a los consumidores? ¿Pueden personalizar los precios según tus intereses o necesidades?</em></p>
      <p>Creo que los precios dinámicos están entre el negocio y la ética, y que en parte hay un vacío legal. La tecnología que los permite ya está muy extendida: las empresas usan algoritmos que cambian los precios según la demanda, y a la vez diseñan sus webs para que compremos más. Que una empresa haga su página más llamativa me parece lícito, pero que te ponga que quedan pocas plazas cuando es mentira me parece algo sucio. Durante mucho tiempo casi nadie se ha quejado de esto, y creo que es porque muchas empresas hacen publicidad engañosa y ninguna quiere tirar piedras contra su propio tejado.</p>
      <p>En cuanto a si es legal, los precios dinámicos lo son, y entiendo que tenga sentido. Por ejemplo, si una aerolínea tiene 10 aviones y en verano a Londres solo necesita 5, los billetes estarán baratos. Pero si en Navidad todo el mundo quiere viajar y harían falta 12 aviones y solo hay 10, los billetes serán caros. Que un mes esté barato y otro caro es normal. Lo que no me parece bien es que la subida sea exagerada.</p>
      <p>A los consumidores nos afecta bastante. Yo mismo tengo la sensación de que, al buscar varias veces el mismo vuelo, el precio sube, y eso no debería pasar. Aunque los estudios oficiales no lo han demostrado, el simple hecho de que tengamos esa sensación ya hace que desconfiemos de las empresas. Y sobre si pueden personalizar los precios según nuestros intereses o necesidades, creo que sí pueden, porque tienen muchos datos nuestros, y por eso pienso que en sectores como el transporte debería haber más control sobre la publicidad engañosa y sobre cómo se ponen los precios.</p>
      <p>Al final, todo el mundo hace las cosas por dinero y no lo veo mal. Pero creo que el Estado podría ayudar a que hubiera más oferta, por ejemplo dando ayudas a pequeñas aerolíneas que estén empezando. Con más aerolíneas habría más competencia y, tarde o temprano, las grandes marcas tendrían que bajar sus precios.</p>

      <h3>Parte 3. Comparar sin precipitarse</h3>
      <p><em>Investigar sobre 3 ciclos formativos de grado superior o cursos de especialización, y la posibilidad de las enseñanzas artísticas.</em></p>
      <p>Vivo en Málaga y estudio DAM. He elegido tres opciones muy distintas que me llaman la atención: la IA, el marketing y la preparación física. Toda la información la he consultado en TodoFP y en las webs oficiales.</p>
      <div class="opciones"><div class="opcion"><span class="op-k">A</span><h4>Curso de especialización en Inteligencia Artificial y Big Data</h4>
<dl><dt>Familia profesional</dt><dd>Informática y Comunicaciones (curso de especialización, 600 horas, un curso). Se accede con el título de DAM, DAW o ASIR.</dd>
<dt>Módulos que se estudian</dt><dd><ul><li>Modelos de inteligencia artificial</li><li>Sistemas de aprendizaje automático</li><li>Programación de inteligencia artificial</li><li>Sistemas de Big Data</li><li>Big Data aplicado</li></ul></dd>
<dt>Competencias que exige y desarrolla</dt><dd>Exige saber programar (por eso se pide DAM o similar), lógica y algo de matemáticas y estadística. Desarrolla la capacidad de crear y entrenar modelos de IA, analizar grandes cantidades de datos y meter la IA dentro de aplicaciones reales.</dd>
<dt>Salidas profesionales</dt><dd><ul><li>Desarrollador de aplicaciones con IA</li><li>Analista de datos y Big Data</li><li>Técnico en aprendizaje automático</li><li>Consultor de IA para empresas</li></ul></dd>
<dt>Continuar estudiando</dt><dd>Puedo seguir con un grado universitario de Ingeniería Informática, Ciencia de Datos o Inteligencia Artificial (con convalidaciones) o con otros cursos de especialización.</dd>
<dt>Centros que me pueden interesar</dt><dd>IES Portada Alta (Málaga) y CPIFP Nuevo (Campanillas), en la oferta pública. También lo da algún centro privado, como Digitech.</dd>
<dt>Lo que me atrae</dt><dd>Lo que más me atrae de la IA es que cualquier idea que se me ocurra puedo llevarla a cabo con su ayuda, sin depender de nadie. Puedo resolver mis dudas en segundos y desarrollar un proyecto en horas o días sin tener grandes conocimientos del tema. Me veo trabajando en una agencia de marketing digital, usando la IA para crear programas, páginas web y proyectos distintos cada semana o cada mes, tocando muchos ámbitos y no solo uno, porque no me gusta ser repetitivo.</dd>
<dt>Dudas o inconvenientes</dt><dd>En la práctica, la IA todavía no está tan preparada como alguien con mucha experiencia. Un arquitecto que lleva 20 años trabajando sabe trucos y cosas que pasan en la realidad que la IA solo conoce en teoría. Creo que la IA hace que te equivoques antes, pero también te ayuda a evitar muchos errores porque te los avisa antes de que llegues a ellos. Me gustaría empezar a trabajar en algo así ya mismo si tuviera la oportunidad, e ir formándome poco a poco.</dd></dl></div><div class="opcion"><span class="op-k">B</span><h4>Grado superior en Marketing y Publicidad</h4>
<dl><dt>Familia profesional</dt><dd>Comercio y Marketing (grado superior, 2.000 horas, dos cursos).</dd>
<dt>Módulos que se estudian</dt><dd><ul><li>Políticas de marketing</li><li>Marketing digital</li><li>Diseño y elaboración de material de comunicación</li><li>Medios y soportes de comunicación</li><li>Relaciones públicas y organización de eventos de marketing</li><li>Investigación comercial y trabajo de campo</li><li>Lanzamiento de productos y servicios</li><li>Atención al cliente, consumidor y usuario</li><li>Gestión económica y financiera de la empresa</li><li>Inglés, FOL, proyecto y prácticas en empresa</li></ul></dd>
<dt>Competencias que exige y desarrolla</dt><dd>Exige creatividad, saber comunicar y algo de inglés. Desarrolla la capacidad de hacer planes de marketing, campañas en redes y en medios, estudios de mercado y organizar eventos.</dd>
<dt>Salidas profesionales</dt><dd><ul><li>Técnico de marketing digital y community manager</li><li>Técnico de publicidad</li><li>Técnico en investigación de mercados</li><li>Organizador de eventos y relaciones públicas</li><li>Asistente de jefe de producto</li></ul></dd>
<dt>Continuar estudiando</dt><dd>Puedo seguir con grados universitarios como Marketing, Publicidad y Relaciones Públicas o ADE (con convalidaciones), o con cursos de especialización.</dd>
<dt>Centros que me pueden interesar</dt><dd>IES Miguel Romero Esteo (Málaga, público). También lo dan centros privados como Digitech o Eartes.</dd>
<dt>Lo que me atrae</dt><dd>Lo que más me atrae es poder crear para ámbitos muy diferentes: un día una peluquería, otro una empresa de coches y otro un centro de uñas. Cambiar de proyecto me motiva más que estar siempre centrado en lo mismo, que creo que me aburriría antes. Además, pienso que este ciclo me abriría más puertas para la parte de desarrollo dentro de una agencia.</dd>
<dt>Dudas o inconvenientes</dt><dd>Realmente no sé nada de marketing. Además, hoy en día en internet hay muchísima publicidad sobre marketing y la mayoría es engañosa, así que diferenciarte como empresa honesta es complicado. Por eso, más que hacer el ciclo entero, preferiría formarme con cursos cortos mientras trabajo.</dd></dl></div><div class="opcion"><span class="op-k">C</span><h4>Grado superior en Acondicionamiento Físico</h4>
<dl><dt>Familia profesional</dt><dd>Actividades Físicas y Deportivas (grado superior, 2.000 horas, dos cursos).</dd>
<dt>Módulos que se estudian</dt><dd><ul><li>Valoración de la condición física e intervención en accidentes</li><li>Fitness en salas de entrenamiento polivalente</li><li>Acondicionamiento físico en el agua</li><li>Técnica de hidrocinesia</li><li>Actividades de acondicionamiento físico con soporte musical</li><li>Control postural, bienestar y mantenimiento funcional</li><li>Habilidades sociales</li><li>Empresa e iniciativa emprendedora, FOL, proyecto y prácticas</li></ul></dd>
<dt>Competencias que exige y desarrolla</dt><dd>Exige estar en buena forma, ser empático y saber motivar a la gente. Desarrolla la capacidad de evaluar la condición física, diseñar entrenamientos personalizados, dirigir grupos y actuar en primeros auxilios.</dd>
<dt>Salidas profesionales</dt><dd><ul><li>Entrenador personal</li><li>Preparador físico en clubes, como el fútbol base</li><li>Monitor de sala de fitness y actividades en grupo</li><li>Monitor de actividades acuáticas</li><li>Coordinador de actividades en gimnasios, hoteles o ayuntamientos</li></ul></dd>
<dt>Continuar estudiando</dt><dd>Puedo seguir con el grado universitario en Ciencias de la Actividad Física y del Deporte (CAFyD) o Nutrición, o con las enseñanzas deportivas de Técnico Deportivo en Fútbol.</dd>
<dt>Centros que me pueden interesar</dt><dd>IES Fernando de los Ríos (Málaga) e IES Arroyo de la Miel (Benalmádena).</dd>
<dt>Lo que me atrae</dt><dd>Hago deporte, voy al gimnasio y me encanta el fútbol. Poder estar en el día a día de un profesional, enseñándole, entrenando y practicando con él, me parece increíble. Me gustaría preparar a equipos de fútbol y también a jugadores de forma individual. Además, se me ocurre juntarlo con lo mío: una app con IA en la que los jugadores respondan preguntas y todo vaya a una base de datos con lo que comen, sus calorías, edad, altura, sexo y sus test de fuerza, salud, resistencia y velocidad. Con todo eso podría preparar los entrenamientos más exigentes y completos posibles, controlando las cargas para que no se fatiguen.</dd>
<dt>Dudas o inconvenientes</dt><dd>Para llegar a lo más alto, como los clubes profesionales, normalmente piden la carrera, y a mí estudiar de memoria no me gusta. También se aleja de la informática, que es lo que estudio ahora.</dd></dl></div></div>
      <h3>Matriz de decisión ponderada</h3>
      <p>Cada opción tiene una nota del 1 al 5 en cada criterio, que se multiplica por la importancia que le doy.</p>
      <div class="scroll"><table class="matriz"><thead><tr><th>Criterio</th><th>Importancia</th><th>A · IA</th><th>B · Marketing</th><th>C · Preparador</th></tr></thead><tbody><tr><td>Interés por los contenidos</td><td>×5</td><td>5</td><td>4</td><td>5</td></tr><tr><td>Tipo de tareas</td><td>×4</td><td>4</td><td>5</td><td>5</td></tr><tr><td>Continuidad de estudios</td><td>×3</td><td>4</td><td>3</td><td>3</td></tr><tr><td>Cercanía del centro</td><td>×3</td><td>4</td><td>4</td><td>4</td></tr><tr class='tot'><td>Total ponderado</td><td></td><td>65</td><td>61</td><td>66</td></tr></tbody></table></div>
      <div class="barras"><div class='barra'><span>A · IA y Big Data</span><i style='width:87%'></i><b>65 / 75</b></div><div class='barra'><span>B · Marketing y Publicidad</span><i style='width:81%'></i><b>61 / 75</b></div><div class='barra top'><span>C · Acondicionamiento Físico</span><i style='width:88%'></i><b>66 / 75</b></div></div>
      <p>La matriz deja muy igualadas la preparación física (66 puntos) y la IA (65 puntos), con el marketing un poco por detrás (61 puntos).</p>
      <h3>Giro crítico</h3>
      <dl class="pares"><dt>Cambio que planteo</dt><dd>Descubro que una opción tiene tareas que no conocía: en Acondicionamiento Físico hay un módulo entero de actividades en el agua y otro de hidrocinesia, así que no todo es fútbol.</dd><dt>¿Cambia mi conclusión?</dt><dd>No, al contrario. La natación y el buceo me encantan, así que esto refuerza la opción C.</dd><dt>¿Qué criterio se ha visto afectado?</dt><dd>El tipo de tareas, que ya tenía con la nota máxima en la C.</dd><dt>¿Necesito decidir o buscar más información?</dt><dd>Necesito más información. La matriz me dice C, pero mi curiosidad me dice A.</dd></dl>
      <h3>Billete de salida</h3>
      <ul class="billete"><li><b>La opción que ahora me genera más curiosidad es…</b> la inteligencia artificial.</li><li><b>No significa que ya la haya elegido porque…</b> todavía no tengo una idea clara de negocio para ponerla en marcha.</li><li><b>La información más importante que me falta es…</b> esa idea clara, y alguien que me haga de mentor y me ayude a ordenar mis ideas.</li><li><b>Mi próximo paso concreto será…</b> todavía no lo tengo claro. Quizá empezar por mi cuenta algún proyecto pequeño con IA, como la app de entrenamientos, para probar.</li><li><b>Antes de decidir, hablaré con… porque…</b> prefiero no hablarlo con nadie de momento, porque me gusta tener mis propias ideas críticas e irlas mejorando con la experiencia y los errores. Me gusta mucho hablar con gente que sabe, pero a mi alrededor no tengo a nadie cercano que conozca este mundo. Por eso me vendría bien encontrar un mentor.</li></ul>
      <h3>Enseñanzas artísticas</h3>
      <p>También he mirado las enseñanzas artísticas. En Málaga, la Escuela de Arte San Telmo ofrece ciclos superiores de artes plásticas y diseño (como fotografía, ilustración o gráfica publicitaria) y los estudios superiores de Diseño Gráfico. Para entrar hace falta una prueba específica de acceso. Encajarían con la parte creativa del marketing, pero no las he elegido porque me tira más la parte técnica.</p>
    `,
    archivos: [
      { nombre: "Parte 3: Comparar sin precipitarse (PDF)", ruta: "tareas/tema3-comparar-sin-precipitarse.pdf" }
    ]
  }
];
