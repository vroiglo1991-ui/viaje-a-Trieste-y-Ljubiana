const TRIP_DATA = {
  // PASOS ORDENADOS PARA EL MODO «HOY / AHORA» (FASE 2)
  nowSteps: [
    {
      id: 's1',
      dayIndex: 1,
      dateISO: '2027-01-11',
      dayLabel: 'Día 1 · Lun 11 ene 2027',
      cityKey: 'trieste',
      placeId: 'forvm',
      title: 'Vuelo Valencia (09:20) → Trieste (11:35)',
      timeHint: '09:20 – 11:35 · Vuelo FR 617 (Reserva confirmada)',
      detail: 'Llegada al aeropuerto de Trieste (TRS) y tren directo a Trieste Centrale (~30 min). Desde la estación, 5 min andando en llano hasta FORVM bijoux ROOMS.'
    },
    {
      id: 's2',
      dayIndex: 1,
      dateISO: '2027-01-11',
      dayLabel: 'Día 1 · Lun 11 ene 2027',
      cityKey: 'trieste',
      placeId: 'piazza',
      title: 'Check-in en Trieste y paseo por Canal Grande y Piazza Unità',
      timeHint: 'Check-in 14:00 – 21:00',
      detail: 'Entrad pulsando el botón exterior del portero (hay 7 escalones antes del ascensor; solo tarjeta en recepción). Café en Caffè San Marco y atardecer frente al mar.'
    },
    {
      id: 's3',
      dayIndex: 2,
      dateISO: '2027-01-12',
      dayLabel: 'Día 2 · Mar 12 ene 2027',
      cityKey: 'liubliana',
      placeId: 'occidental',
      title: 'FlixBus Trieste → Liubliana (1 h 20, recomendado)',
      timeHint: 'Check-out antes de las 11:00 · Hora bus: pendiente de confirmar',
      detail: 'Recomendado FlixBus (1 h 20). Evitad el tren 09:03–12:00 (lento, no recomendado). Check-in en Occidental Ljubljana 4★ (14:00–15:00) con la tarjeta física de la reserva.'
    },
    {
      id: 's4',
      dayIndex: 2,
      dateISO: '2027-01-12',
      dayLabel: 'Día 2 · Mar 12 ene 2027',
      cityKey: 'liubliana',
      placeId: 'dragon',
      title: 'Centro peatonal de Liubliana: Puentes, Dragones y Castillo',
      timeHint: 'Tarde tranquila por el centro peatonal',
      detail: 'Puente Triple, río Ljubliana, Puente de los Dragones y funicular al Castillo. Merienda en Cacao y cena a 2 min del hotel en Slovenska Hiša - Figovec.'
    },
    {
      id: 's5',
      dayIndex: 3,
      dateISO: '2027-01-13',
      dayLabel: 'Día 3 · Mié 13 ene 2027',
      cityKey: 'bled',
      placeId: 'bled',
      title: 'Excursión al Lago Bled (1 h con margen · 50 min de trayecto)',
      timeHint: 'Hora salida bus: pendiente de confirmar · 1 h con margen (50 min de trayecto)',
      detail: 'Autobús directo desde la estación central de Liubliana o excursión guiada (1 h con margen, 50 min de trayecto). Paseo llano junto al lago, barca Pletna opcional y tarta Kremšnita en Kavarna Park. Noche en Liubliana.'
    },
    {
      id: 's6',
      dayIndex: 4,
      dateISO: '2027-01-14',
      dayLabel: 'Día 4 · Jue 14 ene 2027',
      cityKey: 'venecia',
      placeId: 'piazzale',
      title: 'Bus Liubliana → Venecia (2 h 45 min) y consigna en Piazzale Roma',
      timeHint: 'Check-out hasta 12:00 · Hora bus: pendiente de confirmar',
      detail: 'Trayecto en FlixBus (2 h 45 min) hasta Piazzale Roma. Dejad las maletas en las consignas vigiladas (Kipoint / Stow Your Bags) justo al bajar.'
    },
    {
      id: 's7',
      dayIndex: 4,
      dateISO: '2027-01-14',
      dayLabel: 'Día 4 · Jue 14 ene 2027',
      cityKey: 'venecia',
      placeId: 'tonolo',
      title: 'Homenaje a Rosa en Pasticceria Tonolo y Gran Canal',
      timeHint: 'A 10 min andando de Piazzale Roma',
      detail: 'Parada especial en Pasticceria Tonolo (Calle S. Pantalon 3764, ★ 4.8). Después, Vaporetto Línea 1 por el Gran Canal hacia Rialto, San Marcos y cicchetti.'
    },
    {
      id: 's8',
      dayIndex: 4,
      dateISO: '2027-01-14',
      dayLabel: 'Día 4 · Jue 14 ene 2027',
      cityKey: 'venecia',
      placeId: 'tsf',
      title: 'Recoger maletas, bus ATVO a Treviso (45 min) y vuelo 21:15',
      timeHint: 'Bus ATVO 17:30–18:15 (45 min) · Vuelo 21:15 → 23:25',
      detail: 'Recoged maletas en Piazzale Roma y tomad el bus directo ATVO 17:30–18:15 (45 min) al aeropuerto de Treviso (TSF). Vuelo FR 7267 a Valencia a las 21:15 (llegada 23:25).'
    }
  ],

  // RESUMEN DE LOS 4 DÍAS (CON BLOQUES UNIFORMES PARA RUTA: FASE 3)
  daysOverview: [
    {
      id: 'd1',
      dayIndex: 1,
      dayKey: 'trieste',
      dayNum: 'Día 1 · Lun 11 ene',
      stampText: 'Hola Trieste',
      place: 'Trieste (Italia)',
      title: 'Vuelo a Trieste y paseo llano frente al Adriático',
      summary: 'Antiguo gran puerto del Imperio Austrohúngaro: elegante, completamente llano, sin agobios turísticos y capital histórica del café en Italia.',
      traslado: 'Vuelo FR 617 Valencia (09:20) → Trieste (11:35). Desde la terminal del aeropuerto, tren directo a Trieste Centrale (~30 min) y paseo llano de 5 min hasta FORVM bijoux ROOMS.',
      maletas: 'Embarque Prioritario + 2 piezas de mano por persona incluidas. Si llegáis antes del check-in (14:00), consultad en recepción para dejarlas o tomad café cerca. Atención: hay 7 escalones antes del ascensor.',
      comida: 'Café «Capo in B» y strudel en Caffè San Marco (7 min del hotel) o Caffè degli Specchi en Piazza Unità. Para comer/cenar: Buffet da Pepi, Hostaria Malcanton o Buffet da Siora Rosa.',
      descanso: 'Hotel FORVM bijoux ROOMS (Via Valdirivo 30, a 3 min del Canal Grande). Tarde tranquila en llano; si refresca, descanso en la habitación o en un salón histórico calefactado.',
      horaLimite: 'Check-in en FORVM bijoux ROOMS: de 14:00 a 21:00 (aviso automático hasta las 23:00).',
      planB: 'Si el tren del aeropuerto se retrasa o llueve, tomad el siguiente tren regional o autobús directo del aeropuerto hasta Trieste Centrale (salidas frecuentes); el hotel está a solo 5 min de la estación.',
      paid: 'Vuelo ida Valencia–Trieste (prioridad + 2 piezas de mano) y 1 noche en FORVM bijoux ROOMS (reserva confirmada).',
      payThere: 'Tren aeropuerto → Trieste Centrale, cafés/comidas y tasa turística del hotel (solo tarjeta; importes pendientes de confirmar).',
      carry: 'DNI o Pasaporte, Tarjeta Sanitaria Europea física, tarjeta bancaria física (no aceptan efectivo en recepción) y carpeta privada con billetes.'
    },
    {
      id: 'd2',
      dayIndex: 2,
      dayKey: 'liubliana',
      dayNum: 'Día 2 · Mar 12 ene',
      stampText: 'Capital del Dragón',
      place: 'Trieste → Liubliana (Eslovenia)',
      title: 'Salto en FlixBus (1 h 20) y casco peatonal de Liubliana',
      summary: 'Capital cómoda, segura y 100% peatonal junto a un río esmeralda, puentes modernistas, cafés climatizados y castillo con funicular de cristal.',
      traslado: 'Recomendado: FlixBus directo Trieste → Liubliana (duración: 1 h 20; hora exacta de salida: pendiente de confirmar). Nota: el tren directo tarda de 09:03 a 12:00 (lento, no recomendado).',
      maletas: 'Check-out en Trieste antes de las 11:00 y traslado con maletas en la bodega de FlixBus hasta la estación central de Liubliana. Desde allí a Occidental Ljubljana (Slovenska cesta 16).',
      comida: 'Desayuno en cafetería histórica de Trieste antes de salir. En Liubliana: merienda en Cacao (junto al Puente Triple) y cena a 2 min del hotel en Slovenska Hiša - Figovec, Julija o Gostilna Sokol.',
      descanso: 'Occidental Ljubljana 4★ (Barceló), moderno y silencioso en el centro. Las cafeterías junto al río tienen terrazas acristaladas con estufas para descansar en cualquier momento.',
      horaLimite: 'Check-out en Trieste: 07:00 – 11:00. Check-in en Occidental Ljubljana: a partir de las 14:00 – 15:00. Hora exacta del FlixBus: pendiente de confirmar.',
      planB: 'Si perdéis el FlixBus elegido, comprobad el siguiente autobús directo desde la misma estación de Trieste o un traslado compartido GoOpti; solo usad el tren (09:03–12:00) si no hubiera alternativa por carretera.',
      paid: 'Noche en Occidental Ljubljana 4★ (Barceló, reserva confirmada).',
      payThere: 'Billete FlixBus Trieste → Liubliana, funicular al Castillo (opcional), comidas y tasa turística (importes pendientes de confirmar).',
      carry: 'DNI o Pasaporte (cruce de frontera Italia → Eslovenia), la misma tarjeta física usada en la reserva de Barceló, abrigo y calzado cómodo.'
    },
    {
      id: 'd3',
      dayIndex: 3,
      dayKey: 'bled',
      dayNum: 'Día 3 · Mié 13 ene',
      stampText: 'Magia en Lago Bled',
      place: 'Lago Bled (desde Liubliana)',
      title: 'Excursión al Lago Bled y los Alpes nevados',
      summary: 'A 1 h con margen (50 min de trayecto) de Liubliana: lago glaciar con isla en el centro, barcas tradicionales Pletna, castillo medieval en la roca y Alpes nevados.',
      traslado: 'Autobús directo desde la estación central de Liubliana (AP Ljubljana) hasta Lago Bled: 1 h con margen (50 min de trayecto) · horario exacto: pendiente de confirmar, o excursión organizada con Civitatis.',
      maletas: 'Sin maletas: dormís la segunda noche en Occidental Ljubljana 4★, así que solo lleváis mochila pequeña o bolso de mano.',
      comida: 'Parada obligatoria: tarta Kremšnita original en Kavarna Park (cristalera calefactada frente al lago). Para comer sentados: Oštarija Peglez’n o Old Cellar Bled.',
      descanso: 'Paseo completamente llano por la orilla del lago y descanso calentito dentro de Kavarna Park mirando la isla. Vuelta tranquila a Liubliana a media tarde.',
      horaLimite: 'Aprovechad la luz de invierno (10:00 – 16:00). Hora exacta del último autobús de regreso desde Bled a Liubliana: pendiente de confirmar (revisad el panel al llegar a la parada de Bled).',
      planB: 'Si hace mal tiempo (nieve intensa o niebla cerrada) o preferís no madrugar, podéis quedaros en Liubliana (Mercado Central, Castillo con funicular, cafés junto al río) o reservar la excursión guiada en español.',
      paid: 'Segunda noche en Occidental Ljubljana 4★ (reserva confirmada).',
      payThere: 'Autobús ida/vuelta Liubliana ↔ Bled o excursión Civitatis, barca Pletna (opcional) y comidas/Kremšnita (importes pendientes de confirmar).',
      carry: 'Abrigo térmico, guantes, gorro, calzado que aísle del frío y humedad, DNI, Tarjeta Sanitaria Europea y tarjeta bancaria.'
    },
    {
      id: 'd4',
      dayIndex: 4,
      dayKey: 'venecia',
      dayNum: 'Día 4 · Jue 14 ene',
      stampText: 'Venecia y regreso',
      place: 'Liubliana → Venecia → Treviso → Valencia',
      title: 'Día 4 con reloj: Venecia, Tonolo y regreso por Treviso',
      summary: 'Día completo en Venecia tranquila de enero, con Homenaje a Rosa en Pasticceria Tonolo, paseo por el Gran Canal y bus directo ATVO (45 min) al aeropuerto de Treviso.',
      traslado: '1) FlixBus Liubliana → Venecia Piazzale Roma (duración: 2 h 45 min; hora exacta: pendiente de confirmar). 2) Vaporetto Línea 1 por el Gran Canal. 3) Bus directo ATVO Piazzale Roma → Aeropuerto Treviso: 17:30–18:15 (45 min). 4) Vuelo FR 7267 a las 21:15 (llegada Valencia 23:25).',
      maletas: 'Check-out en Liubliana hasta las 12:00. Al bajar del bus en Venecia (Piazzale Roma), dejad el equipaje en las consignas vigiladas (Kipoint / Stow Your Bags) para pasear libres.',
      comida: 'Homenaje a Rosa en Pasticceria Tonolo (★ 4.8, a 10 min de Piazzale Roma). Tapitas «cicchetti» en Cantina Do Spade u Osteria Al Squero, o comida sentados en Trattoria Al Gazzettino.',
      descanso: 'Recorred el Gran Canal sentados en el barco Vaporetto Línea 1 (sin caminar de más) y haced pausa calentita en Tonolo o Caffè del Doge antes de recoger las maletas.',
      horaLimite: 'Bus ATVO Piazzale Roma → Aeropuerto Treviso: 17:30–18:15 (45 min). Estad en Piazzale Roma antes de las 17:15 para recoger maletas con calma. Vuelo FR 7267: 21:15.',
      planB: 'Si perdéis el bus de la mañana en Liubliana: siguiente FlixBus o transfer compartido GoOpti directo al aeropuerto de Treviso. Si perdéis el ATVO en Venecia: (1) siguiente ATVO desde Piazzale Roma, (2) tren desde Venezia Santa Lucia (5 min cruzando el puente) a Treviso Centrale + taxi corto al aeropuerto, o (3) taxi oficial directo desde Piazzale Roma a Treviso.',
      paid: 'Vuelo regreso Venecia-Treviso → Valencia (FR 7267, prioridad + 2 piezas de mano, reserva confirmada).',
      payThere: 'Bus Liubliana → Venecia, consigna de maletas en Piazzale Roma, Vaporetto, comidas/Tonolo y bus ATVO Venecia → Treviso (importes pendientes de confirmar).',
      carry: 'DNI o Pasaporte, tarjeta bancaria, billete de vuelta en papel/carpeta privada (revisar nota del segundo apellido de Javier) y móvil con batería.'
    }
  ],

  // BLOQUE PROPIO DEL DÍA 4: HOMENAJE A ROSA (TONOLO)
  tonoloTribute: {
    badge: 'Parada especial del Día 4',
    title: 'Homenaje a Rosa · Pasticceria Tonolo',
    rating: '★ 4.8 · +4.900 reseñas en Google',
    intro: 'La pastelería mejor valorada de toda Venecia por los propios venecianos (desde 1886), en el barrio tranquilo de Dorsoduro: parada dedicada a Rosa.',
    whatToOrder: 'Un espresso o cappuccino acompañado de fritole venecianas recién hechas (enero es temporada), milhojas de crema (millefoglie) o bignè.',
    address: 'Calle S. Pantalon, 3764, Dorsoduro, 30123 Venezia (a 10 min andando desde Piazzale Roma)',
    recommendedTime: 'Justo después de dejar las maletas en Piazzale Roma o de merienda tranquila antes de recogerlas (hora exacta sujeta al bus elegido: pendiente de confirmar).',
    note: 'El jueves 14 de enero abre con normalidad (solo cierran los lunes).',
    reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Pasticceria+Tonolo+Calle+San+Pantalon+3764+Venezia',
    mapPlaceId: 'tonolo'
  },

  // DÍA 4 CON RELOJ: LÍNEA DE TIEMPO ÚNICA (SIN HORARIOS INVENTADOS) + PLAN B
  day4Timeline: [
    {
      time: 'Mañana (check-out hasta 12:00)',
      label: 'Salir del hotel Occidental Ljubljana',
      detail: 'Desayuno tranquilo, check-out y camino hacia la estación central de autobuses de Liubliana.',
      highlight: 'normal'
    },
    {
      time: 'Hora salida: pendiente de confirmar · 2 h 45 min',
      label: 'Autobús Liubliana → Venecia (Piazzale Roma)',
      detail: 'Trayecto directo en FlixBus (2 h 45 min) hasta Piazzale Roma.',
      highlight: 'normal'
    },
    {
      time: 'Al llegar a Piazzale Roma',
      label: 'Dejar las maletas en consigna',
      detail: 'Consignas vigiladas en el mismo Piazzale Roma (Kipoint / Stow Your Bags) para pasear sin peso.',
      highlight: 'normal'
    },
    {
      time: 'Parada especial · A 10 min de Piazzale Roma',
      label: 'Homenaje a Rosa en Pasticceria Tonolo',
      detail: 'Calle S. Pantalon, 3764 (Dorsoduro). Café, fritole venecianas y milhojas en la pastelería ★ 4.8.',
      highlight: 'special'
    },
    {
      time: 'Mediodía / Tarde',
      label: 'Gran Canal, Rialto, San Marcos y cicchetti',
      detail: 'Barco Vaporetto Línea 1 por todo el Gran Canal, paseo por Rialto y San Marcos, y tapitas en Cantina Do Spade u Osteria Al Squero.',
      highlight: 'normal'
    },
    {
      time: '17:30–18:15 · Bus ATVO (45 min)',
      label: 'Recoger maletas en Piazzale Roma y bus ATVO a Treviso',
      detail: 'Volved con calma a Piazzale Roma antes de las 17:15, recoged las maletas y subid al bus directo ATVO 17:30–18:15 (45 min) hasta el aeropuerto de Treviso (TSF).',
      highlight: 'critical'
    },
    {
      time: '21:15 · Vuelo confirmado',
      label: 'Vuelo Venecia-Treviso (TSF) → Valencia (23:25)',
      detail: 'Vuelo FR 7267 con Embarque Prioritario y 2 piezas de mano. Llegada a Valencia a las 23:25.',
      highlight: 'flight'
    }
  ],

  day4PlanB: [
    {
      title: 'Si perdéis el bus de la mañana (Liubliana → Venecia)',
      text: 'Consultad el siguiente FlixBus en la estación o un traslado puerta a puerta con GoOpti. Si se hace tarde, GoOpti puede llevaros directamente desde Liubliana al aeropuerto de Treviso sin entrar en Venecia.'
    },
    {
      title: 'Si perdéis el bus ATVO en Venecia (hacia el aeropuerto de Treviso)',
      text: 'Tres alternativas: (1) Siguiente bus ATVO desde Piazzale Roma. (2) Tren desde Venezia Santa Lucia (a 5 min cruzando el puente) hasta Treviso Centrale + taxi corto al aeropuerto. (3) Taxi oficial directo desde Piazzale Roma al aeropuerto de Treviso (tarifa pendiente de confirmar).'
    }
  ],

  // FASE 4: SECCIÓN BILLETES Y TOURS
  ticketsAndTours: [
    {
      category: 'Transporte',
      dayTag: 'Día 2 · Trieste → Liubliana',
      title: 'FlixBus Trieste – Liubliana (Recomendado)',
      duration: 'Duración: 1 h 20 · Horario exacto: pendiente de confirmar',
      status: 'Por pagar',
      statusType: 'pending',
      desc: 'Opción recomendada por rapidez y comodidad directa de estación a estación.',
      url: 'https://www.flixbus.es/rutas/trieste-liubliana',
      btnLabel: 'Ver horarios en FlixBus ↗'
    },
    {
      category: 'Transporte',
      dayTag: 'Día 2 · Trieste → Liubliana',
      title: 'Tren Trieste – Liubliana (09:03–12:00 · No recomendado)',
      duration: 'Horario: 09:03 – 12:00 (casi 3 h, lento)',
      status: 'Por pagar · No recomendado',
      statusType: 'warning',
      desc: 'El tren directo tarda de 09:03 a 12:00 y es mucho más lento que FlixBus (1 h 20). Solo como referencia.',
      url: 'https://potniski.sz.si/en/',
      btnLabel: 'Consultar trenes (SŽ) ↗'
    },
    {
      category: 'Transporte',
      dayTag: 'Día 3 · Liubliana ↔ Lago Bled',
      title: 'Autobús Liubliana – Lago Bled (AP Ljubljana)',
      duration: 'Duración: 1 h con margen (50 min de trayecto) · Horario exacto: pendiente de confirmar',
      status: 'Por pagar',
      statusType: 'pending',
      desc: 'Autobuses regulares directos desde la estación central de Liubliana hasta el Lago Bled (1 h con margen, 50 min de trayecto).',
      url: 'https://www.ap-ljubljana.si/en/',
      btnLabel: 'Ver horarios en AP Ljubljana ↗'
    },
    {
      category: 'Transporte',
      dayTag: 'Día 4 · Liubliana → Venecia',
      title: 'Bus Liubliana – Venecia (FlixBus)',
      duration: 'Duración: 2 h 45 min · Horario exacto: pendiente de confirmar',
      status: 'Por pagar',
      statusType: 'pending',
      desc: 'Autobús directo hasta Venecia Piazzale Roma (donde están las consignas de maletas).',
      url: 'https://www.flixbus.es/rutas/liubliana-venecia',
      btnLabel: 'Ver horarios en FlixBus ↗'
    },
    {
      category: 'Transporte',
      dayTag: 'Día 4 · Venecia → Aeropuerto Treviso',
      title: 'ATVO Venecia (Piazzale Roma) → Treviso (TSF)',
      duration: 'Duración: 45 min · Referencia Día 4: 17:30–18:15',
      status: 'Por pagar',
      statusType: 'pending',
      desc: 'Autobús directo oficial desde Piazzale Roma hasta la puerta de la terminal del aeropuerto de Treviso (45 min).',
      url: 'https://www.atvo.it/en',
      btnLabel: 'Ver horarios en ATVO ↗'
    },
    {
      category: 'Tours',
      dayTag: 'Día 2 · Liubliana',
      title: 'Civitatis · Free tour de Liubliana en español',
      duration: 'Paseo llano guiado · Horario: pendiente de confirmar',
      status: 'Por pagar (reserva / propina allí)',
      statusType: 'pending',
      desc: 'Recorrido a pie en español por el Puente Triple, Mercado Central y Puente de los Dragones.',
      url: 'https://www.civitatis.com/es/liubliana/free-tour-liubliana/',
      btnLabel: 'Ver free tour en Civitatis ↗'
    },
    {
      category: 'Tours',
      dayTag: 'Día 3 · Lago Bled',
      title: 'Civitatis · Excursión al Lago Bled desde Liubliana',
      duration: 'Excursión guiada en español · Horario: pendiente de confirmar',
      status: 'Por pagar',
      statusType: 'pending',
      desc: 'Alternativa muy cómoda si preferís ir y volver en excursión organizada en español sin mirar horarios de autobús.',
      url: 'https://www.civitatis.com/es/liubliana/excursion-bled/',
      btnLabel: 'Ver excursión en Civitatis ↗'
    }
  ],

  // LÁMINAS VISUALES Y AUDIOGUÍAS DE LOS 4 DESTINOS
  articles: [
    {
      dayKey: 'trieste',
      num: '1.',
      ribbon: 'Día 1 · Trieste',
      city: 'Piazza Unità y Molo Audace',
      kicker: 'La mayor plaza abierta al mar de Europa',
      title: 'Palacios imperiales frente al mar Adriático',
      desc: 'Rodeada por tres lados de palacios neoclásicos dignos de Viena y abierta de par en par al mar en su cuarto lado. Justo enfrente nace el Molo Audace, una pasarela de piedra de 246 metros sobre el agua.',
      sticker: 'A 10 min en llano del hotel',
      image: 'assets/trieste-piazza.jpg',
      walkTime: '10 min andando sin cuestas',
      bestMoment: 'Al atardecer, cuando se encienden las luces azules del suelo y las fachadas.',
      audioguide: 'Estáis en Piazza Unità d’Italia, el salón principal de Trieste. Cuando Trieste era la salida al mar de Viena, levantaron estos palacios monumentales mirando al Adriático. Os recomendamos caminar despacio hasta el final del muelle Molo Audace para contemplar toda la ciudad iluminada desde el mar.',
      tips: 'Detrás de la plaza está el antiguo Teatro Romano del siglo I, que se ve desde la propia calle sin hacer colas.',
      mapPlaceId: 'piazza'
    },
    {
      dayKey: 'trieste',
      num: '2.',
      ribbon: 'Día 1 · Barrio del hotel',
      city: 'Canal Grande y Borgo Teresiano',
      kicker: 'Vuestro barrio en Trieste',
      title: 'Barcas en plena ciudad y cafés literarios de 1914',
      desc: 'Vuestro alojamiento está en el Borgo Teresiano, un barrio elegante de calles rectas y llanas trazado en el siglo XVIII alrededor de un canal navegable presidido por la iglesia de Sant’Antonio.',
      sticker: 'A 3 min de vuestra habitación',
      image: 'assets/trieste-canal.jpg',
      walkTime: '3 min andando de FORVM bijoux ROOMS',
      bestMoment: 'Por la mañana o a primera hora de la tarde, cruzando el puente de James Joyce.',
      audioguide: 'El Canal Grande de Trieste es el corazón del Borgo Teresiano, vuestro barrio. En el puente Rojo os encontraréis cara a cara con la estatua de bronce del escritor James Joyce. A pocas manzanas os espera el histórico Caffè San Marco, con mesas de mármol y aroma a café recién tostado.',
      tips: 'Zona comodísima para cenar la primera noche cerca del hotel sin caminar lejos.',
      mapPlaceId: 'forvm'
    },
    {
      dayKey: 'liubliana',
      num: '3.',
      ribbon: 'Día 2 · Liubliana',
      city: 'Puente Triple y Río Ljubljanica',
      kicker: 'Un casco histórico libre de coches',
      title: 'Tres puentes en abanico y fachadas color pastel',
      desc: 'El Puente Triple une la Plaza Prešeren (con su iglesia rosa franciscana) con las callejuelas medievales al pie de la colina. Todo el centro es peatonal, llano y lleno de vida.',
      sticker: 'A 5 min de Occidental Ljubljana',
      image: 'assets/liubliana-river.jpg',
      walkTime: '5 min andando desde vuestro hotel',
      bestMoment: 'Al caer la tarde, con la iluminación invernal reflejada en el río.',
      audioguide: 'El Puente Triple es la obra maestra del arquitecto esloveno Jože Plečnik, que convirtió un puente antiguo en tres pasarelas abiertas como un abanico. Al estar prohibido el tráfico en todo el centro histórico, pasear por ambas orillas del río Ljubljanica es una delicia tranquila y segura.',
      tips: 'Si refresca, las cafeterías junto al río tienen terrazas acristaladas con calefacción y vistas preciosas.',
      mapPlaceId: 'occidental'
    },
    {
      dayKey: 'liubliana',
      num: '4.',
      ribbon: 'Día 2 · Dragones',
      city: 'Puente de los Dragones y Castillo',
      kicker: 'El emblema de la capital eslovena',
      title: 'Cuatro dragones modernistas y un funicular panorámico',
      desc: 'Cuatro esculturas de cobre verde vigilan desde 1901 el puente más famoso de Liubliana, junto a las columnatas del Mercado Central y la estación del funicular acristalado que sube al Castillo.',
      sticker: 'Funicular al Castillo en 60 seg',
      image: 'assets/liubliana-dragon.jpg',
      walkTime: '10 min andando desde el hotel',
      bestMoment: 'A mediodía, para subir al Castillo con buena luz sobre las montañas.',
      audioguide: 'Cuenta la leyenda que el héroe griego Jasón venció a un dragón en las marismas de Liubliana, y por eso el dragón es el protector de la ciudad. A dos minutos de este puente tenéis el funicular de cristal en la plaza Krekov, que os deja dentro del Castillo sin subir una sola cuesta.',
      tips: 'En el Mercado Central (entre ambos puentes) hay puestos de artesanía local, miel eslovena y quesos alpinos.',
      mapPlaceId: 'dragon'
    },
    {
      dayKey: 'bled',
      num: '5.',
      ribbon: 'Día 3 · Lago Bled',
      city: 'Isla de Bled y Castillo Alpino',
      kicker: 'La joya de los Alpes Julianos',
      title: 'Una isla de cuento en aguas esmeralda y cumbres nevadas',
      desc: 'El tercer día hacéis una escapada facilísima desde Liubliana (1 h con margen, 50 min de trayecto) al Lago Bled. Podéis pasear en llano por la orilla, cruzar a la isla en una barca tradicional techada ("Pletna") y admirar el castillo en la roca.',
      sticker: '1 h con margen (50 min)',
      image: 'assets/lago-bled.jpg',
      walkTime: '1 h con margen (50 min de trayecto desde Liubliana)',
      bestMoment: 'De 10:00 a 16:00 para aprovechar toda la luz invernal sobre los Alpes.',
      audioguide: 'Bienvenidos al Lago Bled, el paisaje más fotografiado de Eslovenia. Sus barcas de madera llamadas Pletna son conducidas de pie por remeros cuyo oficio pasa de padres a hijos desde el siglo dieciocho. En la isla hay una iglesia barroca con una campana de los deseos que la tradición manda hacer sonar.',
      tips: 'Justo frente al paseo del lago está Kavarna Park, donde en 1953 se creó la auténtica tarta Kremšnita de Bled.',
      mapPlaceId: 'bled'
    },
    {
      dayKey: 'venecia',
      num: '6.',
      ribbon: 'Día 4 · Venecia',
      city: 'Gran Canal, Rialto y San Marcos',
      kicker: 'Broche de oro antes de volar',
      title: 'Un día en Venecia sin multitudes y tapeo de "cicchetti"',
      desc: 'En enero Venecia recupera su encanto tranquilo. Al llegar a Piazzale Roma, dejáis el equipaje en consigna, disfrutáis del Homenaje a Rosa en Tonolo y subís al Vaporetto nº 1 por el Gran Canal.',
      sticker: 'Bus ATVO a Treviso en 45 min',
      image: 'assets/venecia-canal.jpg',
      walkTime: 'Consigna en Piazzale Roma + Vaporetto Línea 1',
      bestMoment: 'Mediodía por Tonolo, Rialto y San Marcos; vuelta a Piazzale Roma con margen para el bus ATVO (45 min).',
      audioguide: 'Terminar el viaje paseando por Venecia en enero es un privilegio: sin calor y con mucha menos gente. La mejor forma de disfrutarla sin cansarse es subir al barco Vaporetto línea uno en Piazzale Roma, que recorre despacio todo el Gran Canal como un crucero frente a decenas de palacios góticos hasta San Marcos.',
      tips: 'Desde Piazzale Roma salen los autobuses directos ATVO (45 min) hacia el Aeropuerto de Treviso (TSF).',
      mapPlaceId: 'venecia'
    }
  ],

  // BARES, CAFETERÍAS Y RESTAURANTES CON MEJORES RESEÑAS (CON FLAG isCafe PARA «QUIERO UN CAFÉ»)
  gastronomy: [
    // --- DÍA 1: TRIESTE ---
    {
      city: 'trieste',
      isCafe: true,
      dayLabel: 'Día 1 · Trieste',
      type: 'Cafetería Histórica (1914)',
      name: 'Caffè San Marco',
      rating: '★ 4.6',
      reviewsCount: '+5.400 reseñas',
      distance: 'A 7 min en llano del hotel',
      mustOrder: 'Un "Capo in B" (cortado en vasito) y strudel de manzana templado.',
      whyMomLovesIt: 'Techos altísimos, mesas de mármol, librería integrada y camareros clásicos muy amables. Uno de los cafés históricos más bonitos de Europa.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Caffe+San+Marco+Via+Cesare+Battisti+18+Trieste'
    },
    {
      city: 'trieste',
      isCafe: true,
      dayLabel: 'Día 1 · Trieste',
      type: 'Salón Imperial frente al mar',
      name: 'Caffè degli Specchi',
      rating: '★ 4.4',
      reviewsCount: '+4.900 reseñas',
      distance: 'En plena Piazza Unità d’Italia',
      mustOrder: 'Chocolate caliente espeso o café vienés con tarta Sacher.',
      whyMomLovesIt: 'Abierto desde 1839 en el edificio más señorial de Piazza Unità. Sentarse viendo el mar Adriático es toda una experiencia.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Caffe+degli+Specchi+Piazza+Unita+d+Italia+Trieste'
    },
    {
      city: 'trieste',
      isCafe: false,
      dayLabel: 'Día 1 · Trieste',
      type: 'Restaurante Tradicional (1897)',
      name: 'Buffet da Pepi',
      rating: '★ 4.5',
      reviewsCount: '+4.700 reseñas',
      distance: 'A 6 min andando del hotel',
      mustOrder: 'Asados tiernos estilo austrohúngaro con chucrut suave y mostaza dulce.',
      whyMomLovesIt: 'Institución familiar triestina con miles de reseñas excelentes: raciones tiernas, servicio rápido y ambiente auténtico.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Buffet+da+Pepi+Trieste'
    },
    {
      city: 'trieste',
      isCafe: false,
      dayLabel: 'Día 1 · Trieste',
      type: 'Trattoria Marinera Acogedora',
      name: 'Hostaria Malcanton',
      rating: '★ 4.6',
      reviewsCount: '+1.800 reseñas',
      distance: 'Justo detrás de Piazza Unità',
      mustOrder: 'Pasta fresca con pescado del Adriático o risotto marinero.',
      whyMomLovesIt: 'Pequeño, cálido, muy limpio y con reseñas que alaban el cariño del personal y el pescado fresquísimo.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Hostaria+Malcanton+Trieste'
    },
    {
      city: 'trieste',
      isCafe: false,
      dayLabel: 'Día 1 · Trieste',
      type: 'Cocina Casera Triestina',
      name: 'Buffet da Siora Rosa',
      rating: '★ 4.6',
      reviewsCount: '+2.100 reseñas',
      distance: 'En Piazza Hortis (centro llano)',
      mustOrder: 'Sopa caliente Jota, gnocchi caseros o platos de cuchara.',
      whyMomLovesIt: 'Comida casera de toda la vida donde comen las familias de Trieste; reseñas altísimas por calidad y trato cercano.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Buffet+da+Siora+Rosa+Trieste'
    },

    // --- DÍA 2: LIUBLIANA ---
    {
      city: 'liubliana',
      isCafe: false,
      dayLabel: 'Día 2 · Liubliana',
      type: 'Restaurante Esloveno Céntrico',
      name: 'Slovenska Hiša - Figovec',
      rating: '★ 4.6',
      reviewsCount: '+3.900 reseñas',
      distance: '¡A solo 2 min andando del hotel Occidental!',
      mustOrder: 'Sopa caliente alpina, estofado tierno y postre Štruklji de nueces o requesón.',
      whyMomLovesIt: 'Al lado mismo del hotel (ideal si llegáis cansados o hace frío), comedor precioso en madera clara y cocina tradicional cuidada.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Slovenska+Hisa+Figovec+Ljubljana'
    },
    {
      city: 'liubliana',
      isCafe: false,
      dayLabel: 'Día 2 · Liubliana',
      type: 'Bistró con Encanto en el Casco Antiguo',
      name: 'Julija Restaurant',
      rating: '★ 4.6',
      reviewsCount: '+3.800 reseñas',
      distance: 'En la calle peatonal Stari trg 9',
      mustOrder: 'Risotto cremoso de setas boletus, pasta casera o trucha.',
      whyMomLovesIt: 'Uno de los restaurantes favoritos en las reseñas de Liubliana: decoración romántica estilo bistró antiguo y servicio impecable.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Julija+Restaurant+Stari+trg+9+Ljubljana'
    },
    {
      city: 'liubliana',
      isCafe: true,
      dayLabel: 'Día 2 · Liubliana',
      type: 'Pastelería y Café junto al Río',
      name: 'Cacao Ljubljana',
      rating: '★ 4.6',
      reviewsCount: '+5.100 reseñas',
      distance: 'A 1 min del Puente Triple',
      mustOrder: 'Sus famosas tartas artesanas, chocolate caliente o té de invierno.',
      whyMomLovesIt: 'Vitrinas llenas de tartas espectaculares, salón interior cálido y terraza acristalada con estufas mirando a la iglesia rosa.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Cacao+Petkovskovo+nabrezje+3+Ljubljana'
    },
    {
      city: 'liubliana',
      isCafe: false,
      dayLabel: 'Día 2 · Liubliana',
      type: 'Taberna Histórica Eslovena',
      name: 'Gostilna Sokol',
      rating: '★ 4.4',
      reviewsCount: '+5.200 reseñas',
      distance: 'Junto al Ayuntamiento en el centro peatonal',
      mustOrder: 'Sopa cremosa de setas del bosque servida dentro de una hogaza de pan caliente.',
      whyMomLovesIt: 'Local pintoresco de madera con camareros vestidos con traje regional y platos reconfortantes para enero.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Gostilna+Sokol+Ljubljana'
    },

    // --- DÍA 3: LAGO BLED ---
    {
      city: 'bled',
      isCafe: true,
      dayLabel: 'Día 3 · Lago Bled',
      type: 'Cafetería Panorámica (Cuna de la Kremšnita)',
      name: 'Kavarna Park',
      rating: '★ 4.5',
      reviewsCount: '+5.600 reseñas',
      distance: 'En la misma orilla del Lago Bled',
      mustOrder: 'La Original Bled Cream Cake (Kremšnita original creada aquí en 1953).',
      whyMomLovesIt: 'Cristaleras gigantes calefactadas con vistas directas a la isla y al castillo de Bled mientras tomáis el pastel más famoso del país.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Kavarna+Park+Bled'
    },
    {
      city: 'bled',
      isCafe: false,
      dayLabel: 'Día 3 · Lago Bled',
      type: 'Restaurante Familiar Alpino',
      name: 'Oštarija Peglez’n',
      rating: '★ 4.6',
      reviewsCount: '+3.100 reseñas',
      distance: 'A 2 min andando del paseo del lago',
      mustOrder: 'Trucha fresca alpina a la plancha, sopa casera o pastas.',
      whyMomLovesIt: 'Las reseñas destacan siempre lo mismo: trato familiar encantador, comedor acogedor y pescado y pastas buenísimos.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Ostarija+Peglezn+Bled'
    },
    {
      city: 'bled',
      isCafe: false,
      dayLabel: 'Día 3 · Lago Bled',
      type: 'Cocina Eslovena con Encanto',
      name: 'Old Cellar Bled (Stara Klet)',
      rating: '★ 4.7',
      reviewsCount: '+1.400 reseñas',
      distance: 'Muy cerca de la orilla oriental del lago',
      mustOrder: 'Carnes tiernas estofadas, gnocchi caseros y postres alpinos.',
      whyMomLovesIt: 'Puntuación altísima (4.7★): pequeño, tranquilo, sin prisas y con atención muy detallista.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Old+Cellar+Bled+Lakeview'
    },

    // --- DÍA 4: VENECIA ---
    {
      city: 'venecia',
      isCafe: true,
      dayLabel: 'Día 4 · Venecia',
      type: 'Homenaje a Rosa · Pastelería 1886',
      name: 'Pasticceria Tonolo',
      rating: '★ 4.8',
      reviewsCount: '+4.900 reseñas',
      distance: 'Calle S. Pantalon 3764 · A 10 min de Piazzale Roma',
      mustOrder: 'Espresso o cappuccino con fritole venecianas, milhojas de crema o bignè.',
      whyMomLovesIt: 'La pastelería mejor valorada de toda Venecia (4.8★): merece parada propia tras dejar las maletas o de merienda.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Pasticceria+Tonolo+Calle+San+Pantalon+3764+Venezia',
      isTribute: true
    },
    {
      city: 'venecia',
      isCafe: false,
      dayLabel: 'Día 4 · Venecia',
      type: 'Bar Histórico de Tapas ("Bacaro" desde 1448)',
      name: 'Cantina Do Spade',
      rating: '★ 4.6',
      reviewsCount: '+4.100 reseñas',
      distance: 'A 2 min del Puente de Rialto',
      mustOrder: 'Variedad de "cicchetti" (tostas de bacalao mantecado, mozzarella crujiente y calamares).',
      whyMomLovesIt: 'Auténtico, histórico y divertidísimo para probar tapitas venecianas recién hechas sin caer en restaurantes turísticos.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Cantina+Do+Spade+Venezia'
    },
    {
      city: 'venecia',
      isCafe: false,
      dayLabel: 'Día 4 · Venecia',
      type: 'Bacaro frente al Taller de Góndolas',
      name: 'Osteria Al Squero',
      rating: '★ 4.7',
      reviewsCount: '+3.800 reseñas',
      distance: 'Frente al Squero di San Trovaso (Dorsoduro)',
      mustOrder: 'Crostini de bacalao mantecado, salmón o gorgonzola con una copa de vino o refresco.',
      whyMomLovesIt: 'Tomas el aperitivo mirando el taller histórico de madera donde siguen construyendo las góndolas a mano.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Osteria+Al+Squero+Venezia'
    },
    {
      city: 'venecia',
      isCafe: false,
      dayLabel: 'Día 4 · Venecia',
      type: 'Trattoria Veneciana Clásica (Sentados)',
      name: 'Trattoria Al Gazzettino',
      rating: '★ 4.6',
      reviewsCount: '+4.600 reseñas',
      distance: 'A mitad de camino entre Rialto y San Marcos',
      mustOrder: 'Spaghetti caseros, risotto marinero o fritura suave del Adriático.',
      whyMomLovesIt: 'Si preferís comer sentados con mantel y calefacción en pleno centro, destaca por la simpatía de los camareros y su cocina honesta.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Trattoria+Al+Gazzettino+Venezia'
    },
    {
      city: 'venecia',
      isCafe: true,
      dayLabel: 'Día 4 · Venecia',
      type: 'Tostador Artesanal de Café',
      name: 'Caffè del Doge',
      rating: '★ 4.7',
      reviewsCount: '+2.400 reseñas',
      distance: 'Escondido en una callejuela tranquila junto a Rialto',
      mustOrder: 'Cappuccino cremoso o café especial recién molido.',
      whyMomLovesIt: 'Considerado el mejor café gourmet cerca de Rialto, tranquilo y con aroma espectacular.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Caffe+del+Doge+Venezia'
    }
  ],

  // DICCIONARIO INTERACTIVO DEL CAFÉ DE TRIESTE
  coffeeGuide: [
    { want: 'Café solo (espresso)', say: 'Un nero, per favore', phon: 'un ne-ro, per fa-vo-re', note: 'En Trieste nunca dicen "un espresso"; dicen "un nero".' },
    { want: 'Cortado en vasito de cristal', say: 'Un capo in B, per favore', phon: 'un ka-po in bi, per fa-vo-re', note: '¡El clásico local! "In B" significa "in bicchiere" (en vaso).' },
    { want: 'Cortado en taza de porcelana', say: 'Un capo, per favore', phon: 'un ka-po, per fa-vo-re', note: 'Equivale al macchiato del resto de Italia.' },
    { want: 'Café con leche grande', say: 'Un caffellatte, per favore', phon: 'un kaf-fe-lat-te, per fa-vo-re', note: 'Ideal para mojar un brioche recién horneado por la mañana.' }
  ],

  // VUELOS (PRIVACIDAD PROTEGIDA: SIN LOCALIZADORES NI ASIENTOS PÚBLICOS)
  flights: [
    {
      id: 'ida',
      badge: 'Ida · Lunes 11 enero 2027',
      fromCode: 'VLC',
      fromCity: 'Valencia · 09:20',
      toCode: 'TRS',
      toCity: 'Trieste · 11:35',
      flightNumber: 'FR 617 · Ryanair',
      statusText: 'Reserva confirmada (2 plazas juntas)',
      privacyNote: 'Por seguridad, los localizadores y números de asiento van en vuestra carpeta privada / papel.',
      baggage: 'Embarque Prioritario + 2 piezas de mano por persona',
      warning: null
    },
    {
      id: 'vuelta',
      badge: 'Regreso · Jueves 14 enero 2027',
      fromCode: 'TSF',
      fromCity: 'Venecia-Treviso · 21:15',
      toCode: 'VLC',
      toCity: 'Valencia · 23:25',
      flightNumber: 'FR 7267 · Ryanair',
      statusText: 'Reserva confirmada (2 plazas juntas)',
      privacyNote: 'Por seguridad, los localizadores y números de asiento van en vuestra carpeta privada / papel.',
      baggage: 'Embarque Prioritario + 2 piezas de mano por persona',
      warning: 'Aviso para la vuelta en Treviso: revisad el segundo apellido de Javier en la tarjeta de embarque impresa antes de viajar (hay una pequeña errata en ese billete).'
    }
  ],

  // ALOJAMIENTOS (PRIVACIDAD PROTEGIDA)
  hotels: [
    {
      id: 'trieste',
      badge: 'Noche 1 · Trieste (Lun 11 → Mar 12 ene)',
      name: 'FORVM bijoux ROOMS',
      ratingBadge: '★ 4.6 Google · 8.9 en Booking',
      aboutPlace: 'Boutique rooms elegantes dentro de un edificio clásico triestino en el barrio llano del Borgo Teresiano, a 5 min a pie de la estación central, 3 min del Canal Grande y 10 min de Piazza Unità.',
      whatReviewsSay: 'Las reseñas elogian su limpieza impecable, la tranquilidad para dormir, la amplitud de la cama doble, el baño moderno con ducha y poder ir andando en llano a todas partes.',
      address: '30 Via Valdirivo, 34132 Trieste, Italia',
      phone: '+39 040 372 0893',
      statusText: 'Reserva confirmada (localizador y PIN en carpeta privada)',
      checkin: '14:00 – 21:00 (aviso automático hasta las 23:00)',
      checkout: '07:00 – 11:00',
      room: 'Habitación Doble Superior (cama doble grande y ducha, sin desayuno)',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=FORVM+bijoux+ROOMS+Via+Valdirivo+30+Trieste',
      hotelWebUrl: 'https://www.booking.com/hotel/it/forvm-bijoux-rooms.es.html',
      notes: [
        'Cómo abrir el portal: pulsad el botón de desbloqueo del portero exterior junto al nombre del hotel.',
        'Accesibilidad: hay 7 escalones antes de llegar al ascensor.',
        'Tasa turística en recepción: no aceptan efectivo, llevad tarjeta a mano.'
      ]
    },
    {
      id: 'liubliana',
      badge: 'Noches 2 y 3 · Liubliana (Mar 12 → Jue 14 ene)',
      name: 'Occidental Ljubljana ★★★★ (Barceló)',
      ratingBadge: '★ 4.6 Google · 9.0 (+1.600 reseñas)',
      aboutPlace: 'Hotel moderno de 4 estrellas de la cadena española Barceló en pleno corazón de Liubliana, a 5 min andando del Puente Triple, la Plaza Prešeren y el río, y cerca de la estación de autobuses al Lago Bled.',
      whatReviewsSay: 'Los huéspedes destacan que es moderno, silencioso, con camas comodísimas, calefacción perfecta en invierno, personal muy amable y una ubicación de 10.',
      address: 'Slovenska cesta 16, 1000 Liubliana, Eslovenia',
      phone: 'Recepción Occidental / App Barceló',
      statusText: 'Reserva confirmada (código en app de Barceló / carpeta privada)',
      checkin: 'A partir de las 14:00 – 15:00',
      checkout: 'Hasta las 12:00 del jueves 14',
      room: 'Habitación Doble Moderna (2 noches: base para Liubliana y Lago Bled)',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Occidental+Ljubljana+Slovenska+cesta+16',
      hotelWebUrl: 'https://www.barcelo.com/es-es/occidental-ljubljana/',
      notes: [
        'En recepción suelen pedir la misma tarjeta física con la que se gestionó la reserva.',
        'Llevad el código de confirmación en la app de Barceló o impreso en la carpeta privada.'
      ]
    }
  ],

  places: [
    { id: 'forvm', cityKey: 'trieste', cityLabel: 'Día 1 · Trieste', isHotel: true, citymapper: false, name: 'Hotel Trieste · FORVM bijoux ROOMS', address: 'Via Valdirivo 30, 34132 Trieste, Italia', lat: 45.6545, lon: 13.7738, query: 'FORVM+bijoux+ROOMS+Via+Valdirivo+30+Trieste' },
    { id: 'piazza', cityKey: 'trieste', cityLabel: 'Día 1 · Trieste', isHotel: false, citymapper: false, name: 'Piazza Unità d’Italia', address: 'Piazza Unità d’Italia, 34121 Trieste, Italia', lat: 45.6496, lon: 13.7681, query: 'Piazza+Unita+d+Italia+Trieste' },
    { id: 'occidental', cityKey: 'liubliana', cityLabel: 'Día 2 · Liubliana', isHotel: true, citymapper: false, name: 'Hotel Liubliana · Occidental Ljubljana', address: 'Slovenska cesta 16, 1000 Ljubljana, Slovenija', lat: 46.0504, lon: 14.5042, query: 'Occidental+Ljubljana+Slovenska+cesta+16' },
    { id: 'dragon', cityKey: 'liubliana', cityLabel: 'Día 2 · Liubliana', isHotel: false, citymapper: false, name: 'Puente de los Dragones (Zmajski most)', address: 'Zmajski most, 1000 Ljubljana, Slovenija', lat: 46.0521, lon: 14.5105, query: 'Dragon+Bridge+Ljubljana' },
    { id: 'bled', cityKey: 'bled', cityLabel: 'Día 3 · Lago Bled', isHotel: false, citymapper: false, name: 'Lago Bled (Paseo y Kavarna Park)', address: 'Cesta svobode 15, 4260 Bled, Slovenija', lat: 46.3636, lon: 14.1086, query: 'Lake+Bled+Slovenia' },
    { id: 'piazzale', cityKey: 'venecia', cityLabel: 'Día 4 · Venecia', isHotel: false, citymapper: true, name: 'Venecia · Piazzale Roma (Maletas y bus ATVO)', address: 'Piazzale Roma, 30135 Venezia, Italia', lat: 45.4385, lon: 12.3185, query: 'Piazzale+Roma+Venezia' },
    { id: 'tonolo', cityKey: 'venecia', cityLabel: 'Día 4 · Venecia', isHotel: false, citymapper: true, name: 'Venecia · Pasticceria Tonolo (Homenaje a Rosa)', address: 'Calle S. Pantalon 3764, Dorsoduro, 30123 Venezia, Italia', lat: 45.4366, lon: 12.3248, query: 'Pasticceria+Tonolo+Venezia' },
    { id: 'venecia', cityKey: 'venecia', cityLabel: 'Día 4 · Venecia', isHotel: false, citymapper: true, name: 'Venecia · Puente de Rialto', address: 'Ponte di Rialto, 30125 Venezia, Italia', lat: 45.4380, lon: 12.3359, query: 'Ponte+di+Rialto+Venezia' },
    { id: 'tsf', cityKey: 'venecia', cityLabel: 'Día 4 · Venecia', isHotel: false, citymapper: true, name: 'Aeropuerto de Venecia-Treviso (TSF)', address: 'Via Noalese 63E, 31100 Treviso, Italia', lat: 45.6509, lon: 12.1978, query: 'Treviso+Airport+TSF' }
  ],

  taxiHotels: [
    {
      cityKey: 'trieste',
      langTag: '🇮🇹 Italiano · Noche 1 (Trieste)',
      hotelName: 'FORVM bijoux ROOMS',
      localAddress: 'Via Valdirivo, 30 · 34132 Trieste, Italia',
      taxiPhrase: '«Per favore, ci porti a questo indirizzo»',
      lat: 45.6545,
      lon: 13.7738,
      citymapper: false
    },
    {
      cityKey: 'liubliana',
      langTag: '🇸🇮 Esloveno · Noches 2 y 3 (Liubliana)',
      hotelName: 'Occidental Ljubljana (Barceló)',
      localAddress: 'Slovenska cesta 16 · 1000 Ljubljana, Slovenija',
      taxiPhrase: '«Prosim, peljite nas na ta naslov»',
      lat: 46.0504,
      lon: 14.5042,
      citymapper: false
    }
  ],

  phrases: {
    it: [
      { cat: 'Básicos', es: 'Hola / Buenos días', target: 'Ciao / Buongiorno', phon: 'chao / buon-yor-no' },
      { cat: 'Básicos', es: 'Muchas gracias', target: 'Grazie mille', phon: 'grat-sie mi-le' },
      { cat: 'Hotel', es: 'Tenemos una reserva', target: 'Abbiamo una prenotazione', phon: 'ab-bia-mo u-na pre-no-ta-tsio-ne' },
      { cat: 'Hotel', es: '¿Dónde podemos dejar las maletas?', target: 'Dove possiamo lasciare i bagagli?', phon: 'do-ve pos-sia-mo la-sha-re i ba-ga-lli' },
      { cat: 'Comida', es: 'Un cortado en vasito (Trieste)', target: 'Un capo in B, per favore', phon: 'un ka-po in bi' },
      { cat: 'Comida', es: 'Unas tapitas variadas (Venecia)', target: 'Qualche cicchetto misto, per favore', phon: 'kual-ke chi-ket-to mis-to' },
      { cat: 'Comida', es: 'La cuenta, por favor', target: 'Il conto, per favore', phon: 'il kon-to per fa-vo-re' },
      { cat: 'Transporte', es: '¿El autobús al aeropuerto de Treviso?', target: 'L’autobus per l’aeroporto di Treviso?', phon: 'lau-to-bus per la-e-ro-por-to di tre-vi-so' }
    ],
    sl: [
      { cat: 'Básicos', es: 'Hola / Buenos días', target: 'Živjo / Dober dan', phon: 'yiv-yo / do-ber dan' },
      { cat: 'Básicos', es: 'Muchas gracias', target: 'Hvala lepa', phon: 'jva-la le-pa' },
      { cat: 'Hotel', es: 'Tenemos una reserva', target: 'Imamo rezervacijo', phon: 'i-ma-mo re-zer-va-tsi-yo' },
      { cat: 'Hotel', es: '¿Dónde está el ascensor?', target: 'Kje je dvigalo?', phon: 'kye ye dvi-ga-lo' },
      { cat: 'Comida', es: 'Dos pasteles Kremšnita, por favor', target: 'Dve kremšniti, prosim', phon: 'dve krem-shni-ti pro-sim' },
      { cat: 'Comida', es: 'Dos cafés, por favor', target: 'Dve kavi, prosim', phon: 'dve ka-vi pro-sim' },
      { cat: 'Comida', es: 'La cuenta, por favor', target: 'Račun, prosim', phon: 'ra-chun pro-sim' },
      { cat: 'Transporte', es: 'Dos billetes de autobús a Bled', target: 'Dve vozovnici za Bled, prosim', phon: 'dve vo-zov-ni-tsi za bled' }
    ]
  },

  emergencies: [
    { ribbon: 'Urgencias 112', number: '112', title: 'Emergencias Unión Europea', desc: 'Teléfono único gratuito para ambulancia, policía o bomberos en Italia y Eslovenia.', tel: '112' },
    { ribbon: 'Hotel Trieste', number: '+39 040 372 0893', title: 'Recepción FORVM bijoux ROOMS', desc: 'Contacto directo del alojamiento del Día 1 en Trieste (Via Valdirivo 30).', tel: '+390403720893' },
    { ribbon: 'Consulado Italia', number: '+39 06 684 0401', title: 'Embajada de España en Italia', desc: 'Asistencia consular en Trieste (Día 1) y Venecia / Treviso (Día 4).', tel: '+39066840401' },
    { ribbon: 'Embajada Eslovenia', number: '+386 1 420 2330', title: 'Embajada de España en Liubliana', desc: 'Trnovski pristan 24, Liubliana. Asistencia consular para los Días 2 y 3.', tel: '+38614202330' },
    { ribbon: 'Asistencia médica', number: 'TSE física', title: 'Tarjeta Sanitaria Europea', desc: 'Llevad la TSE física en la cartera para atención médica pública inmediata en ambos países.', tel: '' },
    { ribbon: 'Consigna Venecia', number: 'Piazzale Roma', title: 'Guardar maletas el Día 4', desc: 'En Piazzale Roma (donde os deja el bus de Liubliana y de donde sale el bus ATVO de 45 min a Treviso) hay consignas vigiladas (Kipoint / Stow Your Bags).', tel: '' }
  ]
};
