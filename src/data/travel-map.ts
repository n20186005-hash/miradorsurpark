import type { Locale } from '@/i18n/routing';

const text = (es: string, en: string, zh: string): Record<Locale, string> => ({ es, en, zh });

export const mapCopy = {
  intro: text(
    'Elige entre la Ciudad Colonial a pie, tres parques del oeste, el Malecón, una mañana con niños o una excursión a San Cristóbal. Cada itinerario tiene su propio punto de partida.',
    'Choose a Colonial City walk, three western parks, the seafront, a morning with children or a day trip to San Cristóbal. Each route has its own starting point.',
    '按时间和同行人选择殖民城步行、城西绿地、滨海散步、亲子半日或圣克里斯托瓦尔一日游。五条路线各有起点。',
  ),
  description: text(
    'Elige entre cinco rutas por Mirador Sur y Santo Domingo. Consulta el mapa, los traslados y las entradas antes de salir.',
    'Choose one of five Mirador Sur and Santo Domingo routes. Check the map, travel times and admission before setting out.',
    '用五条路线探索米拉多尔南公园和圣多明各。出发前对照地图，查阅接驳时间、门票和亲子安排。',
  ),
  home: text('Inicio del parque', 'Park home', '公园首页'),
  park: text('Ruta y kilómetros del parque', 'Park route and distance guide', '公园园内路线与里程'),
  map: text('Mapa esquemático · norte arriba · sin escala', 'Route map · north up · not to scale', '路线示意图 · 上北 · 非比例导航'),
  coast: text('Mar Caribe', 'Caribbean Sea', '加勒比海'),
  rural: text('San Cristóbal · recuadro', 'San Cristóbal inset', '圣克里斯托瓦尔插图'),
  timing: text('Los traslados son orientativos. Deja margen para tráfico y cruces.', 'Transfer times are planning estimates. Allow for traffic and crossings.', '接驳时间为规划估算，请为交通和过街留出余量。'),
  faq: text('Preguntas frecuentes', 'Frequently asked questions', '常见问题'),
  tips: text('Antes de salir', 'Before you go', '出发前'),
  sources: text('Fuentes y horarios', 'Sources and opening hours', '资料与开放时间'),
  practical: text(
    'Sal temprano para las rutas al aire libre y deja el museo para el calor del mediodía. Compra entradas en taquilla cuando proceda y revisa horarios y festivos directamente con el recinto. Lleva pesos para gastos pequeños, agua y el mapa guardado sin conexión.',
    'Start outdoor routes early and save the museum for midday heat. Use the official ticket desk where applicable and check holiday hours with the venue. Carry pesos for small expenses, water and an offline copy of the map.',
    '户外线宜早出发，中午热时可进博物馆。付费场馆请走官方售票渠道，节假日先查开放安排。带饮水、少量多米尼加比索和可离线查看的地图。',
  ),
};

const stop = (slug: string | null, name: Record<Locale, string>, at: [number, number], visit: Record<Locale, string>) =>
  ({ slug, name, at, visit });

