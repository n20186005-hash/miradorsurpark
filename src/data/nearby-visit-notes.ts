import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;
type VisitNotes = {
  mapName: string;
  featured?: boolean;
  extraQuestion?: Localized;
  extraAnswer?: Localized;
  questionSource?: string;
  focus: Localized;
  architecture?: Localized;
  experience?: Localized;
  walk: Localized;
  photo: Localized;
  question: Localized;
  answer: Localized;
  extraPhoto?: {
    image: string;
    width: number;
    height: number;
    alt: Localized;
    source: string;
  };
};

export const nearbyVisitNotes: Record<string, VisitNotes | undefined> = {
  'obelisco-hembra': {
    mapName: 'Obelisco Hembra (Monumento a la Independencia Financiera)',
    focus: {
      es: 'Mira cómo los dos monolitos claros se separan por encima del basamento. Desde el paseo, ese espacio entre las puntas es la forma más fácil de identificar el monumento.',
      en: 'Look at how the two pale monoliths part above the plinth. From the promenade, the gap between their tips is the easiest way to identify the monument.',
      zh: '从滨海步道看，两片浅色石构自基座向上分开。认准两道尖端间的空隙，就能把它和滨海大道的另一座方尖碑区分开。',
    },
    walk: {
      es: 'Desde el parque Hostos, sigue el Malecón hacia la Ciudad Colonial. Haz la parada desde el espacio peatonal y continúa por George Washington hacia el fuerte de San Gil.',
      en: 'From Hostos Park, follow the Malecón toward the Colonial City. Make the stop from the pedestrian area, then continue along George Washington toward Fort San Gil.',
      zh: '从奥斯托斯公园沿滨海步道向殖民城走，在人行区停下看纪念碑，再沿乔治·华盛顿大道继续前往圣希尔堡。',
    },
    photo: {
      es: 'Para una segunda toma, cambia de ángulo dentro de la acera y encuadra una de las puntas con el horizonte. Mantén los pies fuera de la calzada.',
      en: 'For a second shot, change your angle on the pavement and frame one tip with the horizon. Stay out of the roadway.',
      zh: '第二张可在人行道上换个角度，将一道尖端和海平线一起拍入画面。全程留在人行区。',
    },
    question: {
      es: '¿Dónde conviene bajar si llego en taxi?',
      en: 'Where should I get out if I arrive by taxi?',
      zh: '打车应在哪里下车？',
    },
    answer: {
      es: 'Indica Obelisco Hembra al conductor y baja en un punto permitido cerca de la acera del Malecón. Usa el pin de este monumento para evitar el Obelisco Macho.',
      en: 'Show your driver the Obelisco Hembra pin and use a permitted drop-off near the Malecón pavement. This keeps the stop distinct from Obelisco Macho.',
      zh: '给司机看 Obelisco Hembra 的地图标点，在滨海人行道附近允许停车的地方下车。仅说「方尖碑」容易被带到另一座。',
    },
  },
  'centro-cultural-espana': {
    mapName: 'Centro Cultural de España en Santo Domingo (CCESD)',
    extraPhoto: {
      image: '/nearby/centro-cultural-espana-patio.webp',
      width: 800,
      height: 533,
      alt: {
        es: 'Patio del Centro Cultural de España en Santo Domingo',
        en: 'Courtyard of the Spanish Cultural Center in Santo Domingo',
        zh: '圣多明各西班牙文化中心庭院',
      },
      source: 'https://www.soycaribepremium.es/centro-cultural-de-espana-en-santo-domingo-un-puente-cultural-y-artistico-que-une-la-republica-dominicana-y-espana/',
    },
    focus: {
      es: 'La visita pasa de las salas dedicadas a la programación actual al patio del antiguo Colegio Gorjón. Observa la fila de columnas para leer el trazado del edificio histórico.',
      en: 'The visit moves from rooms devoted to the current program into the former Colegio Gorjón courtyard. Follow the row of columns to read the historic building’s layout.',
      zh: '从当期展览所在的展厅走到旧戈尔洪学院庭院，顺着一列柱子看过去，就能辨认历史建筑原有的空间格局。',
    },
    walk: {
      es: 'Después de la exposición, sal a Meriño y vuelve hacia Parque Colón. Si llegas desde el Malecón, haz el tramo inverso y busca primero la esquina con Arzobispo Portes.',
      en: 'After the exhibition, return to Meriño and walk back toward Parque Colón. Coming from the Malecón, reverse the route and look first for the Arzobispo Portes corner.',
      zh: '看完展后回到梅里尼奥街，往哥伦布公园方向步行。从滨海大道过来则反向走，先找大主教波尔特斯街的交角。',
    },
    photo: {
      es: 'En el patio, si el centro permite fotografiar, usa el borde del corredor para incluir la secuencia de columnas y el espacio abierto.',
      en: 'In the courtyard, when photography is permitted, use the edge of the corridor to frame the row of columns and the open space.',
      zh: '庭院允许拍照时，可站在廊道边缘，把成排柱子和开阔院落一起收入画面。',
    },
    question: {
      es: '¿Puedo combinar una exposición y un concierto en la misma parada?',
      en: 'Can I pair an exhibition and a concert in one stop?',
      zh: '可以一次看展再听音乐会吗？',
    },
    answer: {
      es: 'Elige primero el concierto en la agenda y deja margen para recorrer la muestra antes de su hora de inicio. Confirma el acceso en la ficha de cada actividad.',
      en: 'Pick the concert from the program first, then allow time for the exhibition before it starts. Check the entry details for each event.',
      zh: '先在节目表选定音乐会，再把看展安排在开演前。展览与演出各自的入场方式以活动页面为准。',
    },
  },
  'iglesia-santa-barbara': {
    mapName: 'Iglesia de Santa Bárbara, Ciudad Colonial',
    focus: {
      es: 'Las torres de distinta altura enmarcan tres arcos de ladrillo. Fíjate en los dos arcos cerrados y en el contraste con la piedra de las torres.',
      en: 'The uneven towers frame three brick arches. Pick out the two closed arches and the contrast with the stone of the towers.',
      zh: '高低不一的塔楼夹着三道砖拱。先找两道封闭的盲拱，再对照拱门的红砖与塔楼的石料。',
    },
    walk: {
      es: 'Empieza en Plaza de España y toma el tramo norte de Isabel La Católica hacia el barrio de Santa Bárbara. Tras ver la fachada, regresa por la misma calle hacia las Atarazanas.',
      en: 'Start at Plaza de España and follow the northern stretch of Isabel La Católica into the Santa Bárbara neighborhood. After seeing the façade, return along the same street toward the Atarazanas.',
      zh: '从西班牙广场走伊莎贝尔天主教女王街北段，进入圣芭芭拉街区。看完教堂立面，可沿原路走回皇家船坞博物馆一带。',
    },
    photo: {
      es: 'Toma primero la fachada completa. En una segunda foto, acércate desde la acera para mostrar la diferencia entre la piedra y el ladrillo.',
      en: 'Take a full view of the façade first. For a second shot, move closer along the pavement to show the contrast between stone and brick.',
      zh: '先拍完整立面，再沿人行道走近取一张局部，让石墙和红砖的纹理都看得清。',
    },
    question: {
      es: '¿Qué relación tiene el templo con Juan Pablo Duarte?',
      en: 'How is the church connected to Juan Pablo Duarte?',
      zh: '教堂和胡安·巴勃罗·杜阿尔特有什么关系？',
    },
    answer: {
      es: 'Fue bautizado aquí. Para continuar el paseo por lugares vinculados a Duarte, añade la plaza que lleva su nombre en la Ciudad Colonial.',
      en: 'He was baptized here. To continue a walk through places connected to Duarte, add the Colonial City square named after him.',
      zh: '杜阿尔特曾在这里受洗。想继续走访与他有关的地点，可把老城里以他命名的杜阿尔特公园也排进去。',
    },
  },

  "museo-de-las-casas-reales": {
    "mapName": "Museo de las Casas Reales",
    "focus": {
      "es": "El antiguo conjunto de la Real Audiencia conserva la escala de las instituciones coloniales. Observa el paso de la calle al patio antes de entrar a las salas.",
      "en": "The former Royal Court complex conveys the scale of colonial institutions. Notice the transition from the street to the courtyard before entering the galleries.",
      "zh": "皇家审理院旧址保留了殖民行政建筑的尺度。走进展厅前，先留意狭窄街道如何过渡到开阔庭院。"
    },
    "walk": {
      "es": "Desde Plaza de España, sube por Las Damas hasta el museo. Al salir, continúa por la misma calle hacia el Panteón Nacional.",
      "en": "From Plaza de España, follow Las Damas uphill to the museum. Afterward, continue along the same street to the National Pantheon.",
      "zh": "从西班牙广场沿贵妇街上行至博物馆，出馆后沿同一条街继续走到国家先贤祠。"
    },
    "photo": {
      "es": "Desde Las Damas, encuadra la portada con el muro de piedra y deja libre el acceso.",
      "en": "From Las Damas, frame the doorway against the stone wall and keep the entrance clear.",
      "zh": "从贵妇街拍石墙与门廊，给入口留出通道。"
    },
    "question": {
      "es": "¿En qué se diferencia de las Atarazanas Reales?",
      "en": "How does it differ from the Royal Shipyards Museum?",
      "zh": "这里与皇家船坞博物馆看点有什么不同？"
    },
    "answer": {
      "es": "Aquí la visita se centra en el gobierno y la vida colonial. En las Atarazanas, el recorrido gira alrededor de naufragios y arqueología subacuática.",
      "en": "This museum focuses on colonial government and life. At the Royal Shipyards, the exhibits center on shipwrecks and underwater archaeology.",
      "zh": "这里主要看殖民时期的行政与生活。皇家船坞博物馆则以沉船和水下考古为主。"
    }
  },
  "casa-de-tostado": {
    "mapName": "Museo de la Familia Dominicana (Casa de Tostado)",
    "focus": {
      "es": "Comienza en la esquina para localizar la ventana de dos arcos. La casa y su colección cuentan historias diferentes: la arquitectura es colonial y la exposición se dedica a la vida doméstica del siglo XIX.",
      "en": "Start at the corner to find the two-arched window. The house and its collection tell different stories: the architecture is colonial and the exhibition focuses on nineteenth-century home life.",
      "zh": "先从街角找双拱窗。建筑本身属于殖民时期，馆内收藏则聚焦 19 世纪的家庭生活，两段历史可以分开看。"
    },
    "walk": {
      "es": "Desde Parque Colón, baja por Meriño hasta Padre Billini. Para continuar por el casco antiguo, sigue esa calle hacia el convento de los Dominicos.",
      "en": "From Parque Colón, follow Meriño downhill to Padre Billini. Continue along Padre Billini toward the Dominican Convent to extend the old-city walk.",
      "zh": "从哥伦布公园沿梅里尼奥街下行至帕德雷·比利尼街。看完后可沿比利尼街继续走向多明我会修道院。"
    },
    "photo": {
      "es": "Desde la acera, separa la ventana doble del resto de la fachada con un encuadre vertical. Dentro del museo, evita el flash. Llama al museo antes de hacer un viaje solo para recorrer el interior.",
      "en": "From the pavement, isolate the twin window in a vertical frame. Inside the museum, keep the flash off. Call the museum before making a trip specifically to see the interior.",
      "zh": "在人行道上竖拍双拱窗，把它从立面的其他元素中突出出来。进馆拍照请关闭闪光灯。若专程来看室内展览，出门前先致电博物馆。"
    },
    "question": {
      "es": "¿Puedo entrar con un bolso grande o un paraguas?",
      "en": "Can I enter with a large bag or an umbrella?",
      "zh": "可以带大包或雨伞进馆吗？"
    },
    "answer": {
      "es": "El reglamento del museo excluye bolsos, paquetes y paraguas. Deja esos objetos en el alojamiento antes de hacer el recorrido a pie.",
      "en": "The museum rules exclude bags, packages and umbrellas. Leave those items at your accommodation before setting out on foot.",
      "zh": "馆方规定包袋、包裹和雨伞不能带入。步行出发前，可先把这些物品留在住宿处。"
    }
  },
  "faro-a-colon": {
    "mapName": "Faro a Colón, Avenida Mirador del Este",
    "focus": {
      "es": "El conjunto de hormigón se organiza en cruz. Desde la explanada se aprecia la longitud del edificio; en el interior, divide la visita entre el monumento conmemorativo y las salas de exposición.",
      "en": "The concrete complex is laid out as a cross. From the forecourt, take in the length of the building; inside, divide your time between the memorial and the exhibition rooms.",
      "zh": "混凝土建筑采用十字平面。先在前广场看建筑的长轴，进馆后，把时间分给纪念空间与展厅。"
    },
    "walk": {
      "es": "Desde la Ciudad Colonial, cruza el Ozama en vehículo y pide que te dejen en el acceso del museo de la avenida Mirador del Este. Desde allí, cruza la explanada a pie.",
      "en": "From the Colonial City, cross the Ozama by vehicle and ask for the museum entrance on Avenida Mirador del Este. Cross the forecourt on foot from there.",
      "zh": "从殖民城乘车过奥萨马河，请司机在东观景大道的博物馆入口下客。到达后步行穿过前广场。"
    },
    "photo": {
      "es": "Para captar el volumen, aléjate hacia el borde de la explanada. Un encuadre ligeramente lateral muestra mejor la longitud que una toma frontal cerrada.",
      "en": "For a sense of scale, move toward the edge of the forecourt. A slightly angled view shows the building’s length better than a tight front-on shot.",
      "zh": "想拍出体量，可退到前广场边缘。稍带侧角的画面比正面近拍更容易表现建筑长度。"
    },
    "question": {
      "es": "¿Hay visitas guiadas en otros idiomas?",
      "en": "Are guided visits available in other languages?",
      "zh": "有其他语言的导览吗？"
    },
    "answer": {
      "es": "El museo ofrece guías gratuitos en varios idiomas. Pregunta por el idioma que necesitas al llegar, antes de comenzar el recorrido por las salas.",
      "en": "The museum offers free guiding in several languages. Ask for your preferred language on arrival before starting through the galleries.",
      "zh": "博物馆提供多语种免费导览。到场后先询问所需语种，再开始走展厅。"
    }
  },
  "museo-de-historia-y-geografia": {
    "mapName": "Museo Nacional de Historia y Geografía, Plaza de la Cultura",
    "focus": {
      "es": "El recorrido abarca desde la época precolombina hasta la República. Elige primero un periodo y usa las salas siguientes para situarlo en una secuencia histórica.",
      "en": "The galleries span the pre-Columbian era through the Dominican Republic. Pick one period first and use the following rooms to place it in historical sequence.",
      "zh": "展览覆盖前哥伦布时期到共和国历史。先挑一个想了解的时期，再顺着后续展厅把它放进时间线。"
    },
    "walk": {
      "es": "Desde la estación Casandra Damirón, entra a la Plaza de la Cultura y sigue las señales del Museo Nacional de Historia y Geografía. Si vas en taxi, indica el nombre completo para llegar al recinto correcto.",
      "en": "From Casandra Damirón station, enter Plaza de la Cultura and follow the signs for the National Museum of History and Geography. If taking a taxi, give the full museum name to reach the right building.",
      "zh": "从卡桑德拉·达米龙站进入文化广场，沿标牌找国家历史与地理博物馆。打车时说出全名，避免下错馆。"
    },
    "photo": {
      "es": "Antes de entrar, toma una foto de la señal del museo y el frente del edificio desde el área peatonal de la plaza.",
      "en": "Before going in, photograph the museum sign and frontage from the pedestrian area of the plaza.",
      "zh": "入馆前可在广场步行区取景，把博物馆标牌与建筑正面一同拍进去。"
    },
    "question": {
      "es": "¿Qué tarifa se aplica a los niños y estudiantes?",
      "en": "What are the child and student prices?",
      "zh": "儿童和学生票怎么收？"
    },
    "answer": {
      "es": "La tarifa publicada es RD$20 para niños y estudiantes de colegios o universidades, y RD$10 para alumnos de escuelas públicas.",
      "en": "The published rate is RD$20 for children and private-school or university students, and RD$10 for public-school students.",
      "zh": "公布的票价为儿童、私立学校及大学学生 RD$20，公立学校学生 RD$10。"
    }
  },

  "iglesia-san-miguel": {
    "mapName": "Iglesia de San Miguel, Ciudad Colonial",
    "focus": {
      "es": "Las dos portadas son sobrias. Desde la esquina, busca los perfiles de piedra y la espadaña antes de seguir hacia San Francisco.",
      "en": "Both doorways are restrained. From the corner, look for the stone profiles and bell gable before continuing toward San Francisco.",
      "zh": "两道门廊装饰简洁。从街角先看石雕轮廓和钟墙，再接着走向圣弗朗西斯科修道院遗址。"
    },
    "walk": {
      "es": "Desde las ruinas de San Francisco, sigue Juan Isidro Pérez hasta José Reyes.",
      "en": "From the San Francisco ruins, follow Juan Isidro Pérez to José Reyes.",
      "zh": "从圣弗朗西斯科修道院遗址沿胡安·伊西德罗·佩雷斯街走到何塞·雷耶斯街。"
    },
    "photo": {
      "es": "Primero encuadra la espadaña desde la acera opuesta. En una toma más cerrada, muestra cómo cambia la piedra entre el marco del portal y el muro.",
      "en": "Frame the bell gable from the opposite pavement first. For a closer shot, show how the stone changes from the doorway surround to the wall.",
      "zh": "先从对面人行道拍钟墙，再取一张局部，表现门框石料与外墙的质感差异。"
    },
    "question": {
      "es": "¿Qué se aprecia sin entrar al templo?",
      "en": "What can I see without entering the church?",
      "zh": "从外面参观能看到什么？"
    },
    "answer": {
      "es": "La mampostería, la espadaña y las dos portadas se aprecian desde las aceras del cruce.",
      "en": "The masonry, bell gable and two doorways are visible from the pavements at the intersection.",
      "zh": "在交叉口两侧的人行道上，可以看石墙、钟墙和两道门廊。"
    },
    "featured": true,
    "extraQuestion": {
      "es": "¿Puedo enlazar la iglesia con las ruinas de San Francisco?",
      "en": "Can I combine the church with the San Francisco ruins?",
      "zh": "可以和圣弗朗西斯科修道院遗址一起走吗？"
    },
    "extraAnswer": {
      "es": "Sí. Después de ver las dos portadas, sigue Juan Isidro Pérez hasta el entorno de las ruinas.",
      "en": "Yes. After seeing the two doorways, follow Juan Isidro Pérez toward the ruins.",
      "zh": "可以。看完两道门廊，沿胡安·伊西德罗·佩雷斯街走向修道院遗址。"
    }
  },
  "iglesia-del-carmen": {
    "mapName": "Iglesia Nuestra Señora del Carmen, Ciudad Colonial",
    "focus": {
      "es": "El ladrillo tallado enmarca la puerta, la hornacina guarda la imagen de la Virgen y la reja marca el límite con la plazoleta.",
      "en": "Carved brick frames the doorway, the niche holds the Virgin figure, and the iron railing marks the edge of the square.",
      "zh": "砖雕围绕门廊，壁龛中安放圣母像，铁栏把教堂前庭与小广场分开。"
    },
    "walk": {
      "es": "Desde Puerta del Conde, entra en la Ciudad Colonial y busca la esquina de Sánchez con Arzobispo Nouel.",
      "en": "From Puerta del Conde, enter the Colonial City and head for Sánchez at Arzobispo Nouel.",
      "zh": "从孔德门进入殖民城，走到桑切斯街与大主教诺埃尔街的交角。"
    },
    "photo": {
      "es": "Desde la plazoleta, toma primero la fachada con su reja. Después encuadra en vertical el portal y la hornacina sin bloquear la entrada.",
      "en": "From the square, take a wide view of the façade and railing first. Then frame the portal and niche vertically without blocking the entrance.",
      "zh": "在小广场上先把立面和铁栏一起拍进去，再竖拍门廊与壁龛，给入口留出通道。"
    },
    "question": {
      "es": "¿Dónde está la imagen de la Virgen en la fachada?",
      "en": "Where is the Virgin figure on the façade?",
      "zh": "立面上的圣母像在哪里？"
    },
    "answer": {
      "es": "Está en la hornacina de piedra encima de la portada. Puedes verla desde la plazoleta sin entrar al templo.",
      "en": "It sits in the stone niche above the doorway. You can see it from the square without entering the church.",
      "zh": "圣母像在入口上方的石质壁龛内，从小广场就能看到。"
    },
    "featured": true,
    "extraQuestion": {
      "es": "¿Puedo llegar a pie desde Puerta del Conde?",
      "en": "Can I walk here from Puerta del Conde?",
      "zh": "可以从孔德门步行过来吗？"
    },
    "extraAnswer": {
      "es": "Sí. Entra en la Ciudad Colonial por El Conde, gira por Sánchez hacia Arzobispo Nouel y busca la plazoleta del Carmen.",
      "en": "Yes. Enter the Colonial City via El Conde, take Sánchez toward Arzobispo Nouel and look for Plazoleta del Carmen.",
      "zh": "可以。沿孔德街进入殖民城，转入桑切斯街往大主教诺埃尔街走，找到加尔默罗小广场。"
    }
  },
  "museo-juan-pablo-duarte": {
    "mapName": "Museo Juan Pablo Duarte (Instituto Duartiano)",
    "focus": {
      "es": "Usa los documentos familiares para situar a Duarte en su época y recorre después las escenas de cera y los dioramas de la independencia.",
      "en": "Use the family documents to place Duarte in his time, then move on to the wax scenes and independence dioramas.",
      "zh": "先用家族文件理解杜阿尔特所处的时代，再看蜡像场景和讲述独立历程的立体模型。"
    },
    "walk": {
      "es": "Desde Plaza de España, sigue Isabel La Católica hacia el barrio de Santa Bárbara y localiza el Instituto Duartiano en el número 308.",
      "en": "From Plaza de España, follow Isabel La Católica toward Santa Bárbara and find the Instituto Duartiano at number 308.",
      "zh": "从西班牙广场沿伊莎贝尔天主教女王街向圣芭芭拉街区走，找到 308 号的杜阿尔特研究院。"
    },
    "photo": {
      "es": "Haz una toma amplia de la entrada con el rótulo del Instituto y el número 308. Si quieres fotografiar paneles o dioramas, pregunta en recepción antes de comenzar.",
      "en": "Take a wide shot of the entrance with the institute sign and number 308. Ask at reception before photographing panels or dioramas.",
      "zh": "先拍一个包含研究院招牌和 308 门牌的入口全景。想拍展板或立体模型，入馆时先问接待处。"
    },
    "question": {
      "es": "¿Hay que pagar entrada al museo?",
      "en": "Is there an admission charge?",
      "zh": "博物馆收费吗？"
    },
    "answer": {
      "es": "El Instituto Duartiano ofrece la visita gratuita, de martes a domingo. Para una visita de grupo, usa el contacto del Instituto.",
      "en": "The Instituto Duartiano offers free visits Tuesday through Sunday. For a group visit, use the institute’s contact details.",
      "zh": "杜阿尔特研究院提供周二至周日的免费参观。团体到访可提前联系研究院。"
    },
    "featured": true,
    "extraQuestion": {
      "es": "¿Dónde está la entrada del museo de cera?",
      "en": "Where is the entrance to the wax museum?",
      "zh": "蜡像展从哪里进去？"
    },
    "extraAnswer": {
      "es": "Dirígete a Isabel La Católica 308, sede del Instituto Duartiano. El museo de cera forma parte de ese conjunto.",
      "en": "Go to the Instituto Duartiano at Isabel La Católica 308. The wax museum is part of that complex.",
      "zh": "到伊莎贝尔天主教女王街 308 号的杜阿尔特研究院，蜡像馆位于同一馆区内。"
    }
  },

  "acuario-nacional": {
    "questionSource": "https://acuarionacional.gob.do/acuario-nacional-informa-sobre-cierre-temporal-del-area-el-tunel-por-proceso-de-remodelacion/",
    "mapName": "Acuario Nacional de la República Dominicana, Sans Souci",
    "focus": {
      "es": "Las salas separan fauna marina y de agua dulce. Con niños, compara una especie de cada ambiente y termina con una pausa en las áreas verdes.",
      "en": "The galleries separate marine and freshwater animals. With children, compare one species from each habitat and finish with a break in the grounds.",
      "zh": "海水和淡水展区分别布置。带孩子时可各选一种动物做对比，最后到室外绿地歇一会儿。"
    },
    "walk": {
      "es": "Desde la Ciudad Colonial, cruza el Ozama en vehículo y marca Avenida España 75, Sans Souci. Desde la entrada, empieza por las salas de agua marina y sigue hacia la de agua dulce.",
      "en": "From the Colonial City, cross the Ozama by road and use Avenida España 75 in Sans Souci. Start with the marine galleries and continue to the freshwater gallery.",
      "zh": "从殖民城乘车过奥萨马河，定位桑苏西的西班牙大道 75 号。入馆先看海水展厅，再走到淡水展厅。"
    },
    "photo": {
      "es": "Ponte un poco de lado frente al vidrio y espera a que el pez cruce una zona sin reflejos.",
      "en": "Stand slightly to one side of the glass and wait for a fish to cross an area without reflections.",
      "zh": "站在玻璃侧前方，等鱼游到反光较少的区域再拍。"
    },
    "question": {
      "es": "¿Se puede entrar al túnel subacuático?",
      "en": "Can I visit the underwater tunnel?",
      "zh": "水下隧道可以进去吗？"
    },
    "answer": {
      "es": "El acuario anunció el cierre del túnel durante la remodelación. Para tu recorrido, da prioridad a las salas marinas y de agua dulce y a las áreas verdes.",
      "en": "The aquarium announced that the tunnel would close during renovation. Plan your route around the marine and freshwater galleries and the grounds.",
      "zh": "馆方公告水下隧道在翻修期间关闭。游览可优先安排海水展厅、淡水展厅和室外绿地。"
    },
    "extraQuestion": {
      "es": "¿Puedo llevar comida para los niños?",
      "en": "Can I bring food for the children?",
      "zh": "可以自带孩子的食物进馆吗？"
    },
    "extraAnswer": {
      "es": "El recinto no admite alimentos ni bebidas del exterior. Dentro hay una cafetería para comprar refrigerios.",
      "en": "Outside food and drinks are prohibited. There is a cafeteria on site for refreshments.",
      "zh": "馆内禁止带入外食和饮料，需要加餐可到馆内咖啡厅。"
    }
  },
  "los-tres-ojos": {
    "mapName": "Parque Nacional Los Tres Ojos, Santo Domingo Este",
    "focus": {
      "es": "Compara la luz que entra por las aberturas con las paredes de caliza que rodean las lagunas. El recorrido cambia de perspectiva en cada descanso de la escalera.",
      "en": "Compare the light entering through openings with the limestone walls around the lagoons. Each stair landing gives a different perspective.",
      "zh": "留意洞口直射光和潭边石灰岩壁的对比。沿石阶下降时，每个休息平台看到的潭面角度都不同。"
    },
    "walk": {
      "es": "Llega a la entrada de avenida Las Américas, baja por los escalones señalizados y deja tiempo para el regreso. Para añadir la cuarta laguna, sigue las señales hacia el embarque junto a La Nevera.",
      "en": "Use the Avenida Las Américas entrance, descend the marked steps and allow time to climb back. For the fourth lagoon, follow signs to the raft by La Nevera.",
      "zh": "从美洲大道入口进园，沿标示石阶下行，给爬回地面留足时间。想去第四座湖，按指示走到冰窖湖旁的木筏登船处。"
    },
    "photo": {
      "es": "En los descansos, apoya la toma en el contraste entre roca oscura y agua iluminada. Deja el pasamanos libre para otros visitantes.",
      "en": "At a landing, frame the contrast between dark rock and sunlit water. Keep the handrail clear for other visitors.",
      "zh": "在休息平台用暗色洞壁衬托受光潭面取景，给其他游客留出扶栏通行的空间。"
    },
    "question": {
      "es": "¿La balsa es indispensable para ver las tres lagunas de la cueva?",
      "en": "Do I need the raft to see the three cave lagoons?",
      "zh": "一定要坐木筏才能看到洞里的三座湖吗？"
    },
    "answer": {
      "es": "Las tres lagunas interiores se recorren a pie. La balsa es un tramo opcional hacia la cuarta laguna y se paga aparte.",
      "en": "The three cave lagoons are on the walking route. The raft is an optional extra to reach the fourth lagoon and costs separately.",
      "zh": "步行路线可看洞内三座湖。木筏是通往第四座湖的可选行程，需要另付费。"
    },
    "extraQuestion": {
      "es": "¿Qué hago si alguien del grupo evita las escaleras?",
      "en": "What if someone in our group avoids stairs?",
      "zh": "同行者不方便走台阶，怎么安排？"
    },
    "extraAnswer": {
      "es": "Acuerden un punto de encuentro arriba antes de bajar. La visita a las lagunas de la cueva incluye un descenso y un ascenso por escalones.",
      "en": "Agree on a meeting point above ground before descending. Visiting the cave lagoons means taking stairs down and back up.",
      "zh": "下洞前先在地面约好会合点。参观洞内湖需要走石阶下去，并沿台阶回到地面。"
    }
  },
  "zoologico-nacional": {
    "mapName": "Parque Zoológico Nacional ZOODOM, Arroyo Hondo",
    "focus": {
      "es": "El tren permite ver un tramo amplio del parque. Si vas a pie, escoge unas pocas paradas y compara los refugios, la sombra y el espacio de cada recinto.",
      "en": "The train covers a broad stretch of the zoo. On foot, pick a few stops and compare the shelter, shade and space in each enclosure.",
      "zh": "园内小火车适合先看较大范围。步行则可挑几处展区，比较动物躲藏、避阴和活动的空间。"
    },
    "walk": {
      "es": "Pide que te dejen en el acceso del zoológico en Arroyo Hondo. Pasa primero por caja y decide allí si vas a tomar el tren o a seguir el recorrido a pie.",
      "en": "Ask to be dropped at the zoo entrance in Arroyo Hondo. Go to the ticket office first and choose the train or a walking visit there.",
      "zh": "在阿罗约翁多的动物园入口下车，先到售票处，再决定乘小火车还是步行逛园。"
    },
    "photo": {
      "es": "Desde la zona habilitada, espera a que el animal se acerque a una abertura visual. Usa el zoom para evitar acercarte a la barrera.",
      "en": "From the designated viewing area, wait for the animal to move into a clear sightline. Use zoom instead of moving toward the barrier.",
      "zh": "在指定观赏区等动物走到视线无遮挡的位置，再用变焦取景，无需靠近围栏。"
    },
    "question": {
      "es": "¿Es obligatorio tomar el tren?",
      "en": "Do we have to take the train?",
      "zh": "必须坐园内小火车吗？"
    },
    "answer": {
      "es": "El zoológico permite recorrerlo a pie. El tren es otra forma de conocer el parque y su servicio tiene tarifa propia publicada por ZOODOM.",
      "en": "The zoo allows visits on foot. The train is another way to see the park and ZOODOM lists pricing for that service.",
      "zh": "可以步行逛园。小火车是另一种游览方式，动物园单独公布了含小火车的服务价格。"
    },
    "extraQuestion": {
      "es": "¿A qué hora cierra la taquilla del recorrido en tren?",
      "en": "When does the train visit ticket office close?",
      "zh": "小火车参观服务几点停止售票？"
    },
    "extraAnswer": {
      "es": "La ficha de visitas indica cierre de boletería a las 15:30. Deja margen para llegar a caja antes de esa hora.",
      "en": "The zoo’s visit listing gives a 15:30 ticket-office cutoff. Allow time to reach the ticket counter before then.",
      "zh": "动物园参观服务页列出的售票截止时间为 15:30，请留出到达售票处的时间。"
    }
  },
  "jardin-botanico": {
    "mapName": "Jardín Botánico Nacional Dr. Rafael María Moscoso",
    "focus": {
      "es": "Contrasta el puente y el estanque del jardín japonés con una colección botánica donde puedas leer los rótulos de las especies.",
      "en": "Compare the Japanese garden’s bridge and pond with a botanical collection where you can read the species labels.",
      "zh": "先看日式庭园的小桥和水池，再到植物收藏区读物种标牌，对照两种园林的栽植方式。"
    },
    "walk": {
      "es": "Entra por el acceso de República de Colombia con Los Próceres, consulta el plano del jardín y deja margen para volver al mismo punto si vas a tomar un taxi.",
      "en": "Enter at República de Colombia and Los Próceres, consult the garden map and allow time to return to the same entrance for a taxi.",
      "zh": "从哥伦比亚共和国大道与洛斯普罗塞雷斯大道一侧的入口进入，先看园区图。打车离开要留时间走回同一入口。"
    },
    "photo": {
      "es": "En la orilla, coloca el puente fuera del centro y deja que el reflejo ocupe la parte inferior del encuadre.",
      "en": "From the bank, place the bridge off center and leave the lower part of the frame for its reflection.",
      "zh": "站在水岸，把小桥放在画面偏侧的位置，将下方留给水中倒影。"
    },
    "question": {
      "es": "¿Puedo hacer un picnic en el jardín japonés?",
      "en": "Can I have a picnic in the Japanese garden?",
      "zh": "可以在日式庭园野餐吗？"
    },
    "answer": {
      "es": "El jardín japonés no admite comida. Haz allí la visita al puente y al estanque y usa las zonas que indica el Jardín Botánico para el picnic.",
      "en": "Food is prohibited in the Japanese garden. Visit the bridge and pond there and use the botanical garden’s designated picnic areas instead.",
      "zh": "日式庭园内禁止带入食物，可在里面看桥和水池。野餐请使用植物园指定区域。"
    },
    "extraQuestion": {
      "es": "¿Qué priorizo si solo tengo una hora?",
      "en": "What should I prioritize if I have only an hour?",
      "zh": "只有一小时怎么安排？"
    },
    "extraAnswer": {
      "es": "Elige el jardín japonés como parada principal y reserva parte de la hora para volver a la entrada. Deja las colecciones alejadas para una visita más larga.",
      "en": "Make the Japanese garden your main stop and set aside part of the hour to return to the entrance. Save the farther collections for a longer visit.",
      "zh": "把日式庭园作为主站，并预留走回入口的时间。离入口较远的植物收藏区可留到下次细逛。"
    }
  },

  "iglesia-santa-clara": {
    "mapName": "Iglesia y Convento de Santa Clara",
    "focus": {
      "es": "Compara el muro continuo con la portada: su escala discreta ayuda a entender el carácter conventual del conjunto.",
      "en": "Compare the unbroken wall with the doorway. Its modest scale helps explain the building’s convent origins.",
      "zh": "对照连续的外墙和尺寸不大的门廊，可以看出这处修道院建筑克制的风格。"
    },
    "walk": {
      "es": "Desde Parque Duarte, sigue Padre Billini hacia Isabel La Católica y compara la escala de la portada con la del muro conventual.",
      "en": "From Parque Duarte, follow Padre Billini to Isabel La Católica and compare the scale of the doorway with the convent wall.",
      "zh": "从杜阿尔特公园沿帕德雷·比利尼街走到路口，对照小巧门廊与修道院外墙的尺度。"
    },
    "photo": {
      "es": "Encuadra la portada y el tramo de muro desde la esquina pública, dejando libre el paso.",
      "en": "Frame the doorway and wall from the public corner without blocking the pavement.",
      "zh": "从公共街角取景，把门廊和一段外墙放在同一画面，给行人让出通道。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Parque Duarte y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Parque Duarte using the directions in the itinerary.",
      "zh": "下一站可安排杜阿尔特公园，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿Dónde conviene detenerse para ver la iglesia?",
      "en": "Where should I stop to see the church?",
      "zh": "走到哪里最方便看教堂？"
    },
    "extraAnswer": {
      "es": "Haz la parada en la esquina de Padre Billini e Isabel La Católica. Desde la acera puedes ver la portada sin ocupar el acceso.",
      "en": "Stop at Padre Billini and Isabel La Católica. The doorway is visible from the pavement without standing in the entrance.",
      "zh": "在帕德雷·比利尼街与伊莎贝尔天主教女王街交角停留，从人行道就能看到门廊。"
    },
    "architecture": {
      "es": "La iglesia conventual tiene una nave y un coro alto; la fachada sobria se lee mejor desde el cruce de las dos calles.",
      "en": "The convent church has a single nave and a high choir. The restrained street front is best read from the intersection.",
      "zh": "修道院教堂采用单殿布局，设有高处唱诗席。从两街交角看，临街立面尤其简洁。"
    },
    "experience": {
      "es": "Haz una parada breve para mirar la portada y luego sigue por Padre Billini hacia Parque Duarte.",
      "en": "Take a short stop to look closely at the doorway, then follow Padre Billini toward Parque Duarte.",
      "zh": "停下来细看门廊，再沿帕德雷·比利尼街走向杜阿尔特公园。"
    }
  },
  "capilla-los-remedios": {
    "mapName": "Capilla de los Remedios",
    "focus": {
      "es": "Mira el arco de ladrillo desde Las Damas: su tamaño contrasta con la fachada institucional de las Casas Reales, al otro lado de la calle.",
      "en": "Study the brick arch from Las Damas. Its small scale contrasts with the institutional frontage of the Royal Houses across the street.",
      "zh": "从贵妇街看砖拱入口，再对照街对面皇家宫殿博物馆的宏大立面。"
    },
    "walk": {
      "es": "Desde las Casas Reales, sigue Las Damas y detente junto a Mercedes para ver de cerca el contorno del arco.",
      "en": "From the Royal Houses, follow Las Damas and stop by Mercedes to look closely at the curve of the arch.",
      "zh": "从皇家宫殿博物馆沿贵妇街走到梅塞德斯街口，停下来细看砖拱轮廓。"
    },
    "photo": {
      "es": "Desde la acera, centra el portal y deja margen para mostrar la proporción de la fachada.",
      "en": "From the pavement, center the portal and leave enough space to show the proportions of the façade.",
      "zh": "在人行道上以门廊为中心，留出两侧空间表现立面比例。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Museo de las Casas Reales y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Museum of the Royal Houses using the directions in the itinerary.",
      "zh": "下一站可安排王室官署博物馆，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿Qué relación tiene con las Casas Reales?",
      "en": "How does the chapel relate to the Royal Houses?",
      "zh": "小堂和皇家宫殿博物馆有什么关系？"
    },
    "extraAnswer": {
      "es": "Están frente a frente. La capilla perteneció a la familia Dávila; el edificio de las Casas Reales albergaba instituciones coloniales.",
      "en": "They face each other. The chapel belonged to the Dávila family, while the Royal Houses accommodated colonial institutions.",
      "zh": "两处隔街相望。小堂曾属达维拉家族，皇家宫殿建筑则曾是殖民机构所在地。"
    },
    "architecture": {
      "es": "El ladrillo del arco destaca dentro de la fachada compacta. El tamaño del recinto corresponde al origen familiar de la capilla de los Dávila.",
      "en": "The brick arch stands out on the compact façade. The small scale reflects the chapel’s origins with the Dávila family.",
      "zh": "砖拱在紧凑立面上很醒目。小堂的尺度与它原为达维拉家族礼拜空间的用途相符。"
    },
    "experience": {
      "es": "Compara las entradas de la capilla y las Casas Reales desde la acera: una marca un recinto familiar y la otra un edificio de gobierno.",
      "en": "Compare the chapel and Royal Houses entrances from the pavement: one served a household chapel and the other a government building.",
      "zh": "站在人行道上对照小堂与皇家宫殿博物馆的入口，可以看出家族礼拜空间与殖民行政建筑的区别。"
    }
  },
  "iglesia-san-lazaro": {
    "mapName": "Iglesia de San Lázaro",
    "focus": {
      "es": "Desde el cruce, observa el encuentro de los distintos materiales de los muros y el contorno del atrio del antiguo conjunto hospitalario.",
      "en": "From the intersection, look at where the wall materials meet and trace the outline of the former hospital complex’s forecourt.",
      "zh": "从交叉口观察墙体上不同材料的交接，再看旧医院建筑群入口前庭的轮廓。"
    },
    "walk": {
      "es": "Desde el entorno de la muralla occidental, entra en el barrio de San Lázaro y ubica el templo en Santomé con Juan Isidro Pérez.",
      "en": "From the western wall area, walk into San Lázaro and look for the church at Santomé and Juan Isidro Pérez.",
      "zh": "从西侧城墙一带走进圣拉萨罗街区，到桑托梅街与胡安·伊西德罗·佩雷斯街交角。"
    },
    "photo": {
      "es": "La vista diagonal desde la esquina reúne el frente y el lateral del templo sin invadir la calzada.",
      "en": "A diagonal view from the corner takes in the front and side while keeping you off the road.",
      "zh": "从街角斜拍可同时看到正面和侧墙，留在人行道上完成取景。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Fuerte de la Concepción y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Fort of La Concepción using the directions in the itinerary.",
      "zh": "下一站可安排康塞普西翁堡，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿Qué queda del antiguo hospital en esta parada?",
      "en": "What can I see of the former hospital at this stop?",
      "zh": "这里还能看到旧医院的什么痕迹？"
    },
    "extraAnswer": {
      "es": "La visita exterior se centra en la iglesia y su atrio. Observa su escala y los muros para situar el templo dentro del antiguo conjunto.",
      "en": "The exterior stop centers on the church and its forecourt. Notice the scale and the walls to place it in the former complex.",
      "zh": "外观参观以教堂和前庭为主。观察它的尺度和墙体，可以理解教堂在旧医院建筑群中的位置。"
    },
    "architecture": {
      "es": "Observa los contrafuertes y el cambio de materiales de los muros; ambos ayudan a leer las distintas intervenciones sobre la iglesia.",
      "en": "Look for the buttresses and changes in wall materials. Both help you read the different phases of work on the church.",
      "zh": "留意扶壁和墙体材料的变化，可以从外观读出教堂历次改建留下的痕迹。"
    },
    "experience": {
      "es": "Rodea la esquina por la acera para ver el frente y el lateral, después sigue hacia la antigua muralla occidental.",
      "en": "Walk around the corner on the pavement for front and side views, then continue toward the old western wall.",
      "zh": "沿人行道绕过街角，分别看教堂正面和侧墙，再继续向旧城西侧防线走。"
    }
  },
  "santuario-altagracia": {
    "mapName": "Santuario Nuestra Señora de la Altagracia",
    "focus": {
      "es": "El campanario alto marca la esquina. Desde allí, sigue el borde hacia las ruinas para ver cómo el templo del siglo XX se integra al entorno del antiguo hospital.",
      "en": "The tall bell tower marks the corner. Follow the edge toward the ruins to see how the twentieth-century church fits alongside the old hospital site.",
      "zh": "先找街角的高钟楼，再沿街走向医院遗址，观察 20 世纪教堂如何与旧医院遗存相接。"
    },
    "walk": {
      "es": "Desde las ruinas del hospital, continúa hasta Hostos con Las Mercedes. Observa cómo cambia el carácter del conjunto entre las ruinas y el templo activo.",
      "en": "From the hospital ruins, continue to Hostos and Las Mercedes to see the shift from the ruins to an active church.",
      "zh": "从医院遗址走到奥斯托斯街与梅塞德斯街口，对照医院遗迹与仍在使用的教堂。"
    },
    "photo": {
      "es": "Usa la esquina opuesta para encuadrar el campanario y el volumen principal juntos.",
      "en": "Use the opposite corner to frame the bell tower and the main building together.",
      "zh": "从斜对面街角取景，把钟楼和教堂主体一起拍进去。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Ruinas del Hospital San Nicolás de Bari y usa la ruta enlazada en el itinerario.",
      "en": "Continue to San Nicolás de Bari Hospital Ruins using the directions in the itinerary.",
      "zh": "下一站可安排圣尼古拉斯医院遗址，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿Es la misma parada que las ruinas del hospital?",
      "en": "Is this the same stop as the hospital ruins?",
      "zh": "圣堂和医院遗址是同一个停留点吗？"
    },
    "extraAnswer": {
      "es": "Son dos paradas contiguas. Ve primero el santuario desde Hostos con Las Mercedes; después recorre el borde de las ruinas por el paso público.",
      "en": "They are two adjoining stops. See the sanctuary from Hostos and Las Mercedes, then follow the public path beside the ruins.",
      "zh": "两处紧挨着。先在奥斯托斯街与梅塞德斯街交角看圣堂，再沿公共通道走到医院遗址旁。"
    },
    "architecture": {
      "es": "El campanario alto pertenece al templo moderno y contrasta con la escala de la capilla histórica incorporada al conjunto.",
      "en": "The tall bell tower belongs to the modern church and contrasts with the scale of the historic chapel incorporated into the complex.",
      "zh": "高钟楼属于较晚建成的教堂，与纳入建筑群的历史小堂形成明显的尺度对比。"
    },
    "experience": {
      "es": "Recorre primero el frente del santuario y luego el tramo junto al hospital antiguo para ver los dos conjuntos en una misma caminata.",
      "en": "See the sanctuary frontage first, then follow the stretch beside the former hospital to take in both sites in one walk.",
      "zh": "先在街角看圣堂正面，再沿旧医院一侧步行，一段路就能看完两处。"
    }
  },
  "fuerte-de-la-concepcion": {
    "mapName": "Fuerte de la Concepción",
    "focus": {
      "es": "El muro del baluarte se entiende mejor al seguir el giro de la calle: fíjate dónde cambia de dirección la defensa en Palo Hincado.",
      "en": "The bastion wall makes more sense as you follow the turn in the street. Look for the change of direction in the defenses on Palo Hincado.",
      "zh": "沿街角走一小段，留意堡墙在帕洛因卡多街如何转折，能更直观地看懂西侧防线。"
    },
    "walk": {
      "es": "Desde Parque Independencia, sigue Palo Hincado al norte hasta Las Mercedes y mira el encuentro del muro con la esquina.",
      "en": "From Independence Park, follow Palo Hincado north to Las Mercedes and look at how the wall meets the corner.",
      "zh": "从独立公园沿帕洛因卡多街往北走至梅塞德斯街，观察堡墙转角接入街道的位置。"
    },
    "photo": {
      "es": "Desde espacio público, toma el muro en diagonal para destacar su grosor y la línea de la calle.",
      "en": "From public space, frame the wall diagonally to show its thickness and the street line.",
      "zh": "从公共步行区斜拍，把墙体厚度与街道走向一起表现出来。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Parque Independencia y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Independence Park using the directions in the itinerary.",
      "zh": "下一站可安排独立公园，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿Cómo lo enlazo con Puerta del Conde?",
      "en": "How can I pair it with Puerta del Conde?",
      "zh": "怎样和孔德门串成一条路线？"
    },
    "extraAnswer": {
      "es": "Desde la puerta, toma Palo Hincado hacia Las Mercedes. Haz la parada en la acera junto al muro y regresa por el mismo eje si vuelves al parque.",
      "en": "From the gate, take Palo Hincado toward Las Mercedes. Stop on the pavement by the wall and retrace the route if returning to the park.",
      "zh": "从孔德门沿帕洛因卡多街往梅塞德斯街走，在堡墙旁的人行道短停。要回独立公园，沿原路折返。"
    },
    "architecture": {
      "es": "La planta angular del baluarte se aprecia siguiendo el giro de la calle y el espesor visible de la mampostería.",
      "en": "The bastion’s angular plan is easier to read as the street turns and the thickness of the masonry comes into view.",
      "zh": "顺着街角走动，可以看清堡垒的折角平面与石墙厚度。"
    },
    "experience": {
      "es": "Compara la función del baluarte con la de Puerta del Conde en la misma ruta por Palo Hincado.",
      "en": "Compare the bastion’s function with Puerta del Conde on the same Palo Hincado walk.",
      "zh": "沿帕洛因卡多街把堡垒和孔德门串起来，观察防御工事和城门各自的用途。"
    }
  },
  "puerta-de-san-diego": {
    "mapName": "Puerta de San Diego",
    "focus": {
      "es": "Fíjate en el arco y en el desnivel hacia el antiguo puerto. Desde la plaza, las escaleras muestran por dónde se conectaban ambos niveles.",
      "en": "Look at the arch and the drop toward the old port. From the square, the steps show how the two levels connect.",
      "zh": "先看城门拱券，再看它与旧港口之间的高度差。从广场能辨认石阶连接上下两层的位置。"
    },
    "walk": {
      "es": "Desde Plaza de España, busca la bajada hacia la avenida del puerto. Si evitas escaleras, contempla el conjunto desde el nivel de la plaza.",
      "en": "From Plaza de España, look for the descent toward the port avenue. If avoiding stairs, view the setting from plaza level.",
      "zh": "从西班牙广场找向港口大道下行的石阶。不方便走台阶时，可留在广场层观察城门的位置。"
    },
    "photo": {
      "es": "Desde un punto peatonal, encuadra el arco y los primeros peldaños para mostrar la conexión entre ambos niveles.",
      "en": "From a pedestrian spot, frame the arch and the first steps to show the link between levels.",
      "zh": "在步行区把拱门和前几级石阶拍进画面，表现上下两层的联系。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Plaza de España y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Plaza de España using the directions in the itinerary.",
      "zh": "下一站可安排西班牙广场，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿Puedo verla sin bajar las escaleras?",
      "en": "Can I see it without descending the steps?",
      "zh": "不下台阶也能看城门吗？"
    },
    "extraAnswer": {
      "es": "Puedes ver el trazado y la bajada desde el nivel de Plaza de España. Para una vista frontal del arco, baja solo por el tramo peatonal habilitado.",
      "en": "You can see the layout and descent from Plaza de España. For a head-on view of the arch, take the designated pedestrian descent.",
      "zh": "留在西班牙广场上层，也能看清城门与下行路线。想正面看拱门，可走开放的步行石阶下去。"
    },
    "architecture": {
      "es": "Un arco atraviesa la muralla hacia el antiguo acceso portuario. Los peldaños son parte de la lectura del conjunto.",
      "en": "An arch cuts through the wall toward the former port approach. The stairs are part of how the ensemble reads.",
      "zh": "拱门穿过城墙，朝向旧港口入口。石阶是理解这处城防建筑的重要线索。"
    },
    "experience": {
      "es": "Empieza arriba en Plaza de España y baja únicamente por el paso habilitado si quieres encuadrar el arco de frente.",
      "en": "Start at Plaza de España above and use the designated descent if you want a head-on view of the arch.",
      "zh": "从上方的西班牙广场开始，想正面看拱门时，只走开放的下行步道。"
    }
  },
  "fuerte-san-jose": {
    "mapName": "Fuerte de San José",
    "focus": {
      "es": "Sigue con la vista el tramo de muro que acompaña al paseo costero y busca el cambio de ángulo del baluarte frente al mar.",
      "en": "Follow the wall that runs alongside the waterfront walk and look for the point where the bastion turns toward the sea.",
      "zh": "沿滨海步道看堡墙走向，再找堡垒朝海转折的位置。"
    },
    "walk": {
      "es": "Sigue Paseo Presidente Billini hasta 19 de Marzo y observa el bastión desde el área peatonal. Continúa luego hacia el monumento a Montesinos.",
      "en": "Follow Paseo Presidente Billini to 19 de Marzo and view the bastion from the pedestrian area. Continue afterward toward the Montesinos monument.",
      "zh": "沿比利尼总统滨海步道走到 3 月 19 日街口，在步行区看堡墙，再前往蒙特西诺斯纪念碑。"
    },
    "photo": {
      "es": "Encuadra la esquina del muro desde el paseo para que se entienda su relación con el mar.",
      "en": "Frame the corner of the wall from the promenade to show its relationship to the sea.",
      "zh": "从步道拍堡墙转角，在画面中留出一段海岸线。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Monumento a Fray Antón de Montesinos y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Monumento a Fray Antón de Montesinos using the directions in the itinerary.",
      "zh": "下一站可安排蒙特西诺斯纪念碑，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿El bastión y el monumento a Montesinos son la misma visita?",
      "en": "Are the bastion and the Montesinos monument the same stop?",
      "zh": "堡垒和蒙特西诺斯纪念碑是同一处吗？"
    },
    "extraAnswer": {
      "es": "Son paradas cercanas. En San José, busca la mampostería defensiva; en Montesinos, la escultura conmemorativa junto al mar.",
      "en": "They are nearby stops. At San José, look for the defensive masonry; at Montesinos, look for the commemorative sculpture by the sea.",
      "zh": "两处相邻。圣何塞堡主要看海防墙体，蒙特西诺斯纪念碑则看海边的纪念雕像。"
    },
    "architecture": {
      "es": "La mampostería del bastión acompaña el perfil de la costa; el cambio de ángulo de su muro separa el frente terrestre del marítimo.",
      "en": "The bastion masonry follows the waterfront profile. The change in wall angle distinguishes its landward and seaward sides.",
      "zh": "石砌堡墙顺着海岸轮廓展开，墙体转角有助于辨认面向陆地和海面的两个方向。"
    },
    "experience": {
      "es": "Haz la parada desde el paseo y continúa hacia Montesinos, donde el foco pasa de la defensa histórica a la escultura conmemorativa.",
      "en": "Stop on the promenade and continue to Montesinos, where the focus shifts from historic defense to commemorative sculpture.",
      "zh": "从滨海步道看完堡墙，再走到蒙特西诺斯纪念碑，把海防遗迹与纪念雕像放在同一段行程。"
    }
  },
  "mercado-modelo": {
    "mapName": "Mercado Modelo",
    "focus": {
      "es": "Usa la fachada de Mella como referencia y compara materiales y acabados en los puestos de artesanía antes de decidir una compra.",
      "en": "Use the Mella frontage to get your bearings, then compare materials and finishes at the craft stalls before buying.",
      "zh": "以梅利亚大道的市场门面辨认方向。买手工艺品前，可在几家摊位对比材料和做工。"
    },
    "walk": {
      "es": "Llega por avenida Mella, entra por el acceso señalizado y compara dos o tres puestos antes de comprar. Luego puedes continuar hacia avenida Duarte.",
      "en": "Arrive on Avenida Mella, use the marked entrance and compare a few stalls before buying. Continue toward Avenida Duarte afterward.",
      "zh": "从梅利亚大道到标示入口，买东西前可先对比两三个摊位。逛完继续往杜阿尔特大道走。"
    },
    "photo": {
      "es": "Fotografía el acceso desde la acera; pide permiso antes de encuadrar un puesto o a sus vendedores.",
      "en": "Photograph the entrance from the pavement and ask before framing a stall or its vendors.",
      "zh": "从人行道拍市场入口。拍摊位或店员前，先征得同意。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Barrio Chino de Santo Domingo y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Santo Domingo Chinatown using the directions in the itinerary.",
      "zh": "下一站可安排圣多明各华人街，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿Cómo sigo hacia el Barrio Chino?",
      "en": "How do I continue to Chinatown?",
      "zh": "怎样继续走到华人街？"
    },
    "extraAnswer": {
      "es": "Sal a avenida Mella, sigue hacia Duarte y busca el arco del corredor comercial. Usa los cruces señalizados.",
      "en": "Exit onto Avenida Mella, walk toward Duarte and look for the arch marking the commercial corridor. Use marked crossings.",
      "zh": "从市场回到梅利亚大道，往杜阿尔特大道方向走，找商业街的牌楼。过街走有标线的位置。"
    },
    "architecture": {
      "es": "El rótulo de la avenida Mella y la escalinata del acceso distinguen el frente del mercado de los comercios de la misma avenida.",
      "en": "The Avenida Mella sign and entrance steps distinguish the market frontage from shops on the avenue.",
      "zh": "梅利亚大道上的市场招牌和入口台阶，使这座市场很容易从沿街商铺中辨认。"
    },
    "experience": {
      "es": "Da una primera vuelta sin comprar y vuelve a los puestos que te interesen para comparar tamaño, material y acabado.",
      "en": "Make a first circuit before buying, then revisit the stalls you like to compare size, material and finish.",
      "zh": "先绕一圈看各家卖什么，再回到中意的摊位比较尺寸、材质和做工。"
    }
  },
  "barrio-chino": {
    "mapName": "Barrio Chino de Santo Domingo",
    "focus": {
      "es": "Usa el arco para situarte y observa cómo los rótulos y escaparates cambian al avanzar por Duarte, sin perder de vista los cruces de la avenida.",
      "en": "Use the arch to get your bearings and watch how signs and storefronts change along Duarte, keeping track of the avenue crossings.",
      "zh": "以牌楼辨认方向，沿杜阿尔特大道看店铺招牌和橱窗的变化，过街留意标线和信号灯。"
    },
    "walk": {
      "es": "Empieza cerca del arco de Duarte con México y avanza por la acera a lo largo del corredor. Si vas al Mercado Modelo, continúa hacia Mella.",
      "en": "Start near the arch at Duarte and México and follow the pavement along the corridor. Continue toward Mella for Mercado Modelo.",
      "zh": "从杜阿尔特大道与墨西哥大道交角的牌楼附近开始，沿人行道逛商铺。去莫德洛市场可往梅利亚大道走。"
    },
    "photo": {
      "es": "Encuadra el arco desde una esquina peatonal y deja visible el eje de la avenida.",
      "en": "Frame the arch from a pedestrian corner with the line of the avenue still visible.",
      "zh": "从人行街角把牌楼和大道的延伸方向一起拍进去。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Mercado Modelo y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Mercado Modelo using the directions in the itinerary.",
      "zh": "下一站可安排莫德洛市场，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿Se puede recorrer sin reservar?",
      "en": "Can I walk through without booking?",
      "zh": "逛街区需要预约吗？"
    },
    "extraAnswer": {
      "es": "El arco y las aceras se recorren libremente. Si el plan incluye una comida, elige el restaurante y su horario por separado.",
      "en": "The arch and pavements are free to explore. If you plan to eat, choose a restaurant and check its hours separately.",
      "zh": "牌楼和公共人行道可直接步行游览。若还要吃饭，再按所选餐馆的营业时间安排行程。"
    },
    "architecture": {
      "es": "El arco sirve de referencia urbana: encuadra el paso hacia el corredor comercial de Duarte sin cerrar el tránsito de la avenida.",
      "en": "The arch is an urban landmark, framing the approach to Duarte’s commercial corridor while leaving avenue traffic open.",
      "zh": "牌楼是街区的地标，为杜阿尔特大道商业走廊标出入口，车流仍从大道经过。"
    },
    "experience": {
      "es": "Haz primero el tramo de escaparates a pie. Si quieres una comida, elige el restaurante según el horario y deja margen para llegar a Mella.",
      "en": "Walk past the storefronts first. If you plan to eat, choose a restaurant by its hours and allow time to reach Mella.",
      "zh": "先沿街步行看橱窗。要吃饭时按餐馆营业时间安排，再给步行到梅利亚大道留一些时间。"
    }
  },
  "plaza-guibia": {
    "mapName": "Plaza Güibia",
    "focus": {
      "es": "La explanada despeja la vista al Caribe. Mira el oleaje desde el paseo y usa el cruce de Máximo Gómez para retomar el lado urbano.",
      "en": "The plaza opens up the view of the Caribbean. Watch the surf from the promenade and use the Máximo Gómez crossing to return to the city side.",
      "zh": "广场打开了面向加勒比海的视野。在步道上看浪，离开时从马克西莫·戈麦斯大道一侧的路口过街。"
    },
    "walk": {
      "es": "Desde Máximo Gómez, usa el cruce señalizado de George Washington. Quédate en la explanada para ver el oleaje y vuelve al mismo cruce al salir.",
      "en": "From Máximo Gómez, use the marked crossing at George Washington. Watch the surf from the plaza and return to the same crossing when leaving.",
      "zh": "从马克西莫·戈麦斯大道走乔治·华盛顿大道的标线过街处。到广场看海，离开时从同一处过街。"
    },
    "photo": {
      "es": "Coloca la línea del mar en el tercio superior y deja la explanada en primer plano.",
      "en": "Place the sea line in the upper third and keep the seafront plaza in the foreground.",
      "zh": "把海平线放在画面上三分之一，让滨海广场留在前景。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Palacio de Bellas Artes y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Palace of Fine Arts using the directions in the itinerary.",
      "zh": "下一站可安排美术宫，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿Cómo enlazo la plaza con Bellas Artes?",
      "en": "How can I continue from the plaza to Bellas Artes?",
      "zh": "从广场怎样接着走到美术宫？"
    },
    "extraAnswer": {
      "es": "Cruza George Washington por el paso señalizado y toma Máximo Gómez hacia el interior, hasta la esquina de avenida Independencia.",
      "en": "Use the marked crossing on George Washington and take Máximo Gómez inland to Avenida Independencia.",
      "zh": "从标线处穿过乔治·华盛顿大道，沿马克西莫·戈麦斯大道往城区走到独立大道交角。"
    },
    "architecture": {
      "es": "La explanada se abre entre George Washington y el Caribe; esa franja peatonal permite mirar el mar fuera de la calzada.",
      "en": "The plaza opens between George Washington and the Caribbean. Its pedestrian space lets you watch the sea away from the road.",
      "zh": "广场开在乔治·华盛顿大道与加勒比海之间，游客可在人行空间里看海，远离车行道。"
    },
    "experience": {
      "es": "Haz una pausa para mirar el oleaje y vuelve por el cruce de Máximo Gómez si vas a seguir hacia el interior de Gazcue.",
      "en": "Pause to watch the surf, then return via the Máximo Gómez crossing if heading inland into Gazcue.",
      "zh": "留一小段时间看浪。接下来往加斯奎街区走，可从马克西莫·戈麦斯大道一侧的路口过街。"
    }
  },
  "museo-del-ron": {
    "mapName": "Museo del Ron Dominicano",
    "focus": {
      "es": "Lee el recorrido en dos pasos: primero la caña como materia prima, después la destilación y el papel del ron en la cultura dominicana.",
      "en": "Read the exhibits in two steps: sugar cane as the raw material, then distillation and the place of rum in Dominican culture.",
      "zh": "可分两段看展：先理解甘蔗作为原料，再了解蒸馏工艺与朗姆酒在多米尼加文化中的位置。"
    },
    "walk": {
      "es": "Busca el número 261 en Isabel La Católica. Recorre primero la parte de museo y comprueba por separado las condiciones de las degustaciones.",
      "en": "Look for number 261 on Isabel La Católica. Start with the museum and check the terms of any tasting separately.",
      "zh": "在伊莎贝尔天主教女王街找 261 号。先看展，想参加品鉴再单独了解预约或费用。"
    },
    "photo": {
      "es": "Desde la calle, incluye el rótulo antiguo y el marco de la puerta.",
      "en": "From the street, frame the old sign with the doorway.",
      "zh": "从街上取景，把旧招牌和门框放在同一张照片里。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Centro Cultural Taíno Casa del Cordón y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Centro Cultural Taíno Casa del Cordón using the directions in the itinerary.",
      "zh": "下一站可安排绳饰之家泰诺文化中心，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿La visita al museo incluye una degustación?",
      "en": "Does a museum visit include a tasting?",
      "zh": "参观博物馆包含品鉴吗？"
    },
    "extraAnswer": {
      "es": "El museo, el bar y las experiencias tienen formatos distintos. Para una degustación, abre su ficha y revisa el precio y la reserva de esa actividad.",
      "en": "The museum, bar and experiences have distinct formats. For a tasting, check that activity’s listing for pricing and reservations.",
      "zh": "博物馆、酒吧和体验活动的安排不同。要参加品鉴，应单独查看该活动的价格和预约方式。"
    },
    "architecture": {
      "es": "La casona colonial reúne salas interiores y un patio. Ese cambio de espacio distingue la parte expositiva de una parada en el bar.",
      "en": "The colonial house brings together indoor rooms and a courtyard. The change in setting distinguishes the exhibition from a stop at the bar.",
      "zh": "殖民时期宅邸把室内展厅与庭院连在一起，逛展和在酒吧停留各有自己的空间。"
    },
    "experience": {
      "es": "Empieza con la caña y la destilación en la visita guiada. Si vas a consumir algo, consulta las condiciones del museo y del bar al entrar.",
      "en": "Start with sugar cane and distillation on the guided visit. If ordering something, check the museum and bar arrangements on arrival.",
      "zh": "导览可先从甘蔗和蒸馏工艺看起。计划点饮料或餐点时，进门先问清博物馆和酒吧的入场安排。"
    }
  },
  "kahkow-experience": {
    "mapName": "Kahkow Experience",
    "focus": {
      "es": "Sigue la transformación del cacao desde el grano hasta la tableta; si eliges un taller, deja tiempo después para el tramo de Las Damas hacia la fortaleza.",
      "en": "Follow cacao from bean to bar. If you choose a workshop, leave time afterward for the walk along Las Damas to the fortress.",
      "zh": "沿展陈看可可豆如何变成巧克力。如果还要参加工坊，结束后给沿贵妇街走到堡垒留些时间。"
    },
    "walk": {
      "es": "Localiza Las Damas 102 y elige la actividad antes de entrar. Si tienes una sesión reservada, deja la visita a la fortaleza para después.",
      "en": "Find Las Damas 102 and choose an activity before entering. If you have booked a session, visit the fortress afterward.",
      "zh": "到贵妇街 102 号，先选想参加的活动。若已预约场次，可把奥萨马堡垒安排在活动之后。"
    },
    "photo": {
      "es": "Fotografía el letrero desde Las Damas y pregunta al personal antes de tomar fotos durante un taller.",
      "en": "Photograph the sign from Las Damas and ask staff before taking photos during a workshop.",
      "zh": "从贵妇街拍门口招牌。参加工坊时，拍照前先询问工作人员。"
    },
    "featured": true,
    "question": {
      "es": "¿Qué parada conviene hacer después?",
      "en": "What is a good next stop?",
      "zh": "参观结束后可以去哪一站？"
    },
    "answer": {
      "es": "Continúa hacia Fortaleza Ozama y usa la ruta enlazada en el itinerario.",
      "en": "Continue to Ozama Fortress using the directions in the itinerary.",
      "zh": "下一站可安排奥萨马堡垒，路线见上方游览顺序。"
    },
    "extraQuestion": {
      "es": "¿El horario de la tienda es el horario del taller?",
      "en": "Are workshop times the same as store hours?",
      "zh": "商店营业时间就是工坊时间吗？"
    },
    "extraAnswer": {
      "es": "El local tiene un horario general. Las actividades funcionan por turnos: consulta la ficha del taller que te interesa antes de combinarlo con otra visita.",
      "en": "The venue has general opening hours. Activities run in sessions, so check the workshop listing before combining it with another visit.",
      "zh": "场馆有统一营业时间，工坊则按场次安排。和其他景点排在同一天之前，先查所选工坊的场次。"
    },
    "architecture": {
      "es": "El local de Las Damas funciona como espacio de exposición y pequeña fábrica. Separa el recorrido didáctico de los talleres con horario propio.",
      "en": "The Las Damas venue combines displays with a small working factory. The educational visit and scheduled workshops have separate formats.",
      "zh": "贵妇街场馆结合展陈与小型巧克力工厂，常规参观与有独立场次的工坊可分开安排。"
    },
    "experience": {
      "es": "Elige primero la experiencia que incluye lo que quieres hacer: seguir el proceso del cacao o participar en un taller.",
      "en": "Choose the experience that covers what you want to do, whether following cacao processing or taking a workshop.",
      "zh": "先看哪项体验符合自己的兴趣：了解可可加工流程，或参加动手工坊。"
    }
  },
};
