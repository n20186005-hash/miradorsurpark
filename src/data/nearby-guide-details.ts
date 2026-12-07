import type { Locale } from '@/i18n/routing';

type GuideDetails = {
  architecture: string;
  observation: string;
  approach: string;
  question: string;
  answer: string;
};

export const expandedGuides: Record<string, Record<Locale, GuideDetails> | undefined> = {
  'atarazanas-reales': {
    es: {
      architecture: 'Los arcos de ladrillo sobre pilares de piedra marcan el paso de la calle a la antigua infraestructura portuaria.',
      observation: 'Dentro, elige los objetos de un mismo naufragio y compáralos entre sí. Así se entiende mejor cómo la exposición pasa del hallazgo a la reconstrucción del viaje.',
      approach: 'Desde Plaza de España, baja por Calle La Atarazana hasta los arcos con el rótulo MAR.',
      question: '¿Qué distingue este museo del Museo de las Casas Reales?',
      answer: 'Aquí el hilo conductor son los naufragios y la arqueología subacuática. Combina ambas paradas si también te interesa la administración colonial.',
    },
    en: {
      architecture: 'Brick arches on stone piers mark the transition from the street into the former port buildings.',
      observation: 'Choose objects from a single wreck and compare them. This makes it easier to follow how the display moves from individual finds to reconstructing the voyage.',
      approach: 'From Plaza de España, follow Calle La Atarazana downhill to the arches marked MAR.',
      question: 'How does this museum differ from the Museo de las Casas Reales?',
      answer: 'This museum focuses on shipwrecks and underwater archaeology. Pair the two stops if you are also interested in colonial government.',
    },
    zh: {
      architecture: '石柱托起砖拱，从街上走到拱廊下，就进入了昔日的港口建筑。',
      observation: '挑选同一艘沉船出水的几件器物对照着看，更容易理解展览如何从单件发现还原整段航程。',
      approach: '从西班牙广场沿阿塔拉萨纳街下行，走到标有 MAR 的砖拱入口。',
      question: '这里和皇家宫殿博物馆的展览有什么不同？',
      answer: '这座馆以沉船和水下考古为主线。对殖民时期行政史也感兴趣，可以把两座馆排在同一天。',
    },
  },
  'casa-del-cordon': {
    es: {
      architecture: 'La portada de piedra en la esquina conserva el cordón labrado que da nombre a la casa del siglo XVI.',
      observation: 'En la colección taína, compara las formas y los materiales de las piezas antes de leer para qué se utilizaban.',
      approach: 'Desde Plaza de España, sube por Emiliano Tejera hasta Isabel La Católica y localiza la portada de piedra.',
      question: '¿Cómo organizo una visita de grupo?',
      answer: 'Reserva mediante el centro cultural. La tarifa y la capacidad dependen del tamaño del grupo.',
    },
    en: {
      architecture: 'The corner doorway retains the carved stone cord that gives this sixteenth-century house its name.',
      observation: 'In the Taíno collection, compare the objects’ shapes and materials before reading what they were used for.',
      approach: 'From Plaza de España, go uphill along Emiliano Tejera to Isabel La Católica and look for the stone doorway.',
      question: 'How do I arrange a group visit?',
      answer: 'Book through the cultural center. Rates and capacity depend on group size.',
    },
    zh: {
      architecture: '街角的石门框保留着雕刻绳饰，这座 16 世纪宅邸也因此得名。',
      observation: '看泰诺藏品时，可先比较器物的形状和材质，再读展签了解它们的用途。',
      approach: '从西班牙广场沿埃米利亚诺·特赫拉街上行，到伊莎贝尔天主教女王街找石雕门廊。',
      question: '团体参观怎么安排？',
      answer: '通过文化中心预约。票价和接待人数按团体规模安排。',
    },
  },
  'quinta-dominica': {
    es: {
      architecture: 'La visita alterna salas de exposición interiores y un patio ajardinado con senderos de ladrillo y macetas.',
      observation: 'Mira cómo cambia la luz entre las salas y el patio. Deja la fotografía del jardín para la salida, cuando ya hayas recorrido la muestra.',
      approach: 'Camina por Padre Billini desde el convento de los Dominicos y busca la entrada de Quinta Dominica.',
      question: '¿Conviene reservar tiempo para un taller?',
      answer: 'Consulta la agenda antes de salir. Puedes planear la galería y el patio como visita corta y ampliar el tiempo si hay una actividad que te interesa.',
    },
    en: {
      architecture: 'The visit moves between indoor exhibition rooms and a garden courtyard with brick paths and planters.',
      observation: 'Notice how the light changes from the galleries to the courtyard. Save your garden photo for the way out, after you have seen the exhibition.',
      approach: 'Walk along Padre Billini from the Dominican Convent and look for the Quinta Dominica entrance.',
      question: 'Should I set aside time for a workshop?',
      answer: 'Check the calendar before leaving. Plan the gallery and courtyard as a short stop and allow more time if an activity interests you.',
    },
    zh: {
      architecture: '室内展厅和植物庭院相连，庭院里铺有砖径，两侧摆着盆栽。',
      observation: '走出展厅时留意光线的变化。看完展再到庭院取景，参观路线更顺。',
      approach: '从多明我会修道院沿帕德雷·比利尼街走，找 Quinta Dominica 的入口。',
      question: '需要专门为工作坊留时间吗？',
      answer: '出发前先查活动表。只看展厅和庭院可作短停，有感兴趣的活动再延长停留。',
    },
  },
  'museo-infantil-trampolin': {
    es: {
      architecture: 'La portada de ladrillo de la Casa Rodrigo de Bastidas da paso al patio y a las salas del museo infantil.',
      observation: 'Deja que cada niño elija una actividad que pueda explicar al final. El patio sirve de referencia para situar la entrada y la salida del recorrido.',
      approach: 'Desde Parque Colón, toma Calle Las Damas en dirección a Fortaleza Ozama y busca la Casa Rodrigo de Bastidas.',
      question: '¿Cabe en una visita corta a la Ciudad Colonial?',
      answer: 'Reserva unas dos horas para el museo. Si tienes tiempo para una segunda parada, la Fortaleza Ozama queda en la misma calle.',
    },
    en: {
      architecture: 'The brick doorway of Casa Rodrigo de Bastidas leads into the courtyard and the children’s museum galleries.',
      observation: 'Let each child choose an activity they can explain at the end. Use the courtyard to get your bearings at the start and finish.',
      approach: 'From Parque Colón, take Calle Las Damas toward Fortaleza Ozama and look for Casa Rodrigo de Bastidas.',
      question: 'Does it fit into a short Colonial City visit?',
      answer: 'Allow about two hours for the museum. If you have time for a second stop, Fortaleza Ozama is on the same street.',
    },
    zh: {
      architecture: '穿过罗德里戈·德·巴斯蒂达斯故居的砖砌入口，就能看到庭院和儿童博物馆展厅。',
      observation: '让每个孩子挑一项自己能在结束后讲给家人听的活动。进出展区时，可以用庭院辨认方向。',
      approach: '从哥伦布公园沿贵妇街往奥萨马堡垒走，找罗德里戈·德·巴斯蒂达斯故居。',
      question: '老城短游适合安排这里吗？',
      answer: '建议给儿童博物馆留约两小时。有余裕的话，可以再走到同一条街上的奥萨马堡垒。',
    },
  },
  'teatro-nacional-eduardo-brito': {
    es: {
      architecture: 'Los arcos repetidos de travertino y la escalinata ancha componen la fachada que mira a la Plaza de la Cultura.',
      observation: 'Retrocede hacia la explanada para ver cómo la altura de los arcos ordena el frente. Para una función, identifica la sala que figura en tu boleto.',
      approach: 'Desde Casandra Damirón, entra a la Plaza de la Cultura por Máximo Gómez y dirígete a la explanada del teatro.',
      question: '¿La fachada y una función requieren el mismo tiempo?',
      answer: 'La fachada se puede ver en una parada de 20–30 minutos. Para una función, añade el tiempo de entrada y la duración indicada en la cartelera.',
    },
    en: {
      architecture: 'Repeated travertine arches and a broad stairway form the façade facing Plaza de la Cultura.',
      observation: 'Step back into the forecourt to see how the tall arches organize the frontage. If you are attending a show, find the hall listed on your ticket.',
      approach: 'From Casandra Damirón station, enter Plaza de la Cultura from Máximo Gómez and head toward the theater forecourt.',
      question: 'Do the façade and a performance take the same amount of time?',
      answer: 'Allow 20–30 minutes for the façade. For a performance, add time to get seated and the running time shown in the program.',
    },
    zh: {
      architecture: '一列洞石拱门和宽阔的台阶构成面向文化广场的剧院正面。',
      observation: '退到前广场看整排拱门如何组织立面。若要观演，再按票面找对应的演出厅。',
      approach: '从卡桑德拉·达米龙站出站，经马克西莫·戈麦斯大道侧进入文化广场，走到剧院前广场。',
      question: '看外观和看演出各留多久？',
      answer: '看外观可留 20–30 分钟。看演出还要加上入场时间和节目表列出的演出时长。',
    },
  },
  'museo-del-larimar': {
    es: {
      architecture: 'El frente comercial de Isabel La Católica se reconoce por el rótulo Larimar y las puertas en tonos azules.',
      observation: 'Compara la textura de la roca en bruto, las vetas de una pieza cortada y el brillo de otra pulida antes de pasar a la joyería.',
      approach: 'Desde Parque Colón, busca el número 54 de Isabel La Católica y el letrero Larimar.',
      question: '¿Se puede combinar con el museo del ámbar?',
      answer: 'Sí. Son paradas sobre materiales distintos en la Ciudad Colonial. Usa la ficha de cada museo para ubicar su entrada.',
    },
    en: {
      architecture: 'The streetfront on Isabel La Católica is recognizable by its Larimar sign and blue doorways.',
      observation: 'Compare the texture of a rough specimen, the veining in a cut piece and the sheen of a polished sample before moving on to the jewelry.',
      approach: 'From Parque Colón, look for number 54 on Isabel La Católica and the Larimar sign.',
      question: 'Can I pair it with the amber museum?',
      answer: 'Yes. The two Colonial City stops cover different materials. Use each museum’s guide to find its entrance.',
    },
    zh: {
      architecture: '伊莎贝尔天主教女王街的临街店面可通过 Larimar 招牌和蓝色门面辨认。',
      observation: '先比较原矿的质地、切片的纹路和抛光石的光泽，再看成品首饰。',
      approach: '从哥伦布公园走到伊莎贝尔天主教女王街 54 号，认准 Larimar 招牌。',
      question: '可以和琥珀博物馆一起参观吗？',
      answer: '可以。两处都在殖民城，分别介绍不同材料。按各自的景点地图找入口。',
    },
  },
  'monumento-montesinos': {
    es: {
      architecture: 'La figura se eleva sobre un basamento de piedra; el conjunto se lee primero como silueta desde el paseo marítimo.',
      observation: 'Cambia de ángulo para distinguir el gesto del fraile y la relación entre la escultura y el borde costero.',
      approach: 'Sigue el Malecón hacia la Ciudad Colonial hasta la esquina con 19 de Marzo. Usa los cruces señalizados.',
      question: '¿Puedo incluirlo en un paseo sin subir al mirador?',
      answer: 'Sí. La escultura se ve desde el espacio peatonal del Malecón. Reserva la subida para cuando el recinto esté abierto.',
    },
    en: {
      architecture: 'The figure rises from a stone base. From the seafront path, the monument first reads as a silhouette.',
      observation: 'Change your angle to pick out the friar’s gesture and the way the sculpture sits against the waterfront.',
      approach: 'Follow the Malecón toward the Colonial City to 19 de Marzo. Use marked crossings.',
      question: 'Can I include it in a walk without going up to the lookout?',
      answer: 'Yes. The sculpture is visible from the pedestrian promenade. Save the lookout for when the monument is open.',
    },
    zh: {
      architecture: '雕像立在石砌基座上，从滨海步道最先看到的是纪念碑的整体轮廓。',
      observation: '换个角度看修士的姿态，并将雕像和海岸线放在同一视野里。',
      approach: '沿滨海步道向殖民城方向走到 3 月 19 日街口，过街走有标线的位置。',
      question: '不上观景台也能把纪念碑排进行程吗？',
      answer: '可以。滨海步行区就能看到雕像。想上观景台，可留到纪念碑开放时参观。',
    },
  },
  'regina-angelorum': {
    es: {
      architecture: 'La fachada tiene tres arcos de medio punto. Los laterales son ciegos y el central señala la entrada; la espadaña queda a un lado.',
      observation: 'Compara la piedra alrededor de los tres arcos y retrocede hasta la esquina para incluir las dos campanas en el encuadre.',
      approach: 'Desde Puerta de la Misericordia, sigue Padre Billini hasta José Reyes y detente en la esquina.',
      question: '¿Vale la pena acercarse si hay un oficio?',
      answer: 'Sí. La portada, los arcos y la espadaña se aprecian desde la calle. Puedes seguir hacia Parque Duarte sin entrar al templo.',
    },
    en: {
      architecture: 'The façade has three round arches. The side arches are blind, the middle one marks the entrance and the bell gable stands to one side.',
      observation: 'Compare the stonework around the arches, then step back to the corner to fit both bells in the frame.',
      approach: 'From Puerta de la Misericordia, follow Padre Billini to José Reyes and stop at the corner.',
      question: 'Is it worth stopping if a service is in progress?',
      answer: 'Yes. The doorway, arches and bell gable are visible from the street. You can continue to Parque Duarte without entering the church.',
    },
    zh: {
      architecture: '立面有三道圆拱，两侧为盲拱，中央通向入口，一侧另有钟墙。',
      observation: '先看三道拱门周围的石作，再退到街角把两口钟收入画面。',
      approach: '从慈悲门沿帕德雷·比利尼街走到何塞·雷耶斯街，在交叉口停步。',
      question: '遇到礼拜，还值得特意走到这里吗？',
      answer: '值得。临街就能看门框、圆拱和钟墙，随后可继续步行到杜阿尔特公园。',
    },
  },
  'parque-duarte': {
    es: {
      architecture: 'La estatua sobre su pedestal organiza el espacio abierto; el arbolado marca el borde de la plaza.',
      observation: 'Mira el pedestal de cerca y después vuelve a un borde para encuadrar la estatua con las copas de los árboles.',
      approach: 'Desde Regina Angelorum, continúa por Padre Billini hacia el este hasta Calle Duarte.',
      question: '¿Qué parada se puede hacer a continuación sin tomar un taxi?',
      answer: 'El convento de los Dominicos queda junto a la plaza. Es la opción más directa para seguir el paseo a pie.',
    },
    en: {
      architecture: 'The statue and pedestal anchor the open space, while trees mark the edge of the square.',
      observation: 'Look at the pedestal up close, then return to the edge to frame the statue with the tree canopy.',
      approach: 'From Regina Angelorum, continue east along Padre Billini to Calle Duarte.',
      question: 'Where can I go next without a taxi?',
      answer: 'The Dominican Convent stands beside the square and is the most direct next stop on foot.',
    },
    zh: {
      architecture: '雕像与石座构成广场的视觉中心，树荫沿广场边缘分布。',
      observation: '先走近看雕像基座，再退至广场边，把雕像与树冠一起取景。',
      approach: '从天使之后修道院教堂沿帕德雷·比利尼街往东走，到杜阿尔特街口。',
      question: '下一站去哪儿可以继续步行？',
      answer: '多明我会修道院就在广场旁，适合接着步行参观。',
    },
  },
  "parque-hostos": {
    "es": {
      "architecture": "La fuente ordena el espacio central y los paseos del perímetro permiten rodear las áreas de juego.",
      "observation": "Compara el espacio abierto alrededor de la fuente con los senderos arbolados del borde antes de volver a la avenida.",
      "approach": "Desde el Malecón, usa un cruce señalizado hacia el lado urbano de la avenida George Washington.",
      "question": "¿Dónde hago una pausa antes de seguir por la costa?",
      "answer": "Usa los bancos junto a los paseos del parque. Para retomar la ruta costera, vuelve al cruce señalizado."
    },
    "en": {
      "architecture": "The fountain anchors the center, and paths around the perimeter lead past the play areas.",
      "observation": "Compare the open space around the fountain with the tree-lined paths at the edge before returning to the avenue.",
      "approach": "From the Malecón, use a marked crossing to reach the city side of Avenida George Washington.",
      "question": "Where can I rest before continuing along the coast?",
      "answer": "Use the benches along the park paths. Return to a marked crossing to rejoin the coast route."
    },
    "zh": {
      "architecture": "喷泉位于公园中央，沿外围步道可绕过儿童游乐区。",
      "observation": "回到大道前，留意喷泉周边的开阔空间与公园边缘林荫步道的变化。",
      "approach": "从滨海步道走有标线的过街处，到乔治·华盛顿大道靠城区的一侧。",
      "question": "沿海步行时可以在哪里歇脚？",
      "answer": "可在园内步道旁的长椅休息，继续沿海走时再从有标线的路口过街。"
    }
  },
  "fuerte-san-gil": {
    "es": {
      "architecture": "La forma baja del baluarte contrasta con las puertas altas del recinto amurallado.",
      "observation": "Antes de seguir al este, observa cómo la esquina del baluarte se orienta hacia el mar.",
      "approach": "Desde el Parque Independencia, baja por Palo Hincado hasta George Washington y usa la acera pública.",
      "question": "¿Hace falta entrar para ver el fuerte?",
      "answer": "La parada se puede hacer desde el paseo público. Desde allí se ve el muro exterior y su relación con la costa."
    },
    "en": {
      "architecture": "The low bastion contrasts with the tall gates of the walled city.",
      "observation": "Before continuing east, look at how the corner of the bastion faces the sea.",
      "approach": "From Independence Park, follow Palo Hincado downhill to George Washington and stay on the public pavement.",
      "question": "Do I need to go inside to see the fort?",
      "answer": "You can make this stop from the public promenade, where you can see the outer wall and its position on the coast."
    },
    "zh": {
      "architecture": "低矮的海防堡垒与城墙上高耸的城门形成对照。",
      "observation": "继续往东前，先看看堡垒转角如何朝向海面。",
      "approach": "从独立公园沿帕洛因卡多街下行至乔治·华盛顿大道，在公共人行道上看堡垒。",
      "question": "要进入堡垒才能参观吗？",
      "answer": "在公共步道上就能看到外墙和它在海岸的位置，可以按外观短停来安排。"
    }
  },
  "capilla-rosario-villa-duarte": {
    "es": {
      "architecture": "La escala reducida del templo permite leer su volumen desde la entrada sin recorrer un recinto amplio.",
      "observation": "Relaciona la ubicación de la capilla en Villa Duarte con la Ciudad Colonial al otro lado del Ozama.",
      "approach": "Desde la Ciudad Colonial, cruza el Ozama en vehículo y fija Calle Olegario Vargas, en Villa Duarte, como destino.",
      "question": "¿Está junto a las iglesias de la Ciudad Colonial?",
      "answer": "La capilla está en Villa Duarte, en la orilla oriental del Ozama. Organiza el cruce en vehículo y usa la ruta específica de la ficha."
    },
    "en": {
      "architecture": "The chapel’s small scale lets you take in the building from the approach without walking around a large site.",
      "observation": "Set the chapel’s Villa Duarte location in context by tracing the Ozama toward the Colonial City on the opposite bank.",
      "approach": "From the Colonial City, cross the Ozama by vehicle and set Calle Olegario Vargas in Villa Duarte as your destination.",
      "question": "Is it beside the churches in the Colonial City?",
      "answer": "The chapel is in Villa Duarte, on the east bank of the Ozama. Plan a vehicle transfer and follow this page’s directions."
    },
    "zh": {
      "architecture": "小堂体量紧凑，在入口附近就能看清建筑整体。",
      "observation": "看完小堂，可在地图上沿奥萨马河对照两岸，看看维拉杜阿尔特与西岸殖民城的位置关系。",
      "approach": "从殖民城乘车过奥萨马河，目的地设为维拉杜阿尔特的奥莱加里奥·巴尔加斯街。",
      "question": "小堂和殖民城内的教堂在同一边吗？",
      "answer": "小堂在奥萨马河东岸的维拉杜阿尔特。建议乘车过河，再按本页的专属导航找入口。"
    }
  },
  "obelisco-hembra": {
    "es": {
      "architecture": "Sus dos puntas dan al monumento un perfil distinto en la avenida.",
      "observation": "Busca el espacio entre las dos puntas al mirarlo de frente y compara la silueta desde un ángulo lateral.",
      "approach": "En el Malecón, busca el pin de Obelisco Hembra en George Washington y utiliza la acera pública.",
      "question": "¿Es el mismo monumento que el Obelisco Macho?",
      "answer": "Son dos paradas del Malecón. Para ver el monumento de dos puntas, abre el mapa de Obelisco Hembra."
    },
    "en": {
      "architecture": "Its two tips give the monument a distinctive profile along the avenue.",
      "observation": "Look for the gap between the two tips head-on, then compare the silhouette from the side.",
      "approach": "On the Malecón, use the Obelisco Hembra pin on George Washington and stay on the public pavement.",
      "question": "Is it the same monument as Obelisco Macho?",
      "answer": "They are two stops on the Malecón. For the two-tipped monument, open the Obelisco Hembra map."
    },
    "zh": {
      "architecture": "双尖端使纪念碑在滨海大道上很容易辨认。",
      "observation": "正面看两道尖端之间的空隙，再换到侧面看整个轮廓。",
      "approach": "沿滨海大道到乔治·华盛顿大道上的 Obelisco Hembra 地图标点，从公共人行道到访。",
      "question": "它和滨海方尖碑是同一座吗？",
      "answer": "两座都在滨海大道上。想看双尖端的这座，请打开金融独立纪念碑的地图。"
    }
  },
  "centro-cultural-espana": {
    "es": {
      "architecture": "El patio conserva una sucesión de columnas que permite leer la distribución del antiguo colegio.",
      "observation": "Pasa de la muestra contemporánea al patio para apreciar el cambio de escala dentro del mismo edificio.",
      "approach": "Desde Parque Colón, baja por Arzobispo Meriño hasta el número 2, en la esquina de Arzobispo Portes.",
      "question": "¿El horario del centro es el mismo que el de cada actividad?",
      "answer": "Consulta la ficha de la actividad para ver su hora de inicio y las condiciones de acceso."
    },
    "en": {
      "architecture": "The courtyard’s row of columns shows how the former college was laid out.",
      "observation": "Move from a contemporary exhibition into the courtyard to see how the scale changes within the same building.",
      "approach": "From Parque Colón, follow Arzobispo Meriño downhill to number 2 at Arzobispo Portes.",
      "question": "Do events follow the center’s general opening hours?",
      "answer": "Check the individual event listing for its start time and entry arrangements."
    },
    "zh": {
      "architecture": "庭院里的一列柱子保留了旧学院的空间格局。",
      "observation": "从当代展厅走到庭院，感受同一栋建筑里室内外尺度的变化。",
      "approach": "从哥伦布公园沿大主教梅里尼奥街下行，到大主教波尔特斯街交角的 2 号。",
      "question": "文化中心开放时，所有活动都能直接参加吗？",
      "answer": "先查所选活动的节目页，以活动公布的开始时间和入场方式为准。"
    }
  },
  "iglesia-santa-barbara": {
    "es": {
      "architecture": "La fachada reúne tres arcos de ladrillo: dos son ciegos y el otro abre el paso.",
      "observation": "Compara la altura de las torres y fíjate en el cambio de textura entre la piedra y el ladrillo.",
      "approach": "Desde Plaza de España, continúa hacia el barrio de Santa Bárbara y usa el mapa de la iglesia para identificar la entrada.",
      "question": "¿Qué puedo ver desde la calle si hay una misa?",
      "answer": "Las dos torres y los tres arcos se distinguen desde fuera. Continúa a Plaza de España si vas a enlazar más paradas."
    },
    "en": {
      "architecture": "The façade has three brick arches. Two are blind and the third opens to the entrance.",
      "observation": "Compare the towers’ heights and notice the change in texture between stone and brick.",
      "approach": "From Plaza de España, continue toward the Santa Bárbara neighborhood and use the church’s map to find the entrance.",
      "question": "What can I see from the street during a service?",
      "answer": "Both towers and all three arches are visible outside. Continue to Plaza de España if you are linking more stops."
    },
    "zh": {
      "architecture": "立面有三道砖拱，其中两道是盲拱，另一道通向教堂入口。",
      "observation": "对照两座塔楼的高度，再细看砖与石料交接处的质感。",
      "approach": "从西班牙广场往圣芭芭拉街区走，用教堂自己的地图定位入口。",
      "question": "如果正在举行弥撒，从街上能看到什么？",
      "answer": "从街上就能辨认两座塔楼和三道拱门。想接着逛，可步行回西班牙广场。"
    }
  },
};