export const routes = [
  {
    id: 'A', color: '#95402a',
    title: text('Historia por Las Damas', 'History along Las Damas', '贵妇街人文线'),
    duration: text('2–3 h · a pie', '2–3 hr · on foot', '2–3 小时 · 步行'),
    advice: text('Empieza por la mañana. Si la fortaleza está cerrada, sigue por Las Damas hasta la plaza.', 'Start in the morning. If the fort is closed, follow Las Damas to the square.', '上午出发。若堡垒关闭，沿贵妇街直接去西班牙广场。'),
    stops: [
      stop('parque-colon', text('Parque Colón','Parque Colón','哥伦布广场'), [325,54], text('20 min en la plaza; acceso libre.','20 min in the public square; free.','公共广场停 20 分钟，免费。')),
      stop('fortaleza-ozama', text('Fortaleza Ozama','Fortaleza Ozama','奥萨马堡垒'), [366,65], text('5–10 min a pie; 45–60 min dentro. Entrada de pago; consulta la taquilla.','Walk 5–10 min; allow 45–60 min inside. Paid admission; check at the ticket desk.','步行 5–10 分钟，参观 45–60 分钟；付费，以售票处为准。')),
      stop('panteon-nacional', text('Panteón Nacional','National Pantheon','国家先贤祠'), [370,42], text('5 min a pie por Las Damas; 15–25 min. Fachada libre; consulta si hay acceso al interior.','Walk 5 min along Las Damas; allow 15–25 min. The exterior is free; check access before entering.','沿贵妇街步行 5 分钟，停 15–25 分钟；外观免费，入内先确认。')),
      stop('plaza-de-espana', text('Plaza de España','Plaza de España','西班牙广场'), [390,24], text('5–10 min a pie hacia el norte; 20–30 min en la plaza, de acceso libre.','Walk north 5–10 min; spend 20–30 min in the free public square.','向北步行 5–10 分钟，广场停 20–30 分钟，免费。')),
    ],
  },
  {
    id: 'B', color: '#256747',
    title: text('Verde del oeste y Mirador Sur','Western green spaces and Mirador Sur','城西绿地生态线'),
    duration: text('2½–3½ h · a pie y en taxi','2½–3½ hr · walks and taxis','2.5–3.5 小时 · 步行加出租车'),
    advice: text('Haz primero los parques de barrio y reserva la hora más fresca para caminar por la Avenida de la Salud; evita cruzar avenidas fuera de los pasos.', 'Visit the neighbourhood parks first and keep your Mirador Sur walk to a cool part of the morning. Use marked crossings on the main roads.', '先逛社区公园，趁上午凉爽时走健康大道。主干道请走标线过街处。'),
    stops: [
      stop('parque-las-praderas', text('Parque Las Praderas','Parque Las Praderas','拉斯普拉德拉斯公园'), [48,39], text('25–35 min por los senderos; paseo libre en el área pública, sujeto a acceso señalizado.','Allow 25–35 min on the paths; free public areas, subject to posted access.','沿园路走 25–35 分钟；公共区免费，按现场标示进入。')),
      stop('parque-nunez-de-caceres', text('Parque Núñez de Cáceres','Núñez de Cáceres Park','努涅斯·德卡塞雷斯公园'), [89,56], text('Taxi de 5–15 min; 25–35 min alrededor del agua. Paseo exterior libre.','Taxi 5–15 min; allow 25–35 min around the water. Free outdoor walk.','乘车 5–15 分钟，绕水边走 25–35 分钟；户外免费。')),
      stop(null, text('Avenida de la Salud · Mirador Sur','Avenida de la Salud · Mirador Sur','健康大道 · 米拉多尔南公园'), [101,98], text('Taxi de 10–20 min al acceso de Núñez de Cáceres; 45–60 min por el paseo, de acceso libre.','Taxi 10–20 min to the Núñez de Cáceres entrance; allow 45–60 min on the free promenade.','乘车 10–20 分钟至努涅斯·德卡塞雷斯大道入口，沿免费步道走 45–60 分钟。')),
    ],
  },
  {
    id: 'C', color: '#155d92',
    title: text('Malecón de Güibia a Montesinos','Seafront from Güibia to Montesinos','吉比亚至蒙特西诺斯滨海线'),
    duration: text('2–3 h · a pie','2–3 hr · on foot','2–3 小时 · 步行'),
    advice: text('Camina hacia el este por George Washington. Si hay oleaje que alcanza el paseo, cambia de acera en un cruce señalizado o acorta el recorrido.', 'Walk east along George Washington. If waves reach the promenade, cross at a marked crossing or shorten the walk.', '沿乔治·华盛顿大道向东。浪打上步道时，在标线处过街或缩短路线。'),
    stops: [
      stop('plaza-guibia', text('Plaza Güibia','Güibia Plaza','吉比亚广场'), [207,121], text('20–30 min en la explanada; acceso libre.','20–30 min on the public plaza; free.','广场停 20–30 分钟，免费。')),
      stop('obelisco-macho', text('Obelisco Macho','Obelisco Macho','马乔方尖碑'), [267,122], text('20–30 min a pie; 10–15 min para ver el monumento desde la acera, gratis.','Walk 20–30 min; spend 10–15 min viewing the monument from the pavement, free.','步行 20–30 分钟，在人行道观碑 10–15 分钟，免费。')),
      stop('monumento-montesinos', text('Monumento a Montesinos','Montesinos Monument','蒙特西诺斯纪念碑'), [338,111], text('20–30 min a pie; 20–30 min para el exterior, gratuito.','Walk 20–30 min; spend 20–30 min outside, free.','步行 20–30 分钟，外观停 20–30 分钟，免费。')),
    ],
  },
  {
    id: 'D', color: '#764385',
    title: text('Parque y museo con niños','Playtime and a museum with children','公园与自然博物馆亲子线'),
    duration: text('2½–3½ h · a pie','2½–3½ hr · on foot','2.5–3.5 小时 · 步行'),
    advice: text('Ve al parque a primera hora y consulta horarios del museo y del planetario antes de salir. Para grupos, revisa con el museo la modalidad de reserva.', 'Use the park early, then check museum and planetarium hours before leaving. Groups should check the museum’s booking instructions.', '先趁早去公园，再按博物馆和天文馆时段安排；团体请核对馆方预约办法。'),
    stops: [
      stop('parque-iberoamerica', text('Parque Iberoamérica','Iberoamérica Park','伊比利亚美洲公园'), [175,55], text('35–50 min de juego y paseo; áreas públicas de acceso libre.','35–50 min for play and a stroll; free public areas.','游玩散步 35–50 分钟；公共区域免费。')),
      stop('plaza-de-la-cultura', text('Plaza de la Cultura','Plaza de la Cultura','文化广场'), [213,51], text('15–25 min a pie hacia Máximo Gómez; 15–25 min de pausa en la explanada, gratis.','Walk 15–25 min toward Máximo Gómez; pause 15–25 min on the free public plaza.','向马克西莫·戈麦斯大道步行 15–25 分钟，广场休息 15–25 分钟，免费。')),
      stop('museo-de-historia-natural', text('Museo Nacional de Historia Natural','National Museum of Natural History','国家自然历史博物馆'), [227,34], text('3–8 min a pie por la plaza; 60–90 min. Entrada de pago; el planetario tiene condiciones propias.','Walk 3–8 min across the plaza; allow 60–90 min. Paid entry; planetarium terms are separate.','穿过广场步行 3–8 分钟，参观 60–90 分钟；博物馆付费，天文馆另查。')),
    ],
  },
  {
    id: 'E', color: '#895711',
    title: text('Campo y costa de San Cristóbal','San Cristóbal countryside and coast','圣克里斯托瓦尔乡野线'),
    duration: text('6–8 h · coche con regreso a Santo Domingo','6–8 hr · by car, returning to Santo Domingo','6–8 小时 · 乘车往返圣多明各'),
    advice: text('Acuerda ida, esperas y vuelta con un solo conductor. Llama antes para confirmar La Toma; si no abre, alarga la parada en el centro y evita desvíos. Vuelve con luz.', 'Arrange the outbound trip, waiting and return with one driver. Confirm La Toma is open before leaving. If closed, spend longer in town and avoid a detour. Return in daylight.', '包车时一起约定去程、等候和返程。先确认拉托马开放，若闭园就在市中心多停一会，避免绕路；天黑前返回。'),
    stops: [
      stop(null, text('Balneario La Toma','La Toma recreation area','拉托马水上休闲区'), [103,213], text('45–80 min en coche desde Mirador Sur; 45–75 min a primera hora. Confirma apertura y posibles cargos con la administración.', 'Drive 45–80 min from Mirador Sur; allow 45–75 min early in the day. Confirm opening and any charges with management.', '从米拉多尔南公园乘车 45–80 分钟，早段停 45–75 分钟；开放及费用先问管理方。')),
      stop(null, text('Nuestra Señora de la Consolación','Nuestra Señora de la Consolación Church','圣母安慰教堂'), [91,241], text('15–25 min en coche al centro; 25–40 min para ver la fachada y la plaza. Exterior libre; respeta los oficios.', 'Drive 15–25 min into town; allow 25–40 min for the church exterior and square. Free outside; respect services.', '乘车 15–25 分钟到市中心，教堂外及广场停 25–40 分钟，免费；避开礼拜。')),
      stop(null, text('Playa Palenque','Palenque Beach','帕伦克海滩'), [58,277], text('30–50 min en coche hacia la costa; 60–90 min de paseo y almuerzo. Consulta cobros de estacionamiento o servicios. Regreso de 55–95 min.', 'Drive 30–50 min to the coast; allow 60–90 min for a stroll and lunch. Check parking or service charges. Allow 55–95 min to return.', '乘车 30–50 分钟到海岸，散步加午饭留 60–90 分钟；先问停车及服务收费。返程留 55–95 分钟。')),
    ],
  },
];

