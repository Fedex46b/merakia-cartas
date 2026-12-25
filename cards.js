// Mazo original de Merak.IA · ¿Charlamos?
// 3 escenarios × 3 niveles × 18 cartas = 162 cartas únicas
// Tipos: 'pregunta' | 'reto' | 'dinamica' | 'sin_filtro'

window.MERAKIA_DECK = {
  scenarios: [
    {
      id: 'cita',
      name: 'Primera cita',
      shortName: 'Cita',
      subtitle: 'Conocerse sin el típico interrogatorio',
      description: 'Ideal para una salida de a dos con alguien que recién conocés y querés que la charla fluya sola.',
      icon: 'sparkles',
      playersHint: '2 jugadores'
    },
    {
      id: 'amigos',
      name: 'Cena con amigos',
      shortName: 'Amigos',
      subtitle: 'Risas, anécdotas y confesiones de mesa',
      description: 'Para el grupo de siempre: salir del celular, destapar historias guardadas y pasarla distinto.',
      icon: 'flame',
      playersHint: '3+ jugadores'
    },
    {
      id: 'companeros',
      name: 'Compañeros',
      shortName: 'Compañeros',
      subtitle: 'No tan amigos, todavía',
      description: 'Para cenas de laburo, facu o grupos nuevos donde querés romper el hielo y descubrir quién es quién.',
      icon: 'users',
      playersHint: '3+ jugadores'
    }
  ],
  levels: [
    {
      id: 'tranqui',
      name: 'Tranqui',
      tagline: 'Rompehielos y buena onda',
      intensity: 1
    },
    {
      id: 'subido',
      name: 'Subido de tono',
      tagline: 'Pícaro y con confesiones',
      intensity: 2
    },
    {
      id: 'hot',
      name: 'Hot',
      tagline: 'Directo y sin filtro',
      intensity: 3
    }
  ],
  types: {
    pregunta: { label: 'Pregunta', short: 'Pregunta' },
    reto: { label: 'Reto', short: 'Reto' },
    dinamica: { label: 'Dinámica', short: 'Dinámica' },
    sin_filtro: { label: 'Sin filtro', short: 'Sin filtro' }
  },
  cards: {
    cita: {
      tranqui: [
        { type: 'pregunta', text: '¿Cuál es el plan más simple que te levanta el ánimo al instante?', hint: 'Contá un ejemplo real de las últimas semanas.' },
        { type: 'pregunta', text: 'Si te doy el control total de una escapada de fin de semana, ¿a dónde vamos y qué no puede faltar?' },
        { type: 'pregunta', text: '¿Qué cosa chiquita hace alguien que automáticamente te suma puntos?' },
        { type: 'pregunta', text: '¿Cuál fue el mejor descubrimiento musical, de serie o de comida que hiciste este año?' },
        { type: 'pregunta', text: '¿Sos más de improvisar sobre la marcha o de armar itinerario minuto a minuto? Dame una prueba.' },
        { type: 'pregunta', text: '¿Qué opinión impopular defendés a muerte aunque todo el mundo te mire raro?' },
        { type: 'pregunta', text: 'Si tuvieras que cocinar algo para impresionar sin complicarte la vida, ¿qué preparás?' },
        { type: 'pregunta', text: '¿Cuál es ese talento medio inútil que tenés y que casi nadie conoce?' },
        { type: 'pregunta', text: '¿Qué lugar de tu ciudad (o de otro lado) te parece increíble y sentís que la gente subestima?' },
        { type: 'pregunta', text: '¿Qué es algo que antes te encantaba y hoy ya no te mueve ni un pelo?' },
        { type: 'dinamica', text: 'Adiviná en 3 intentos: ¿cuál es el pedido fijo de la otra persona cuando pide delivery?' },
        { type: 'dinamica', text: 'Cada uno elige la canción que pondría si esta cita fuera la escena inicial de una película.' },
        { type: 'pregunta', text: '¿Qué detalle de una persona notás primero sin querer?' },
        { type: 'pregunta', text: '¿Cuál fue el mejor viaje o paseo de tu vida y qué lo hizo especial?' },
        { type: 'reto', text: 'Mostrá la última foto que sacaste con tu celular y contá qué estaba pasando.' },
        { type: 'pregunta', text: '¿Qué es lo más raro que comiste o probaste por curiosidad?' },
        { type: 'dinamica', text: 'Dilema rápido: ¿playa al amanecer, montaña con frío o ciudad de noche? Responden los dos a la vez.' },
        { type: 'pregunta', text: 'Si mañana te regalan un día libre sin culpas ni pendientes, ¿cómo lo arrancás?' }
      ],
      subido: [
        { type: 'pregunta', text: 'Sé honesto/a: ¿qué fue lo primero que pensaste cuando me viste llegar hoy?' },
        { type: 'pregunta', text: '¿Qué actitud te enamora rápido y cuál te saca las ganas en dos segundos?' },
        { type: 'pregunta', text: '¿Cuál es tu red flag propia que ya asumiste con humor?' },
        { type: 'sin_filtro', text: '¿Alguna vez te enamoraste de alguien que sabías que no era para vos? ¿Cómo terminó?' },
        { type: 'pregunta', text: '¿Qué tipo de cumplido te gusta recibir más: sobre tu físico, tu forma de ser o tu mente?' },
        { type: 'pregunta', text: '¿Preferís alguien que tome la iniciativa desde el principio o que se haga esperar un poco?' },
        { type: 'dinamica', text: 'Puntaje sin vueltas: del 1 al 10, ¿qué tan bien venimos remando esta cita? Justificá el número.' },
        { type: 'pregunta', text: '¿Cuál fue la cita más rara, incómoda o inesperada que tuviste en tu vida?' },
        { type: 'reto', text: 'Decí dos cosas que te llamaron la atención de la otra persona y una que te intriga descubrir.' },
        { type: 'sin_filtro', text: '¿Te considerás bueno/a chapando o sentís que todavía hay margen para mejorar?' },
        { type: 'pregunta', text: '¿Qué es eso que te hace perder un poco el control o te desconcentra fácil en alguien?' },
        { type: 'pregunta', text: '¿Alguna vez escribiste un mensaje y te arrepentiste al segundo de enviarlo? ¿Qué decía?' },
        { type: 'dinamica', text: 'Sostengan la mirada 15 segundos en silencio. El primero que se ría o desvíe confiesa algo que no dijo todavía.' },
        { type: 'pregunta', text: '¿Qué canción ponés cuando querés crear un clima más íntimo?' },
        { type: 'sin_filtro', text: '¿Qué tan rápido solés confiar en alguien cuando sentís química?' },
        { type: 'reto', text: 'Contá una anécdota de levante o chamuyo tuyo que salió mal (o increíblemente bien).' },
        { type: 'pregunta', text: 'Si nos cruzáramos de nuevo en una fiesta llena de gente, ¿cómo me encararías?' },
        { type: 'pregunta', text: '¿Cuál es el límite entre ser coqueto/a y pasarse de directo para vos?' }
      ],
      hot: [
        { type: 'sin_filtro', text: '¿Qué es lo que más te atrae físicamente de alguien apenas entra a un lugar?' },
        { type: 'pregunta', text: '¿Qué detalle o gesto sutil en una cita te enciende sin que la otra persona lo note?' },
        { type: 'sin_filtro', text: '¿Sos más de dominar la situación, dejar que te lleven o ir alternando?' },
        { type: 'pregunta', text: '¿Cuál es el lugar más inesperado o arriesgado donde te dieron ganas de besar a alguien?' },
        { type: 'reto', text: 'Susurrale al oído a la otra persona qué parte de esta cita te está gustando más hasta ahora.' },
        { type: 'sin_filtro', text: '¿Qué te resulta irresistible en un primer beso?' },
        { type: 'pregunta', text: 'Si esta noche siguiera sin planes ni reloj, ¿cuál sería tu versión ideal de cómo termina?' },
        { type: 'sin_filtro', text: '¿Tenés alguna fantasía recurrente que todavía no le contaste a casi nadie?' },
        { type: 'reto', text: 'Escribí en las notas de tu celular una palabra que defina la energía entre nosotros ahora mismo y mostrámela.' },
        { type: 'pregunta', text: '¿Qué es algo que te vuelve loco/a en la intimidad y que te gusta que te sepan leer sin pedirlo?' },
        { type: 'sin_filtro', text: '¿Preferís luces tenues, oscuridad total o un poco de luz para poder mirar?' },
        { type: 'pregunta', text: '¿Alguna vez sentiste tanta tensión sexual en una primera cita que te costó seguir la charla?' },
        { type: 'dinamica', text: 'Verdad en 5 segundos: ¿qué te animarías a hacer hoy si supieras que nadie se entera?' },
        { type: 'sin_filtro', text: '¿Te gusta el juego previo largo o ir directo al grano cuando hay mucha química?' },
        { type: 'reto', text: 'Elegí un cumplido un poco más picante de lo que dirías normalmente y decíselo mirándolo/a a los ojos.' },
        { type: 'pregunta', text: '¿Qué mensaje de madrugada te gustaría recibir después de esta cita?' },
        { type: 'sin_filtro', text: '¿Qué es un “sí rotundo” y qué es un “no negociable” tuyo a la hora de intimar?' },
        { type: 'dinamica', text: 'Brindis con condición: cada uno dice algo que le gustaría probar o repetir con alguien con buena química.' }
      ]
    },
    amigos: {
      tranqui: [
        { type: 'dinamica', text: '¿Quién de esta mesa sobreviviría más tiempo en una isla desierta y quién se rendiría primero?' },
        { type: 'pregunta', text: '¿Cuál fue la compra más ridícula que hiciste en tu vida y que igual no te arrepentís?' },
        { type: 'dinamica', text: 'A la cuenta de tres, señalen al amigo/a que siempre dice “ya estoy saliendo” cuando recién se baña.' },
        { type: 'pregunta', text: '¿Qué anécdota de este grupo jamás nos cansamos de contar en cada juntada?' },
        { type: 'pregunta', text: 'Si te obligaran a irte a vivir a otro país mañana solo con lo puesto, ¿a cuál te mudás?' },
        { type: 'dinamica', text: '¿Quién de acá sería el peor cómplice para un crimen porque se delataría en cinco minutos?' },
        { type: 'pregunta', text: '¿Cuál es el placer culposo musical o de TV que te da vergüenza admitir?' },
        { type: 'pregunta', text: '¿Qué cosa aprendiste demasiado tarde en la vida adulta?' },
        { type: 'reto', text: 'Imitá por 10 segundos el latiguillo o gesto clásico de alguien de la mesa. El resto tiene que adivinar quién es.' },
        { type: 'dinamica', text: '¿Quién del grupo tiene más chances de volverse viral sin querer?' },
        { type: 'pregunta', text: 'Si hoy tuvieras que volver a una edad puntual solo por una semana, ¿cuál elegís y por qué?' },
        { type: 'pregunta', text: '¿Cuál es el peor corte de pelo o look que tuviste y todavía te persigue?' },
        { type: 'dinamica', text: 'Votación rápida: ¿quién de acá es el más dramático/a cuando se enferma de un resfrío?' },
        { type: 'pregunta', text: '¿Qué comida que todo el mundo ama a vos no te dice nada?' },
        { type: 'reto', text: 'Abrí tus apps más usadas y decí en voz alta cuál te dio más vergüenza encontrar arriba.' },
        { type: 'pregunta', text: '¿Qué mito urbano o mentira de chico creíste hasta grande?' },
        { type: 'dinamica', text: '¿Quién de esta mesa caería primero en una estafa telefónica?' },
        { type: 'pregunta', text: '¿Qué tradición chiquita tendría que tener este grupo sí o sí todos los años?' }
      ],
      subido: [
        { type: 'dinamica', text: '¿Quién de acá tiene el historial de relaciones más digno de una serie de Netflix?' },
        { type: 'sin_filtro', text: '¿Cuál es la excusa más trucha que usaste para zafar de una salida o de alguien que te interesaba?' },
        { type: 'pregunta', text: '¿Qué cosa que hiciste de soltero/a (o en joda) tus viejos nunca pueden enterarse?' },
        { type: 'dinamica', text: 'Señalen al más chamuyero/a de la mesa. El elegido tiene que dar un consejo real de levante.' },
        { type: 'sin_filtro', text: '¿Alguna vez te gustó alguien de un grupo cercano o un amigo/a de un amigo?' },
        { type: 'pregunta', text: '¿Cuál fue el papelón más grande que pasaste delante de alguien que te encantaba?' },
        { type: 'reto', text: 'Mostrá el último mensaje archivado o silenciado en tu WhatsApp y explicá en una frase por qué está ahí.' },
        { type: 'sin_filtro', text: '¿Cuál es la red flag más grande que ignoraste solo porque la persona estaba buenísima?' },
        { type: 'dinamica', text: '¿Quién de acá volvería primero con su ex después de dos tragos?' },
        { type: 'pregunta', text: '¿Qué rumor falso o verdadero escuchaste alguna vez sobre vos?' },
        { type: 'sin_filtro', text: '¿Cuál es la cosa más tóxica que hiciste por celos o por orgullo? Prescribió, dale.' },
        { type: 'reto', text: 'Confesá una primera impresión equivocada (y honesta) que tuviste de alguien de esta mesa.' },
        { type: 'dinamica', text: '¿Quién de acá es el más peligroso/a cuando dice “hoy tranqui, uno solo”?' },
        { type: 'pregunta', text: '¿Alguna vez stalkeaste a alguien tan profundo que casi metés like en una foto de 2016?' },
        { type: 'sin_filtro', text: '¿Qué es lo más audaz que hiciste para llamar la atención de alguien?' },
        { type: 'dinamica', text: '¿Quién de esta mesa tiene más chances de desaparecer un fin de semana entero y volver con una historia inexplicable?' },
        { type: 'pregunta', text: '¿Cuál es la peor cita de tu vida en versión resumida de 30 segundos?' },
        { type: 'reto', text: 'Mandale un emoji misterioso (sin contexto) al tercer contacto de tus chats recientes o tomá un trago.' }
      ],
      hot: [
        { type: 'sin_filtro', text: '¿Cuál fue el lugar más raro o arriesgado donde intimaste (o casi)?' },
        { type: 'dinamica', text: '¿Quién de acá tiene cara de santo/a pero todos sospechamos que es el más picante?' },
        { type: 'sin_filtro', text: '¿Alguna vez tuviste un sueño subido de tono con alguien que conocés en la vida real? Solo sí o no (si te animás, tirá pista).' },
        { type: 'pregunta', text: '¿Cuál es el fetiche o preferencia más inusual que descubriste en vos o en otra persona?' },
        { type: 'sin_filtro', text: '¿Qué mensaje o foto más jugada recibiste o mandaste y te dio miedo que lo viera otra persona?' },
        { type: 'dinamica', text: '¿Quién de esta mesa tuvo la mejor historia de una noche que nunca contó completa?' },
        { type: 'reto', text: 'Contá tu top 1 “peor encuentro” y tu top 1 “mejor encuentro” usando solo una palabra para cada uno.' },
        { type: 'sin_filtro', text: '¿Alguna vez te quedaste con ganas de besar a alguien en este último año y no te animaste?' },
        { type: 'pregunta', text: 'Si tuvieras que puntuar tu audacia en la cama del 1 al 10, ¿qué número te ponés y por qué?' },
        { type: 'sin_filtro', text: '¿Usaste alguna vez una app de citas solo para pasar una noche sin drama? ¿Cómo salió?' },
        { type: 'dinamica', text: 'Yo nunca: el que haya tenido un affaire secreto que nadie de la mesa conoce, levante la mano (o tome un trago).' },
        { type: 'pregunta', text: '¿Qué cosa te baja la libido al instante aunque la situación venga 10 puntos?' },
        { type: 'reto', text: 'Si hoy tuvieras que describir tu “tipo” en tres adjetivos sin filtro, ¿cuáles serían?' },
        { type: 'sin_filtro', text: '¿Alguna vez dijiste “te amo” o “me gustás” en el momento equivocado (o con la persona equivocada)?' },
        { type: 'pregunta', text: '¿Preferís intensidad de novela con drama incluido o química tranquila pero constante?' },
        { type: 'dinamica', text: '¿Quién de acá sería el último en animarse a un trío y quién lo pensaría seriamente?' },
        { type: 'sin_filtro', text: '¿Qué fantasía que todavía tenés pendiente te daría más adrenalina cumplir?' },
        { type: 'reto', text: 'El grupo elige a una persona para hacerle UNA pregunta sin filtro. Tiene derecho a responder o cumplir un brindis doble.' }
      ]
    },
    companeros: {
      tranqui: [
        { type: 'pregunta', text: 'Si mañana te ganás la lotería, ¿qué es lo primero que comprás sin pensarlo y qué seguís haciendo igual?' },
        { type: 'pregunta', text: '¿Qué cosa de la rutina diaria te hace perder la paciencia más rápido?' },
        { type: 'dinamica', text: 'A la cuenta de tres, señalen a quien llega siempre sobre la hora pero igual cae bien.' },
        { type: 'pregunta', text: '¿Cuál es el mejor plan para un domingo de lluvia?' },
        { type: 'pregunta', text: '¿Qué trabajo o carrera pensabas que ibas a tener cuando eras chico/a?' },
        { type: 'pregunta', text: '¿Qué serie, película o libro recomendás siempre y casi nadie te hace caso?' },
        { type: 'dinamica', text: '¿Quién de acá sobreviviría mejor si nos cortan internet por una semana entera?' },
        { type: 'pregunta', text: '¿Cuál es el hábito raro que tenés en casa cuando nadie te mira?' },
        { type: 'pregunta', text: '¿Sos equipo mate dulce, mate amargo, café o nada que ver?' },
        { type: 'pregunta', text: '¿Qué lugar te quedó pendiente conocer y sentís que este año sí o sí lo querés tildar?' },
        { type: 'dinamica', text: '¿Quién de esta mesa es el más competitivo incluso en juegos de mesa tranqui?' },
        { type: 'pregunta', text: '¿Cuál fue el peor regalo que te hicieron y tuviste que fingir emoción?' },
        { type: 'reto', text: 'Contá un dato random de tu vida que probablemente nadie en esta mesa sepa.' },
        { type: 'pregunta', text: '¿Qué canción no podés evitar cantar aunque estés solo en el auto?' },
        { type: 'dinamica', text: '¿Quién de acá tiene más cara de tener una segunda vida secreta los fines de semana?' },
        { type: 'pregunta', text: '¿Cuál es la mejor comida de bodegón o cantina que te hace feliz?' },
        { type: 'pregunta', text: '¿Qué consejo chiquito que te dieron alguna vez te quedó grabado?' },
        { type: 'dinamica', text: 'Ronda rápida: cada uno dice en dos palabras cómo viene su semana real (sin el “bien, por suerte”).' }
      ],
      subido: [
        { type: 'pregunta', text: 'Sin dar nombres: ¿cuál fue la excusa más creativa que pusiste para faltar o irte temprano de algún lugar?' },
        { type: 'sin_filtro', text: '¿Alguna vez mandaste un audio o mensaje al grupo equivocado hablando de alguien? ¿Cómo safaste?' },
        { type: 'dinamica', text: '¿Quién de acá parece más serio/a pero sospechan que en una fiesta se descontrola?' },
        { type: 'pregunta', text: '¿Qué primera impresión tuviste de esta mesa antes de sentarte hoy?' },
        { type: 'sin_filtro', text: '¿Alguna vez te gustó alguien de un entorno compartido (laburo, facu, curso)? ¿Pasó algo?' },
        { type: 'pregunta', text: '¿Cuál es tu opinión polémica sobre las citas hoy en día?' },
        { type: 'dinamica', text: 'Señalen a quien tiene más pinta de responder “jaja sí, totalmente” cuando no escuchó ni una palabra.' },
        { type: 'sin_filtro', text: '¿Alguna vez te fuiste de una juntada o cita sin dar muchas explicaciones (ghosteo suave)?' },
        { type: 'pregunta', text: '¿Qué es lo que más te cuesta decir que “no” en la vida diaria?' },
        { type: 'reto', text: 'Decí una cualidad que te sorprendió para bien de alguien que recién estás conociendo en esta mesa.' },
        { type: 'dinamica', text: '¿Quién de acá tendría la anécdota más jugosa si abriera su celular sin censura?' },
        { type: 'sin_filtro', text: '¿Alguna vez fingiste saber de qué hablaban en una conversación para no quedar mal?' },
        { type: 'pregunta', text: '¿Cuál fue el impulso más caro o loco que tuviste en el último año?' },
        { type: 'dinamica', text: 'Votación: ¿quién de esta mesa sería el primero en renunciar si lo dejan a cargo por un día?' },
        { type: 'pregunta', text: '¿Qué red flag en una persona detectás en los primeros cinco minutos de charla?' },
        { type: 'sin_filtro', text: '¿Qué cosa hacés muy bien pero fingís que no sabés para que no te la pidan?' },
        { type: 'reto', text: 'Contá una anécdota de fiesta o after que normalmente no contarías en una reunión formal.' },
        { type: 'pregunta', text: '¿Con qué canción arranca tu verdadero fin de semana cuando apagás todo?' }
      ],
      hot: [
        { type: 'sin_filtro', text: 'Sin dar nombres: ¿tuviste alguna historia picante con alguien que conociste por el laburo, la facu o un grupo en común?' },
        { type: 'dinamica', text: '¿Quién de acá tiene más energía de “en persona es un encanto, por chat es un peligro”?' },
        { type: 'sin_filtro', text: '¿Cuál es el detalle más seductor que puede tener alguien sin necesidad de decir una sola palabra?' },
        { type: 'pregunta', text: '¿Qué tan rápido te das cuenta cuando alguien te está tirando onda en serio y no solo siendo amable?' },
        { type: 'sin_filtro', text: '¿Alguna vez te animaste a encarar en persona a alguien que te parecía fuera de tu liga? ¿Cómo salió?' },
        { type: 'pregunta', text: '¿Sos más de coquetear sutil con miradas o de ir directo al punto?' },
        { type: 'dinamica', text: '¿Quién de esta mesa diría “sí” primero a un plan improvisado que arranque después de medianoche?' },
        { type: 'sin_filtro', text: '¿Cuál es el mayor “turn-off” (algo que te saca el interés al instante) en una cita?' },
        { type: 'pregunta', text: '¿Qué es lo más espontáneo o loco que hiciste por atracción hacia alguien?' },
        { type: 'reto', text: 'Decí en voz alta cuál es tu regla número uno a la hora de tener un encuentro sin compromiso.' },
        { type: 'sin_filtro', text: '¿Creés que existe la amistad pura después de que hubo onda entre dos personas? Justificá.' },
        { type: 'dinamica', text: 'Yo nunca: el que haya tenido una cita que salió totalmente distinta a lo planeado (para bien), que brinde.' },
        { type: 'pregunta', text: '¿Qué es algo que la gente suele subestimar de vos cuando recién te conoce?' },
        { type: 'sin_filtro', text: 'Si tuvieras que elegir entre una cita perfecta pero sin chispa, o caos total con mucha química, ¿qué elegís?' },
        { type: 'reto', text: 'Confesá qué actitud tuya suele confundir a la gente (si sos muy amable o muy intenso/a).' },
        { type: 'pregunta', text: '¿Cuál fue el cumplido más audaz que te dijeron este último año y te dejó sonriendo?' },
        { type: 'dinamica', text: 'Ronda flash: ¿qué suma más puntos en una primera impresión: la voz, la sonrisa, el perfume o la actitud?' },
        { type: 'sin_filtro', text: '¿Qué historia te queda todavía guardada porque “esta mesa no está lista”?' }
      ]
    }
  }
};
