import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;
type VisitNotes = {
  mapName: string;
  featured?: boolean;
  extraQuestion?: Localized;
  extraAnswer?: Localized;
  focus: Localized;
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
};