export const questions = [
  [text('¿Qué ruta cabe en dos horas?', 'Which route fits two hours?', '只有两小时选哪条？'), text('En la Ciudad Colonial, camina del Parque Colón a Plaza de España y mira la Fortaleza Ozama desde fuera si hay fila.', 'In the Colonial City, walk from Parque Colón to Plaza de España. View Fortaleza Ozama from outside if there is a queue.', '选殖民城，从哥伦布广场走到西班牙广场。堡垒若排队，只看外观。')],
  [text('¿Puedo hacerlo sin coche?', 'Which routes work without a car?', '不租车可以玩吗？'), text('Las rutas A, C y D se recorren a pie desde su inicio. Para B combina paseos y taxis cortos; organiza ida y vuelta para E.', 'Walk routes A, C and D from their starting points. Use short taxi rides for B and arrange round-trip transport for E.', 'A、C、D 到起点后步行即可；B 可用短程出租车接驳，E 需安排往返车辆。')],
  [text('¿Qué hago con niños si llueve?', 'What can I do with children if it rains?', '带孩子遇雨怎么办？'), text('Ve directo al Museo Nacional de Historia Natural si está abierto. Comprueba antes los horarios del museo y del planetario.', 'Go straight to the National Museum of Natural History if open. Check both museum and planetarium hours first.', '若国家自然历史博物馆开门，可直接前往，提前查博物馆及天文馆时间。')],
  [text('¿Dónde se consulta el recorrido dentro del parque?', 'Where can I find the route inside the park?', '园内里程去哪里查？'), text('Usa la guía de kilómetros de Mirador Sur para elegir un tramo de la Avenida de la Salud y el punto de regreso.', 'Use the Mirador Sur distance guide to choose a stretch of Avenida de la Salud and where to turn back.', '用米拉多尔南公园里程专题，选择健康大道的步行路段和折返点。')],
];

