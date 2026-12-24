const TRIP_DATA = {
  // RESUMEN EXPLICATIVO DE LOS 4 LUGARES (PARA ENTENDER CADA DÍA DE UN VISTAZO)
  daysOverview: [
    {
      dayNum: 'Día 1 · Lun 11 Ene',
      place: 'Trieste (Italia)',
      theme: 'theme-sand',
      pill: 'bg-pink',
      summary: 'Antiguo gran puerto del Imperio Austrohúngaro: parece un pedazo de Viena colocado frente al mar Adriático. Es una ciudad señorial, completamente llana, sin agobios turísticos y considerada la capital histórica del café en Italia.'
    },
    {
      dayNum: 'Día 2 · Mar 12 Ene',
      place: 'Liubliana (Eslovenia)',
      theme: 'theme-pink',
      pill: 'bg-sand',
      summary: 'Una de las capitales más bonitas, seguras y cómodas de Europa. Su casco antiguo es 100% peatonal y gira alrededor de un río color esmeralda cruzado por puentes modernistas, cafés climatizados y un castillo con funicular de cristal.'
    },
    {
      dayNum: 'Día 3 · Mié 13 Ene',
      place: 'Lago Bled (Alpes Eslovenos)',
      theme: 'theme-green',
      pill: 'bg-mustard',
      summary: 'A solo 50 minutos de Liubliana os espera una postal alpina inolvidable: un lago glaciar con una pequeña isla en el centro, barcas tradicionales de madera, un castillo medieval sobre el acantilado y los Alpes nevados detrás.'
    },
    {
      dayNum: 'Día 4 · Jue 14 Ene',
      place: 'Venecia y regreso por Treviso',
      theme: 'theme-sand',
      pill: 'bg-mustard',
      summary: 'Como el vuelo sale a las 21:15 desde Venecia-Treviso, tenéis el día entero para pasear por Venecia en enero (tranquila y mágica), dejando las maletas en consigna en Piazzale Roma antes de tomar el autobús directo de 45 min al aeropuerto.'
    }
  ],

  // LÁMINAS VISUALES Y AUDIOGUÍAS DE LOS 4 DESTINOS
  articles: [
    {
      dayKey: 'trieste',
      num: '1.',
      ribbon: 'día 1 · trieste',
      city: 'Piazza Unità y Molo Audace',
      kicker: 'LA MAYOR PLAZA ABIERTA AL MAR DE EUROPA',
      title: 'Palacios imperiales frente al mar Adriático',
      desc: 'Rodeada por tres lados de palacios neoclásicos dignos de Viena y abierta de par en par al mar en su cuarto lado. Justo enfrente nace el Molo Audace, una pasarela de piedra de 246 metros que se adentra sobre el agua.',
      sticker: 'A 10 min en llano del hotel',
      image: 'assets/trieste-piazza.jpg',
      walkTime: '10 min andando sin ninguna cuesta',
      bestMoment: 'Al atardecer, cuando se encienden las luces azules del suelo y las fachadas.',
      audioguide: 'Estáis en Piazza Unità d’Italia, el salón principal de Trieste. Cuando Trieste era la salida al mar de Viena, levantaron estos palacios monumentales mirando al Adriático. Os recomendamos caminar despacio hasta el final del muelle Molo Audace para contemplar toda la ciudad iluminada desde el mar.',
      tips: 'Detrás de la plaza está el antiguo Teatro Romano del siglo I, que se ve perfectamente desde la propia calle sin necesidad de hacer colas.',
      mapPlaceId: 'piazza'
    },
    {
      dayKey: 'trieste',
      num: '2.',
      ribbon: 'día 1 · barrio hotel',
      city: 'Canal Grande y Borgo Teresiano',
      kicker: 'VUESTRO BARRIO EN TRIESTE',
      title: 'Barcas en plena ciudad y cafés literarios de 1914',
      desc: 'Vuestro alojamiento está en el Borgo Teresiano, un barrio elegante de calles rectas y llanas trazado en el siglo XVIII alrededor de un canal navegable presidido por la iglesia de Sant’Antonio.',
      sticker: 'A 3 min de vuestra habitación',
      image: 'assets/trieste-canal.jpg',
      walkTime: '3 min andando de FORVM bijoux ROOMS',
      bestMoment: 'Por la mañana o a primera hora de la tarde, cruzando el puente de James Joyce.',
      audioguide: 'El Canal Grande de Trieste es el corazón del Borgo Teresiano, vuestro barrio. En el puente Rojo os encontraréis cara a cara con la estatua de bronce del escritor James Joyce. A pocas manzanas os espera el histórico Caffè San Marco, con mesas de mármol y aroma a café recién tostado.',
      tips: 'Zona comodísima para cenar la primera noche cerca del hotel sin tener que caminar lejos.',
      mapPlaceId: 'forvm'
    },
    {
      dayKey: 'liubliana',
      num: '3.',
      ribbon: 'día 2 · liubliana',
      city: 'Puente Triple y Río Ljubljanica',
      kicker: 'UN CASCO HISTÓRICO LIBRE DE COCHES',
      title: 'Tres puentes en abanico y fachadas barrocas color pastel',
      desc: 'El Puente Triple une la Plaza Prešeren (con su inconfundible iglesia rosa franciscana) con las callejuelas medievales al pie de la colina. Todo el centro es peatonal, llano y lleno de vida.',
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
      ribbon: 'día 2 · dragones',
      city: 'Puente de los Dragones y Castillo',
      kicker: 'EL EMBLEMA DE LA CAPITAL ESLOVENA',
      title: 'Cuatro dragones modernistas y un funicular panorámico',
      desc: 'Cuatro esculturas de cobre verde vigilan desde 1901 el puente más famoso de Liubliana, junto a las columnatas del Mercado Central y la estación del funicular acristalado que sube al Castillo.',
      sticker: 'Funicular al Castillo en 60 seg',
      image: 'assets/liubliana-dragon.jpg',
      walkTime: '10 min andando desde el hotel',
      bestMoment: 'A mediodía, para subir al Castillo con buena luz sobre las montañas.',
      audioguide: 'Cuenta la leyenda que el héroe griego Jasón venció a un dragón en las marismas de Liubliana, y por eso el dragón es el protector de la ciudad. A dos minutos de este puente tenéis el funicular de cristal en la plaza Krekov, que os deja dentro del Castillo sin subir una sola cuesta.',
      tips: 'En el Mercado Central (justo entre ambos puentes) hay puestos de artesanía local, miel eslovena y quesos alpinos.',
      mapPlaceId: 'dragon'
    },
    {
      dayKey: 'bled',
      num: '5.',
      ribbon: 'día 3 · lago bled',
      city: 'Isla de Bled y Castillo Alpino',
      kicker: 'LA JOYA DE LOS ALPES JULIANOS',
      title: 'Una isla de cuento en aguas esmeralda rodeada de cumbres nevadas',
      desc: 'El tercer día hacéis una escapada facilísima desde Liubliana (50 min) al Lago Bled. Podéis pasear en llano por la orilla, cruzar a la isla en una barca tradicional techada ("Pletna") y admirar el castillo colgado en la roca.',
      sticker: 'Excursión estrella del Día 3',
      image: 'assets/lago-bled.jpg',
      walkTime: '50 min desde Liubliana (bus directo o tour)',
      bestMoment: 'De 10:00 a 16:00 para aprovechar toda la luz invernal sobre los Alpes.',
      audioguide: 'Bienvenidos al Lago Bled, el paisaje más fotografiado de Eslovenia. Sus barcas de madera llamadas Pletna son conducidas de pie por remeros cuyo oficio pasa de padres a hijos desde el siglo dieciocho. En la isla hay una iglesia barroca con una campana de los deseos que tradición manda hacer sonar.',
      tips: 'Justo frente al paseo del lago está Kavarna Park, donde en 1953 se creó la auténtica tarta Kremšnita de Bled: parada obligatoria antes de volver a Liubliana.',
      mapPlaceId: 'bled'
    },
    {
      dayKey: 'venecia',
      num: '6.',
      ribbon: 'día 4 · venecia',
      city: 'Gran Canal, Rialto y San Marcos',
      kicker: 'BROCHE DE ORO ANTES DE VOLAR',
      title: 'Un día en Venecia sin multitudes y tapeo de "cicchetti"',
      desc: 'En enero Venecia recupera su encanto tranquilo. Al llegar desde Liubliana a Piazzale Roma, dejáis el equipaje en consigna, tomáis el Vaporetto nº 1 por todo el Gran Canal bajo el Puente de Rialto hasta San Marcos y tapeáis en un bacaro.',
      sticker: 'Bus directo a Treviso en 45 min',
      image: 'assets/venecia-canal.jpg',
      walkTime: 'Consigna en Piazzale Roma + Vaporetto Línea 1',
      bestMoment: 'Mediodía por Rialto y San Marcos; sobre las 17:30 bus hacia Treviso (TSF).',
      audioguide: 'Terminar el viaje paseando por Venecia en enero es un privilegio: sin calor y con mucha menos gente. La mejor forma de disfrutarla sin cansarse es subir al barco Vaporetto línea uno en Piazzale Roma, que recorre despacio todo el Gran Canal como un crucero frente a decenas de palacios góticos hasta San Marcos.',
      tips: 'Desde Piazzale Roma (donde recogéis las maletas) salen los autobuses directos ATVO cada poco tiempo hacia el Aeropuerto de Treviso (TSF) sincronizados con los vuelos Ryanair.',
      mapPlaceId: 'venecia'
    }
  ],

  // ESPECIAL PARA MAMÁ: BARES, CAFETERÍAS Y RESTAURANTES CON MEJORES RESEÑAS Y ENLACES DIRECTOS
  gastronomy: [
    // --- DÍA 1: TRIESTE ---
    {
      city: 'trieste',
      dayLabel: 'Día 1 · Trieste',
      type: 'Cafetería Histórica (1914)',
      name: 'Caffè San Marco',
      rating: '★ 4.6',
      reviewsCount: '+5.400 reseñas',
      distance: 'A 7 min en llano de vuestro hotel',
      mustOrder: 'Un "Capo in B" (cortado en vasito) y strudel de manzana templado.',
      whyMomLovesIt: 'Techos altísimos, mesas de mármol, madera noble, librería integrada y camareros clásicos muy amables. Uno de los cafés históricos más bonitos de toda Europa.',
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
      whyMomLovesIt: 'Abierto desde 1839 en el edificio más señorial de Piazza Unità. Sentarse dentro o en su terraza viendo el mar Adriático es toda una experiencia.',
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
      whyMomLovesIt: 'Toda una institución familiar triestina con miles de reseñas excelentes: raciones tiernas, servicio rapidísimo y ambiente súper auténtico.',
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
      mustOrder: 'Sopa caliente Jota, gnocchi caseros de ciruela o platos de cuchara.',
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
      distance: '¡A solo 2 min andando de vuestro hotel Occidental!',
      mustOrder: 'Sopa caliente alpina, estofado tierno y postre Štruklji de nueces o requesón.',
      whyMomLovesIt: 'Al lado mismo del hotel (ideal si llegáis cansados o hace frío), comedor precioso en madera clara y reseñas brillantes sobre su cocina tradicional cuidada.',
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
      whyMomLovesIt: 'Es uno de los restaurantes favoritos en las reseñas de Liubliana: decoración romántica estilo bistró antiguo, servicio impecable y platos deliciosos.',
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
      whyMomLovesIt: 'Vitrinas llenas de tartas espectaculares, salón interior cálido y terraza acristalada con estufas mirando a la iglesia rosa y al río.',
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
      whyMomLovesIt: 'Local pintoresco de madera con camareros vestidos con traje regional y platos súper reconfortantes para enero.',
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
      whyMomLovesIt: 'Las reseñas destacan siempre lo mismo: trato familiar encantador, comedor súper acogedor y pescado y pastas buenísimos.',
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
      type: 'La Pastelería Mejor Valorada de Venecia',
      name: 'Pasticceria Tonolo',
      rating: '★ 4.8',
      reviewsCount: '+4.900 reseñas',
      distance: 'A 10 min agradables de Piazzale Roma (Dorsoduro)',
      mustOrder: 'Un espresso con fritole venecianas, milhojas de crema o bignè.',
      whyMomLovesIt: 'Un impresionante 4.8★ con casi 5.000 reseñas: es donde desayunan y meriendan los propios venecianos desde hace décadas.',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Pasticceria+Tonolo+Venezia'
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
      whyMomLovesIt: 'Auténtico, histórico y divertidísimo para probar varias tapitas venecianas recién hechas sin caer en restaurantes turísticos.',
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
      whyMomLovesIt: 'Tomas el aperitivo mirando por la ventana o desde el muelle el taller histórico de madera donde siguen construyendo las góndolas a mano.',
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
      whyMomLovesIt: 'Si preferís comer sentados con mantel y calefacción en pleno centro, sus más de 4.600 reseñas destacan la simpatía de los camareros y su cocina honesta.',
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
    { want: 'Quiero un café solo (espresso)', say: 'Un nero, per favore', phon: 'un ne-ro, per fa-vo-re', note: 'En Trieste nunca dicen "un espresso"; dicen "un nero".' },
    { want: 'Quiero un cortado en vasito de cristal', say: 'Un capo in B, per favore', phon: 'un ka-po in bi, per fa-vo-re', note: '¡El clásico local! "In B" significa "in bicchiere" (en vaso).' },
    { want: 'Quiero un cortado en taza de porcelana', say: 'Un capo, per favore', phon: 'un ka-po, per fa-vo-re', note: 'Equivale al macchiato del resto de Italia.' },
    { want: 'Quiero un café con leche grande', say: 'Un caffellatte, per favore', phon: 'un kaf-fe-lat-te, per fa-vo-re', note: 'Ideal para mojar un brioche recién horneado por la mañana.' }
  ],

  // MALETA INTERACTIVA DE INVIERNO
  packingList: [
    { id: 'p1', icon: '🧥', label: 'Abrigo térmico y bufanda (0°C – 6°C)' },
    { id: 'p2', icon: '🧤', label: 'Guantes y gorro (especialmente para el Lago Bled)' },
    { id: 'p3', icon: '🥾', label: 'Calzado cómodo que aísle del frío/humedad' },
    { id: 'p4', icon: '🪪', label: 'DNI o Pasaporte en vigor de ambos' },
    { id: 'p5', icon: '🏥', label: 'Tarjeta Sanitaria Europea (TSE) física' },
    { id: 'p6', icon: '💳', label: 'Tarjeta bancaria física (necesaria en hoteles)' }
  ],

  // VUELOS (CERO PRECIOS / EDICIÓN REGALO)
  flights: [
    {
      id: 'ida',
      badge: 'IDA · LUNES 11 ENERO 2027',
      fromCode: 'VLC',
      fromCity: 'Valencia · 09:20',
      toCode: 'TRS',
      toCity: 'Trieste · 11:35',
      flightNumber: 'FR 617 · Ryanair',
      bookingRef: 'IVL2GL',
      passengers: [
        'Francisco Javier Roig Panach — Asiento 23E',
        'Rosa María López Saez — Asiento 23F'
      ],
      baggage: 'Embarque Prioritario + 2 piezas de mano por persona',
      warning: null
    },
    {
      id: 'vuelta',
      badge: 'REGRESO · JUEVES 14 ENERO 2027',
      fromCode: 'TSF',
      fromCity: 'Venecia-Treviso · 21:15',
      toCode: 'VLC',
      toCity: 'Valencia · 23:25',
      flightNumber: 'FR7267 · Ryanair',
      bookingRef: 'TZM3GI',
      passengers: [
        'Francisco Javier Roig López — Asiento 23E ⚠️',
        'Rosa María Lopez Saez — Asiento 23F'
      ],
      baggage: 'Embarque Prioritario + 2 piezas de mano por persona',
      warning: 'Nota en el billete de papá: aparece "Francisco Javier Roig López" (error en el segundo apellido en lugar de Roig Panach). Tenedlo presente en el aeropuerto de Treviso.'
    }
  ],

  // ALOJAMIENTOS AMPLIADOS CON RESUMEN DE RESEÑAS Y ENLACES PARA MAMÁ (CERO PRECIOS)
  hotels: [
    {
      id: 'trieste',
      badge: 'NOCHE 1 · TRIESTE (LUN 11 → MAR 12 ENE)',
      name: 'FORVM bijoux ROOMS',
      ratingBadge: '★ 4.6 Google · 8.9 Fabuloso en Booking',
      aboutPlace: 'Boutique rooms elegantes dentro de un edificio clásico triestino en el barrio llano del Borgo Teresiano, a solo 5 minutos a pie de la estación central, a 3 minutos del Canal Grande y a 10 minutos de Piazza Unità d’Italia.',
      whatReviewsSay: 'Las reseñas elogian su limpieza impecable, la tranquilidad para dormir, la amplitud de la cama doble, el baño moderno con ducha y poder ir andando en llano a todos los monumentos y cafés históricos.',
      address: '30 Via Valdirivo, 34132 Trieste, Italia',
      phone: '+39 040 372 0893',
      bookingRef: '6387190112 (Booking · PIN en correo)',
      checkin: '14:00 – 21:00 (aviso automático hasta las 23:00)',
      checkout: '07:00 – 11:00',
      room: 'Habitación Doble Superior (1 cama doble grande confirmada y ducha, sin desayuno)',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=FORVM+bijoux+ROOMS+Via+Valdirivo+30+Trieste',
      hotelWebUrl: 'https://www.booking.com/hotel/it/forvm-bijoux-rooms.es.html',
      notes: [
        'Cómo abrir el portal: pulsad el botón de desbloqueo del portero exterior junto al nombre del hotel.',
        'Accesibilidad: hay 7 escalones antes de llegar al ascensor.',
        'Registro municipal en recepción: no aceptan efectivo, llevad tarjeta a mano.'
      ]
    },
    {
      id: 'liubliana',
      badge: 'NOCHES 2 Y 3 · LIUBLIANA (MAR 12 → JUE 14 ENE)',
      name: 'Occidental Ljubljana ★★★★ (Barceló)',
      ratingBadge: '★ 4.6 Google · 9.0 Fantástico (+1.600 reseñas)',
      aboutPlace: 'Hotel moderno de 4 estrellas de la cadena española Barceló situado en pleno corazón de Liubliana, a solo 5 minutos andando del Puente Triple, la Plaza Prešeren y el río, y muy cerca de la estación de autobuses para ir al Lago Bled.',
      whatReviewsSay: 'Los huéspedes destacan que es moderno, silencioso, con camas comodísimas, calefacción perfecta en invierno, personal muy amable (cadena española) y una ubicación de 10 para recorrer el centro a pie.',
      address: 'Slovenska cesta 16, 1000 Liubliana, Eslovenia',
      phone: 'Recepción Occidental / App Barceló',
      bookingRef: 'Revisar localizador en app de Barceló u otra cuenta de correo',
      checkin: 'Tarde (a partir de las 14:00 / 15:00)',
      checkout: 'Mañana del jueves 14 (hasta las 12:00)',
      room: 'Habitación Doble Moderna (2 noches: base para Liubliana y Lago Bled)',
      reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Occidental+Ljubljana+Slovenska+cesta+16',
      hotelWebUrl: 'https://www.barcelo.com/es-es/occidental-ljubljana/',
      notes: [
        'En recepción suelen pedir presentar la misma tarjeta física con la que se gestionó la reserva (o autorización previa).',
        'Revisad la app de Barceló antes del viaje para llevar el código de confirmación guardado.'
      ]
    }
  ],

  // ITINERARIO EXACTO DE LOS 4 DÍAS: DÍA 1 TRIESTE · DÍA 2 LIUBLIANA · DÍA 3 LAGO BLED · DÍA 4 VENECIA
  mainMissions: [
    {
      id: 'm1',
      day: 'DÍA 1 · LUNES 11 ENE (MAÑANA)',
      stampText: 'HOLA TRIESTE',
      title: 'Vuelo a Trieste y llegada al Borgo Teresiano',
      desc: 'Salida de Valencia a las 09:20 (vuelo FR 617, asientos 23E y 23F) y aterrizaje en Trieste a las 11:35. Tren directo desde la terminal del aeropuerto hasta Trieste Centrale (~30 min) y paseo de 5 min hasta FORVM bijoux ROOMS.',
      tip: 'Si llegáis un poco antes de las 14:00, podéis comer tranquilamente en Buffet da Pepi o tomar un "Capo in B" en Caffè San Marco.'
    },
    {
      id: 'm2',
      day: 'DÍA 1 · LUNES 11 ENE (TARDE)',
      stampText: 'TARDE ADRIÁTICA',
      title: 'Canal Grande, Piazza Unità d’Italia y Molo Audace',
      desc: 'Check-in en FORVM bijoux ROOMS (pulsando el botón exterior del portero). Paseo completamente llano por el Canal Grande, estatua de James Joyce, atardecer frente al mar en Piazza Unità y cena en Hostaria Malcanton o Siora Rosa.',
      tip: 'Llevad tarjeta para el registro municipal del hotel (no aceptan efectivo) y contad con los 7 escalones antes del ascensor.'
    },
    {
      id: 'm3',
      day: 'DÍA 2 · MARTES 12 ENE',
      stampText: 'CAPITAL DEL DRAGÓN',
      title: 'Salto a Liubliana: Puentes, Dragones y Castillo',
      desc: 'Desayuno en una cafetería histórica de Trieste, salida antes de las 11:00 y autobús directo a Liubliana (~1h 30m). Check-in en Occidental Ljubljana y paseo peatonal por el Puente Triple, Puente de los Dragones, funicular al Castillo y merienda en Cacao.',
      tip: 'Para cenar sin alejaros nada del hotel, Slovenska Hiša - Figovec está a solo 2 minutos andando y tiene reseñas estupendas.'
    },
    {
      id: 'm4',
      day: 'DÍA 3 · MIÉRCOLES 13 ENE',
      stampText: 'MAGIA EN LAGO BLED',
      title: 'Excursión de ensueño al Lago Bled y los Alpes',
      desc: 'Autobús directo desde la estación central de Liubliana (o excursión guiada) hasta el Lago Bled (~50 min). Paseo junto al agua esmeralda con los Alpes nevados, barca Pletna a la isla, vistas del Castillo y tarta Kremšnita original en Kavarna Park. Regreso a dormir a Liubliana.',
      tip: 'Para comer junto al lago con reseñas excelentes y trato familiar, apuntad Oštarija Peglez’n o Old Cellar Bled.'
    },
    {
      id: 'm5',
      day: 'DÍA 4 · JUEVES 14 ENE (DÍA EN VENECIA)',
      stampText: 'PASEO POR VENECIA',
      title: 'Rumbo a Venecia: Gran Canal, Rialto y Cicchetti',
      desc: 'Salida por la mañana de Liubliana hacia Venecia Piazzale Roma (FlixBus / GoOpti ~2h 45m). Dejáis las maletas cómodamente en las consignas de Piazzale Roma y subís al barco Vaporetto nº 1 por todo el Gran Canal hasta Rialto y San Marcos.',
      tip: 'Probad los dulces de Pasticceria Tonolo (4.8★) y las tapitas venecianas ("cicchetti") en Cantina Do Spade u Osteria Al Squero.'
    },
    {
      id: 'm6',
      day: 'DÍA 4 · JUEVES 14 ENE (NOCHE)',
      stampText: 'DULCE REGRESO',
      title: 'Autobús directo a Treviso (TSF) y vuelo a Valencia',
      desc: 'Sobre las 17:45 – 18:00 recogéis las maletas en Piazzale Roma y subís al autobús directo ATVO hacia el Aeropuerto de Venecia-Treviso (~45–50 min). Vuelo FR7267 a las 21:15 y llegada a Valencia a las 23:25.',
      tip: 'Código TZM3GI. Recordad la nota del segundo apellido en el billete de papá (Roig López).'
    }
  ],

  places: [
    { id: 'forvm', name: 'Día 1 · Hotel Trieste', address: '30 Via Valdirivo, 34132 Trieste, Italia', lat: 45.6545, lon: 13.7738, query: 'FORVM+bijoux+ROOMS+Via+Valdirivo+30+Trieste' },
    { id: 'piazza', name: 'Día 1 · Piazza Unità', address: 'Piazza Unità d’Italia, Trieste, Italia', lat: 45.6496, lon: 13.7681, query: 'Piazza+Unita+d+Italia+Trieste' },
    { id: 'occidental', name: 'Día 2 · Hotel Liubliana', address: 'Slovenska cesta 16, 1000 Ljubljana, Eslovenia', lat: 46.0504, lon: 14.5042, query: 'Occidental+Ljubljana+Slovenska+cesta+16' },
    { id: 'dragon', name: 'Día 2 · Puente Dragones', address: 'Zmajski most, 1000 Ljubljana, Eslovenia', lat: 46.0521, lon: 14.5105, query: 'Dragon+Bridge+Ljubljana' },
    { id: 'bled', name: 'Día 3 · Lago Bled', address: 'Cesta svobode 15, 4260 Bled, Eslovenia', lat: 46.3636, lon: 14.1086, query: 'Lake+Bled+Slovenia' },
    { id: 'venecia', name: 'Día 4 · Venecia (Rialto)', address: 'Ponte di Rialto, 30125 Venezia, Italia', lat: 45.4380, lon: 12.3359, query: 'Ponte+di+Rialto+Venezia' },
    { id: 'piazzale', name: 'Día 4 · Piazzale Roma (Maletas/Bus)', address: 'Piazzale Roma, 30135 Venezia, Italia', lat: 45.4385, lon: 12.3185, query: 'Piazzale+Roma+Venezia' },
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
    { city: 'día 1 · trieste', title: 'Free Tour y Visitas en Trieste', desc: 'Historia austrohúngara, Piazza Unità d’Italia, el Teatro Romano y el Canal Grande en español.', url: 'https://www.civitatis.com/es/trieste/' },
    { city: 'día 2 · liubliana', title: 'Free Tour por Liubliana en Español', desc: 'Paseo llano y ameno por el Puente Triple, el Mercado Central y el Puente de los Dragones.', url: 'https://www.civitatis.com/es/liubliana/' },
    { city: 'día 3 · lago bled', title: 'Excursión al Lago Bled desde Liubliana', desc: 'Ideal para el Día 3 si preferís que os lleven y os traigan en español sin mirar horarios de autobús.', url: 'https://www.civitatis.com/es/liubliana/excursion-lago-bled/' },
    { city: 'día 4 · venecia', title: 'Paseos y Actividades en Venecia', desc: 'Tours por San Marcos y Rialto, paseo en góndola o traslado directo al aeropuerto de Treviso.', url: 'https://www.civitatis.com/es/venecia/' }
  ],

  emergencies: [
    { ribbon: 'urgencias 112', number: '112', title: 'Emergencias Unión Europea', desc: 'Teléfono único gratuito para ambulancia, policía o bomberos en Italia y Eslovenia.', tel: '112' },
    { ribbon: 'hotel trieste', number: '+39 040 372 0893', title: 'Recepción FORVM bijoux ROOMS', desc: 'Contacto directo del alojamiento del Día 1 en Trieste (Via Valdirivo 30).', tel: '+390403720893' },
    { ribbon: 'consulado italia', number: '+39 06 684 0401', title: 'Embajada de España en Italia', desc: 'Asistencia consular en Trieste (Día 1) y Venecia / Treviso (Día 4).', tel: '+39066840401' },
    { ribbon: 'embajada eslovenia', number: '+386 1 420 2330', title: 'Embajada de España en Liubliana', desc: 'Trnovski pristan 24, Liubliana. Asistencia consular para los Días 2 y 3.', tel: '+38614202330' },
    { ribbon: 'asistencia médica', number: 'TSE + Seguro', title: 'Tarjeta Sanitaria Europea', desc: 'Llevad la TSE física en la cartera para atención médica pública inmediata en ambos países.', tel: '' },
    { ribbon: 'consigna venecia', number: 'Piazzale Roma', title: 'Guardar Maletas el Día 4', desc: 'En Piazzale Roma (donde os deja el bus de Liubliana y de donde sale el bus ATVO a Treviso) hay consignas vigiladas (Kipoint / Stow Your Bags).', tel: '' }
  ]
};
