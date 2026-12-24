const TRIP_DATA = {
  // RESUMEN DE LOS 4 DÍAS (CON ESTADO CLARO: YA PAGADO / PAGAR ALLÍ / LLEVAR)
  daysOverview: [
    {
      dayKey: 'trieste',
      dayNum: 'Día 1 · Lun 11 ene',
      place: 'Trieste (Italia)',
      summary: 'Antiguo gran puerto del Imperio Austrohúngaro frente al Adriático: elegante, completamente llano, sin agobios turísticos y capital histórica del café en Italia.',
      paid: 'Vuelo ida Valencia–Trieste (prioridad + 2 maletas de mano cada uno) y 1 noche en FORVM bijoux ROOMS.',
      payThere: 'Tren aeropuerto → Trieste Centrale (~5 €/pers.), cafés, comidas y tasa turística del hotel (solo tarjeta).',
      carry: 'DNI o Pasaporte, Tarjeta Sanitaria Europea, tarjeta bancaria física y vuestra carpeta privada con los billetes.'
    },
    {
      dayKey: 'liubliana',
      dayNum: 'Día 2 · Mar 12 ene',
      place: 'Liubliana (Eslovenia)',
      summary: 'Una de las capitales más cómodas y seguras de Europa: centro 100% peatonal junto a un río esmeralda, puentes modernistas, cafés calentitos y castillo con funicular de cristal.',
      paid: 'Noche en Occidental Ljubljana 4★ (cadena Barceló).',
      payThere: 'Autobús Trieste → Liubliana (~10–15 €/pers.), funicular del Castillo (opcional), comidas y tasa turística.',
      carry: 'DNI o Pasaporte (cruce a Eslovenia), la misma tarjeta física usada en la reserva del hotel, abrigo y calzado cómodo.'
    },
    {
      dayKey: 'bled',
      dayNum: 'Día 3 · Mié 13 ene',
      place: 'Lago Bled (Alpes Eslovenos)',
      summary: 'A 50 minutos de Liubliana: lago glaciar con isla en el centro, barcas de madera Pletna, castillo sobre la roca y los Alpes nevados detrás.',
      paid: 'Segunda noche en Occidental Ljubljana 4★.',
      payThere: 'Bus ida y vuelta Liubliana ↔ Bled (~12 €/pers.) o excursión guiada, barca Pletna (opcional), comidas y tarta Kremšnita.',
      carry: 'Abrigo térmico, guantes, gorro, calzado aislado de la humedad, tarjeta bancaria y algo de efectivo.'
    },
    {
      dayKey: 'venecia',
      dayNum: 'Día 4 · Jue 14 ene',
      place: 'Venecia y vuelo por Treviso',
      summary: 'Día completo en Venecia tranquila de enero, con Homenaje a Rosa en Pasticceria Tonolo, paseo por el Gran Canal y bus directo de 45 min al aeropuerto de Treviso.',
      paid: 'Vuelo regreso Venecia-Treviso → Valencia (prioridad + 2 maletas de mano cada uno).',
      payThere: 'Bus Liubliana → Venecia (si se compra aparte), consigna de maletas (~7–10 €/maleta), Vaporetto nº 1 (~9,50 €/viaje), comidas/Tonolo y bus ATVO a Treviso (~12 €/pers.).',
      carry: 'DNI o Pasaporte, tarjeta bancaria, billete de regreso en papel/privado (revisar nota del apellido de Javier) y móvil cargado.'
    }
  ],

  // BLOQUE PROPIO DEL DÍA 4: HOMENAJE A ROSA (TONOLO)
  tonoloTribute: {
    badge: 'Parada especial del Día 4',
    title: 'Homenaje a Rosa · Pasticceria Tonolo',
    rating: '★ 4.8 · +4.900 reseñas en Google',
    intro: 'Si hay una parada pensada especialmente para Rosa, es esta pastelería artesanal de 1886 en el barrio tranquilo de Dorsoduro: la mejor valorada de toda Venecia por los propios venecianos.',
    whatToOrder: 'Un espresso o cappuccino acompañado de fritole venecianas recién hechas (enero es plena temporada), milhojas de crema (millefoglie) o bignè de crema y pistacho.',
    address: 'Calle S. Pantalon, 3764, Dorsoduro, 30123 Venezia (a solo 10 min andando desde Piazzale Roma)',
    recommendedTime: '12:20 – 13:15 (nada más dejar las maletas en Piazzale Roma) o a las 16:30 de merienda tranquila antes de recoger el equipaje.',
    note: 'Consejo: es una barra veneciana clásica con muchísimo encanto; el jueves 14 de enero abre con normalidad (solo cierran los lunes).',
    reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Pasticceria+Tonolo+Calle+San+Pantalon+3764+Venezia',
    mapPlaceId: 'tonolo'
  },

  // DÍA 4 CON RELOJ: LÍNEA DE TIEMPO ÚNICA + PLAN B
  day4Timeline: [
    {
      time: '08:00 – 08:30',
      label: 'Salir del hotel en Liubliana',
      detail: 'Desayuno tranquilo, check-out en Occidental Ljubljana y paseo de 10 min (o taxi de 5 min) hasta la estación central de autobuses.',
      highlight: 'normal'
    },
    {
      time: '09:00 – 11:45',
      label: 'Autobús Liubliana → Venecia (Piazzale Roma)',
      detail: 'Trayecto directo de unas 2 h 45 min (FlixBus o GoOpti). Os deja justo en Piazzale Roma, la puerta de entrada a Venecia.',
      highlight: 'normal'
    },
    {
      time: '12:00',
      label: 'Dejar las maletas en consigna',
      detail: 'En el mismo Piazzale Roma (Kipoint o Stow Your Bags). Así paseáis por Venecia sin cargar peso.',
      highlight: 'normal'
    },
    {
      time: '12:20 – 13:15',
      label: 'Homenaje a Rosa en Pasticceria Tonolo',
      detail: 'A 10 min andando desde Piazzale Roma (Calle S. Pantalon, 3764). Café, fritole venecianas y milhojas en la pastelería 4.8★.',
      highlight: 'special'
    },
    {
      time: '13:30 – 17:00',
      label: 'Gran Canal, Rialto, San Marcos y cicchetti',
      detail: 'Subid al barco Vaporetto Línea 1 por todo el Gran Canal. Paseo sin prisas y tapitas en Cantina Do Spade u Osteria Al Squero.',
      highlight: 'normal'
    },
    {
      time: '17:30 · Hora límite',
      label: 'Volver a Piazzale Roma y recoger maletas',
      detail: 'Regresad con calma a Piazzale Roma antes de las 17:30 para recoger las maletas y situaros en la dársena del bus al aeropuerto.',
      highlight: 'critical'
    },
    {
      time: '18:00 · Último bus cómodo',
      label: 'Autobús directo ATVO hacia Treviso (TSF)',
      detail: 'Sale desde Piazzale Roma y tarda 45–50 min (llegada ~18:50 al aeropuerto). Margen máximo absoluto de salida: 18:30.',
      highlight: 'critical'
    },
    {
      time: '21:15 · Vuelo',
      label: 'Vuelo Venecia-Treviso (TSF) → Valencia',
      detail: 'Vuelo FR7267 con Embarque Prioritario y 2 piezas de mano. Aterrizaje en Valencia a las 23:25.',
      highlight: 'flight'
    }
  ],

  day4PlanB: [
    {
      title: 'Si perdéis el bus de la mañana (Liubliana → Venecia)',
      text: 'No pasa nada: consultad el siguiente FlixBus en la misma estación o reservad un traslado puerta a puerta con GoOpti. Si se hace tarde, GoOpti os puede llevar directamente desde Liubliana hasta el aeropuerto de Treviso sin necesidad de entrar en Venecia.'
    },
    {
      title: 'Si perdéis el bus ATVO en Venecia (hacia el aeropuerto de Treviso)',
      text: 'Tenéis 3 salidas rápidas: (1) Siguiente bus ATVO o Barzi desde el mismo Piazzale Roma (salen cada 30–40 min). (2) Tren desde la estación Venezia Santa Lucia (a 5 min cruzando el puente) hasta Treviso Centrale (~30 min, salen cada 15–20 min) y allí taxi de 10 min al aeropuerto. (3) Taxi oficial directo desde Piazzale Roma al aeropuerto de Treviso (~35–40 min, unos 75–90 €): la opción salvavidas si vais justos de tiempo.'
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
      desc: 'El tercer día hacéis una escapada facilísima desde Liubliana (50 min) al Lago Bled. Podéis pasear en llano por la orilla, cruzar a la isla en una barca tradicional techada ("Pletna") y admirar el castillo en la roca.',
      sticker: 'Excursión estrella del Día 3',
      image: 'assets/lago-bled.jpg',
      walkTime: '50 min desde Liubliana (bus directo o tour)',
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
      sticker: 'Bus directo a Treviso en 45 min',
      image: 'assets/venecia-canal.jpg',
      walkTime: 'Consigna en Piazzale Roma + Vaporetto Línea 1',
      bestMoment: 'Mediodía por Tonolo, Rialto y San Marcos; a las 17:30 volver a Piazzale Roma.',
      audioguide: 'Terminar el viaje paseando por Venecia en enero es un privilegio: sin calor y con mucha menos gente. La mejor forma de disfrutarla sin cansarse es subir al barco Vaporetto línea uno en Piazzale Roma, que recorre despacio todo el Gran Canal como un crucero frente a decenas de palacios góticos hasta San Marcos.',
      tips: 'Desde Piazzale Roma salen los autobuses directos ATVO cada 30–40 minutos hacia el Aeropuerto de Treviso (TSF).',
      mapPlaceId: 'venecia'
    }
  ],

  // BARES, CAFETERÍAS Y RESTAURANTES CON MEJORES RESEÑAS
  gastronomy: [
    // --- DÍA 1: TRIESTE ---
    {
      city: 'trieste',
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
      dayLabel: 'Día 4 · Venecia',
      type: 'Homenaje a Rosa · Pastelería 1886',
      name: 'Pasticceria Tonolo',
      rating: '★ 4.8',
      reviewsCount: '+4.900 reseñas',
      distance: 'Calle S. Pantalon 3764 · A 10 min de Piazzale Roma',
      mustOrder: 'Espresso o cappuccino con fritole venecianas, milhojas de crema o bignè.',
      whyMomLovesIt: 'La pastelería mejor valorada de toda Venecia (4.8★): merece parada propia a las 12:20 nada más dejar las maletas o a las 16:30 de merienda.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Pasticceria+Tonolo+Calle+San+Pantalon+3764+Venezia',
      isTribute: true
    },
    {
      city: 'venecia',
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

  // ALOJAMIENTOS (PRIVACIDAD PROTEGIDA: SIN LOCALIZADORES NI PIN PÚBLICOS)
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

  // ITINERARIO DE LOS 4 DÍAS (CON ESTADO YA PAGADO / PAGAR ALLÍ / LLEVAR EN CADA DÍA)
  mainMissions: [
    {
      id: 'm1',
      dayKey: 'trieste',
      day: 'Día 1 · Lunes 11 ene (Mañana)',
      stampText: 'Hola Trieste',
      title: 'Vuelo a Trieste y llegada al Borgo Teresiano',
      desc: 'Salida de Valencia a las 09:20 (vuelo FR 617) y aterrizaje en Trieste a las 11:35. Tren directo desde la terminal del aeropuerto hasta Trieste Centrale (~30 min) y paseo de 5 min hasta FORVM bijoux ROOMS.',
      tip: 'Si llegáis antes de las 14:00, podéis comer en Buffet da Pepi o tomar un "Capo in B" en Caffè San Marco.',
      showDaySummary: true
    },
    {
      id: 'm2',
      dayKey: 'trieste',
      day: 'Día 1 · Lunes 11 ene (Tarde)',
      stampText: 'Tarde Adriática',
      title: 'Canal Grande, Piazza Unità d’Italia y Molo Audace',
      desc: 'Check-in en FORVM bijoux ROOMS (pulsando el botón exterior del portero). Paseo llano por el Canal Grande, estatua de James Joyce, atardecer frente al mar en Piazza Unità y cena en Hostaria Malcanton o Siora Rosa.',
      tip: 'Llevad tarjeta para el registro municipal del hotel (no aceptan efectivo) y tened en cuenta los 7 escalones antes del ascensor.',
      showDaySummary: false
    },
    {
      id: 'm3',
      dayKey: 'liubliana',
      day: 'Día 2 · Martes 12 ene',
      stampText: 'Capital del Dragón',
      title: 'Salto a Liubliana: Puentes, Dragones y Castillo',
      desc: 'Desayuno en una cafetería histórica de Trieste, salida antes de las 11:00 y autobús directo a Liubliana (~1 h 30 m). Check-in en Occidental Ljubljana y paseo peatonal por el Puente Triple, Puente de los Dragones, funicular al Castillo y merienda en Cacao.',
      tip: 'Para cenar sin alejaros nada del hotel, Slovenska Hiša - Figovec está a solo 2 minutos andando.',
      showDaySummary: true
    },
    {
      id: 'm4',
      dayKey: 'bled',
      day: 'Día 3 · Miércoles 13 ene',
      stampText: 'Magia en Lago Bled',
      title: 'Excursión al Lago Bled y los Alpes',
      desc: 'Autobús directo desde la estación central de Liubliana (o excursión guiada) hasta el Lago Bled (~50 min). Paseo junto al agua esmeralda, barca Pletna a la isla, vistas del Castillo y tarta Kremšnita original en Kavarna Park. Regreso a dormir a Liubliana.',
      tip: 'Para comer junto al lago con trato familiar y excelentes reseñas: Oštarija Peglez’n o Old Cellar Bled.',
      showDaySummary: true
    },
    {
      id: 'm5',
      dayKey: 'venecia',
      day: 'Día 4 · Jueves 14 ene (Día completo)',
      stampText: 'Venecia y regreso',
      title: 'Día 4 con reloj: Venecia, Tonolo y vuelta por Treviso',
      desc: 'Es el día con más conexiones, así que aquí debajo tenéis los horarios paso a paso, el Homenaje a Rosa en Tonolo y un Plan B por si perdéis algún autobús.',
      tip: 'Seguid el reloj de abajo sin agobios: llegando a Piazzale Roma a las 17:30 tendréis margen de sobra para recoger maletas y subir al bus de las 18:00.',
      showDaySummary: true,
      isDay4Special: true
    }
  ],

  places: [
    { id: 'forvm', name: 'Día 1 · Hotel Trieste', address: '30 Via Valdirivo, 34132 Trieste, Italia', lat: 45.6545, lon: 13.7738, query: 'FORVM+bijoux+ROOMS+Via+Valdirivo+30+Trieste' },
    { id: 'piazza', name: 'Día 1 · Piazza Unità', address: 'Piazza Unità d’Italia, Trieste, Italia', lat: 45.6496, lon: 13.7681, query: 'Piazza+Unita+d+Italia+Trieste' },
    { id: 'occidental', name: 'Día 2 · Hotel Liubliana', address: 'Slovenska cesta 16, 1000 Ljubljana, Eslovenia', lat: 46.0504, lon: 14.5042, query: 'Occidental+Ljubljana+Slovenska+cesta+16' },
    { id: 'dragon', name: 'Día 2 · Puente Dragones', address: 'Zmajski most, 1000 Ljubljana, Eslovenia', lat: 46.0521, lon: 14.5105, query: 'Dragon+Bridge+Ljubljana' },
    { id: 'bled', name: 'Día 3 · Lago Bled', address: 'Cesta svobode 15, 4260 Bled, Eslovenia', lat: 46.3636, lon: 14.1086, query: 'Lake+Bled+Slovenia' },
    { id: 'piazzale', name: 'Día 4 · Piazzale Roma (Maletas/Bus)', address: 'Piazzale Roma, 30135 Venezia, Italia', lat: 45.4385, lon: 12.3185, query: 'Piazzale+Roma+Venezia' },
    { id: 'tonolo', name: 'Día 4 · Pasticceria Tonolo', address: 'Calle S. Pantalon 3764, Dorsoduro, 30123 Venezia, Italia', lat: 45.4366, lon: 12.3248, query: 'Pasticceria+Tonolo+Venezia' },
    { id: 'venecia', name: 'Día 4 · Venecia (Rialto)', address: 'Ponte di Rialto, 30125 Venezia, Italia', lat: 45.4380, lon: 12.3359, query: 'Ponte+di+Rialto+Venezia' },
    { id: 'tsf', name: 'Día 4 · Aeropuerto Treviso (TSF)', address: 'Via Noalese 63E, 31100 Treviso, Italia', lat: 45.6509, lon: 12.1978, query: 'Treviso+Airport+TSF' }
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

  civitatis: [
    { city: 'Día 1 · Trieste', title: 'Free Tour y Visitas en Trieste', desc: 'Historia austrohúngara, Piazza Unità d’Italia, el Teatro Romano y el Canal Grande en español.', url: 'https://www.civitatis.com/es/trieste/' },
    { city: 'Día 2 · Liubliana', title: 'Free Tour por Liubliana en Español', desc: 'Paseo llano y ameno por el Puente Triple, el Mercado Central y el Puente de los Dragones.', url: 'https://www.civitatis.com/es/liubliana/' },
    { city: 'Día 3 · Lago Bled', title: 'Excursión al Lago Bled desde Liubliana', desc: 'Ideal para el Día 3 si preferís que os lleven y os traigan en español sin mirar horarios de autobús.', url: 'https://www.civitatis.com/es/liubliana/excursion-lago-bled/' },
    { city: 'Día 4 · Venecia', title: 'Paseos y Actividades en Venecia', desc: 'Tours por San Marcos y Rialto, paseo en góndola o traslado directo al aeropuerto de Treviso.', url: 'https://www.civitatis.com/es/venecia/' }
  ],

  emergencies: [
    { ribbon: 'Urgencias 112', number: '112', title: 'Emergencias Unión Europea', desc: 'Teléfono único gratuito para ambulancia, policía o bomberos en Italia y Eslovenia.', tel: '112' },
    { ribbon: 'Hotel Trieste', number: '+39 040 372 0893', title: 'Recepción FORVM bijoux ROOMS', desc: 'Contacto directo del alojamiento del Día 1 en Trieste (Via Valdirivo 30).', tel: '+390403720893' },
    { ribbon: 'Consulado Italia', number: '+39 06 684 0401', title: 'Embajada de España en Italia', desc: 'Asistencia consular en Trieste (Día 1) y Venecia / Treviso (Día 4).', tel: '+39066840401' },
    { ribbon: 'Embajada Eslovenia', number: '+386 1 420 2330', title: 'Embajada de España en Liubliana', desc: 'Trnovski pristan 24, Liubliana. Asistencia consular para los Días 2 y 3.', tel: '+38614202330' },
    { ribbon: 'Asistencia médica', number: 'TSE física', title: 'Tarjeta Sanitaria Europea', desc: 'Llevad la TSE física en la cartera para atención médica pública inmediata en ambos países.', tel: '' },
    { ribbon: 'Consigna Venecia', number: 'Piazzale Roma', title: 'Guardar maletas el Día 4', desc: 'En Piazzale Roma (donde os deja el bus de Liubliana y de donde sale el bus ATVO a Treviso) hay consignas vigiladas (Kipoint / Stow Your Bags).', tel: '' }
  ]
};