export const sources = [
  [text('Turismo · Santo Domingo', 'Tourism board · Santo Domingo', '旅游局 · 圣多明各'), 'https://es.godominicanrepublic.com/destinos/santo-domingo'],
  [text('Turismo · Mirador Sur', 'Tourism board · Mirador Sur', '旅游局 · 米拉多尔南公园'), 'https://es.godominicanrepublic.com/que-hacer/mirador-sur'],
  [text('Turismo · Fortaleza Ozama', 'Tourism board · Fortaleza Ozama', '旅游局 · 奥萨马堡垒'), 'https://es.godominicanrepublic.com/que-hacer/fortaleza-ozama'],
  [text('Museo · horario', 'Museum hours', '博物馆开放时间'), 'https://mnhn.gob.do/planea-tu-visita-2/horario'],
  [text('Museo · tarifas', 'Museum admission', '博物馆票务'), 'https://www.mnhn.gob.do/planea-tu-visita-2/precios-y-pagos'],
  [text('Ayuntamiento de San Cristóbal', 'San Cristóbal municipality', '圣克里斯托瓦尔市政府'), 'https://ayuntamientosancristobal.gob.do/turismo/'],
  [text('Gobernación de San Cristóbal', 'San Cristóbal provincial government', '圣克里斯托瓦尔省政府'), 'https://gobernacionsancristobal.gob.do/turismo/'],
] as const;

