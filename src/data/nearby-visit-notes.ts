import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;
type VisitNotes = {
  mapName: string;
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
};