export const lodging = {
  href: 'https://hk.trip.com/hotels/detail/?cityId=5834&hotelId=6207001&Allianceid=7974128&SID=339473051&trip_sub1=&trip_sub3=D22938652',
  title: text('Alojamiento cerca de Mirador Sur', 'Where to stay near Mirador Sur', '米拉多尔南公园附近住宿'),
  detail: text(
    'Si quieres salir temprano a caminar o pedalear, considera Dominican Fiesta Hotel Santo Domingo. Trip.com sitúa el parque a 1,5 km del hotel. La distancia hasta tu entrada puede variar. El registro de entrada empieza a las 15:00 y la salida es hasta las 12:00.',
    'For an early walk or ride, consider Dominican Fiesta Hotel Santo Domingo. Trip.com lists the park 1.5 km from the hotel. Distance to your chosen entrance may vary. Check-in starts at 15:00 and checkout is by 12:00.',
    '如打算清早散步或骑车，可考虑圣多明各 Dominican Fiesta Hotel。Trip.com 标示酒店距公园 1.5 公里，实际到所选入口的距离可能不同。入住从 15:00 开始，退房截至 12:00。',
  ),
  disclosure: text(
    'Enlace de afiliado. Podemos recibir una comisión si haces una reserva que cumple los requisitos. Es una opción de alojamiento; el paseo público del parque es gratuito.',
    'Affiliate link. We may earn a commission on eligible bookings. This is an optional hotel stay. The park’s public promenade is free.',
    '联盟推广链接。符合条件的预订可能为本站带来佣金。这是可选住宿，公园公共步道免费。',
  ),
  booking: text(
    'Consulta en Trip.com el precio total, la disponibilidad, el momento del cobro y las condiciones de cambio o cancelación de tu tarifa antes de pagar. Trip.com gestiona el proceso de reserva.',
    'Before paying, check Trip.com for the total price, availability, payment timing and the rate’s change or cancellation terms. Trip.com handles the booking process.',
    '付款前请在 Trip.com 核实总价、余房、扣款时间和所选房价的改订或取消条件。预订流程由 Trip.com 处理。',
  ),
  tracking: text(
    'El enlace incluye identificadores de atribución. Al abrirlo, Trip.com puede tratar tu dirección IP y datos del dispositivo según su política.',
    'The link includes referral identifiers. When you open it, Trip.com may process your IP address and device information under its policy.',
    '链接含推荐归因标识。打开后，Trip.com 可能按其政策处理你的 IP 地址及设备信息。',
  ),
  sitePolicyLabel: text('Privacidad de este sitio', 'This site’s privacy policy', '本站隐私政策'),
  providerPolicyLabel: text('Privacidad de Trip.com', 'Trip.com privacy policy', 'Trip.com 私隐政策'),
  providerPolicy: text(
    'https://es.trip.com/contents/service-guideline/privacy-policy.html',
    'https://hk.trip.com/contents/service-guideline/privacy-policy.html?locale=en_hk',
    'https://hk.trip.com/contents/service-guideline/privacy-policy.html',
  ),
  cta: text('Ver alojamiento en Trip.com', 'Check hotel availability on Trip.com', '在 Trip.com 查看酒店房态'),
};
