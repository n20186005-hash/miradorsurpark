import type { Locale } from '@/i18n/routing';
import planning from './nearby-planning.json';

export const plans: Record<string, (typeof planning)[keyof typeof planning]> = planning;
type Localized = Record<Locale, string>;
type Admission = { source: string; hours?: Localized; hoursSource?: string; price?: Localized; phone?: string };

const daily = { es: 'Todos los días', en: 'Daily', zh: '每天' };
const tueSun = { es: 'De martes a domingo', en: 'Tuesday to Sunday', zh: '周二至周日' };

function schedule(days: Localized, times: string): Localized {
  return { es: `${days.es} · ${times}`, en: `${days.en} · ${times}`, zh: `${days.zh} · ${times}` };
}

const exteriorChurchVisit = {
  hours: {
    es: 'Haz la parada exterior de día. Para entrar, sigue el horario publicado en el templo.',
    en: 'Make the exterior stop in daylight. For interior access, follow the hours posted at the church.',
    zh: '外观参观安排在白天，入内按教堂现场公布的时段。',
  },
  price: {
    es: 'No se necesita entrada para ver la fachada desde la vía pública.',
    en: 'No ticket is needed to see the façade from the public street.',
    zh: '从公共道路看教堂外观无需购票。',
  },
};

export const admissions: Record<string, Admission | undefined> = {
  'mercado-modelo': {
    source: 'https://mirex.gob.do/wp-content/uploads/2024/01/Un-Paseo-por-la-Ciudad-Colonial.pdf#page=41',
    hours: {
      es: 'Horario de la guía de la Ciudad Colonial: lunes a sábado 08:00–18:00, domingo 08:00–12:00.',
      en: 'Hours listed in the Colonial City guide: Monday to Saturday 08:00–18:00, Sunday 08:00–12:00.',
      zh: '殖民城指南列出的时间为周一至周六 08:00–18:00，周日 08:00–12:00。',
    },
    price: {
      es: 'La visita consiste en recorrer los puestos. Cada vendedor fija el precio de sus productos.',
      en: 'The visit is a walk through the stalls. Each vendor sets the prices of their goods.',
      zh: '市场以逛摊位为主，商品价格由各摊位标示。',
    },
  },
  'iglesia-santa-clara': { ...exteriorChurchVisit, source: 'https://old.cultura.gob.do/index.php/sobre-nosotros/quienes-somos/item/download/43_0b143e3c626ba4d1b1670f95bc2fd3f5' },
  'capilla-los-remedios': { ...exteriorChurchVisit, source: 'https://es.godominicanrepublic.com/que-hacer/capilla-de-los-remedios' },
  'iglesia-san-lazaro': { ...exteriorChurchVisit, source: 'https://www.visitdominicanrepublic.org/church-and-hospital-san-lazaro-santo-domingo' },
  'santuario-altagracia': { ...exteriorChurchVisit, source: 'https://laguiadelasiglesias.org/iglesias/distrito-nacional/santuario-nuestra-senora-de-la-altagracia' },
  'museo-juan-pablo-duarte': {
    source: 'https://institutoduartiano.gob.do/servicios/visitas-al-museo-juan-pablo-duarte/',
    hours: schedule(tueSun, '09:00–17:00'),
    phone: '+1 809-687-1436',
    price: { es: 'Entrada gratuita.', en: 'Free admission.', zh: '免费参观。' },
  },
  'kahkow-experience': {
    source: 'https://kahkow.do/tiendas/',
    hours: {
      es: 'Local: lunes a sábado 10:00–21:00, domingo 10:00–19:00. Elige la actividad para ver sus turnos.',
      en: 'Venue: Monday to Saturday 10:00–21:00, Sunday 10:00–19:00. Select an activity for its session times.',
      zh: '场馆周一至周六 10:00–21:00、周日 10:00–19:00。体验活动场次按所选项目查看。',
    },
    price: {
      es: 'Consulta el precio de la experiencia o taller que elijas.',
      en: 'Check the price of your chosen experience or workshop.',
      zh: '体验和工坊按所选项目查看价格。',
    },
  },
  'museo-del-ron': {
    source: 'https://museodelron.do/',
    hours: {
      es: 'Consulta el horario del museo diurno y el del bar por separado.',
      en: 'Check the daytime museum and bar hours separately.',
      zh: '日间博物馆和酒吧的开放时间分别查看。',
    },
    price: {
      es: 'La entrada y la visita guiada se incluyen con el consumo de una bebida o tapa. Las degustaciones se consultan por separado.',
      en: 'Admission and a guided visit are included with a drink or tapa purchase. Check tasting experiences separately.',
      zh: '购买一份饮料或小吃即可享入场及导览。品鉴体验另查。',
    },
  },
  'centro-cultural-espana': {
    source: 'https://www.aecid.es/web/cce-santo-domingo/cce/contacta-con-el-cce',
    phone: '+1 809-686-8212',
    hours: {
      es: 'Lunes a sábado 09:00–21:00, domingo 09:00–18:00. Las actividades tienen su propio horario.',
      en: 'Monday to Saturday 09:00–21:00, Sunday 09:00–18:00. Events follow their own schedules.',
      zh: '周一至周六 09:00–21:00，周日 09:00–18:00。各项活动时间以节目表为准。',
    },
    price: {
      es: 'Consulta la ficha de cada actividad para ver si requiere inscripción.',
      en: 'Check the event listing for any registration requirements.',
      zh: '查看所选活动页面是否需要报名。',
    },
  },
  'iglesia-santa-barbara': {
    source: 'https://mirex.gob.do/wp-content/uploads/2024/01/Un-Paseo-por-la-Ciudad-Colonial.pdf',
    price: {
      es: 'La fachada se visita desde la vía pública sin entrada.',
      en: 'The façade can be viewed from the public street without a ticket.',
      zh: '从公共道路看教堂外观无需购票。',
    },
  },
  'fuerte-san-gil': {
    source: 'https://old.cultura.gob.do/index.php/dependencias/item/download/42_a1d446fac80dac63d6c827a6d199e22b',
  },
  'capilla-rosario-villa-duarte': {
    source: 'https://ayuntamientosde.gob.do/asde-soluciona-conflicto-por-cierre-de-calle-da-acceso-a-iglesia-en-villa-duarte/',
    hours: {
      es: 'Para ver el exterior, haz la parada de día. El interior se visita de acuerdo con las actividades de la capilla.',
      en: 'Visit in daylight for the exterior. Access to the interior follows the chapel’s activities.',
      zh: '看外观可在白天到访。进入小堂按当天礼拜和活动安排。',
    },
    price: {
      es: 'Ver la fachada desde el acceso público no requiere entrada.',
      en: 'No ticket is needed to view the façade from the public approach.',
      zh: '从公共通道看小堂外观无需买票。',
    },
  },
  'casa-del-cordon': {
    source: 'https://casadelcordon.com/index.php?page=informacion-general',
    hours: schedule(tueSun, '09:30–18:30'),
    price: {
      es: 'Adultos RD$200, menores de 12 años RD$100 y mayores de 65 años gratis.',
      en: 'Adults RD$200, children under 12 RD$100 and visitors over 65 free.',
      zh: '成人 RD$200，12 岁以下儿童 RD$100，65 岁以上免费。',
    },
  },
  'atarazanas-reales': {
    source: 'https://museosrd.gob.do/museos/museo-de-las-atarazanas-reales-mar/',
    hours: schedule(tueSun, '10:00–18:00'),
    phone: '+1 809-508-8717',
    price: {
      es: 'Adultos residentes RD$200 y adultos no residentes US$7. Consulta la ficha del museo para tarifas reducidas.',
      en: 'Resident adults RD$200 and nonresident adults US$7. See the museum listing for reduced rates.',
      zh: '居民成人 RD$200，非居民成人 US$7。优惠票价见馆方资料。',
    },
  },
  'quinta-dominica': {
    source: 'https://museosrd.gob.do/museos/quinta-dominica/',
    hours: {
      es: 'Martes a viernes 09:30–18:00, sábado y domingo 12:00–21:00. Lunes cerrado.',
      en: 'Tuesday to Friday 09:30–18:00, Saturday and Sunday 12:00–21:00. Closed Monday.',
      zh: '周二至周五 09:30–18:00，周六和周日 12:00–21:00。周一闭馆。',
    },
  },
  'museo-infantil-trampolin': {
    source: 'https://museosrd.gob.do/museos/museo-infantil-trampolin/',
    hoursSource: 'https://trampolin.org.do/contactenos/',
    phone: '+1 809-685-5551',
    hours: {
      es: 'Martes a viernes 08:30–16:00, sábados y domingos 09:30–17:30. Lunes cerrado.',
      en: 'Tuesday to Friday 08:30–16:00, Saturday and Sunday 09:30–17:30. Closed Monday.',
      zh: '周二至周五 08:30–16:00，周六和周日 09:30–17:30。周一闭馆。',
    },
    price: {
      es: 'Entrada general RD$150. Escuelas públicas, iglesias y ONG RD$75.',
      en: 'General admission RD$150. Public schools, churches and NGOs RD$75.',
      zh: '普通门票 RD$150。公立学校、教会及非政府组织 RD$75。',
    },
  },
  'teatro-nacional-eduardo-brito': {
    source: 'https://teatronacional.gob.do/programacion/calendario/',
  },
  'museo-del-larimar': {
    source: 'https://es.godominicanrepublic.com/que-hacer/museo-del-larimar',
    hours: schedule(daily, '09:00–18:00'),
    phone: '+1 809-682-3309',
  },
  'palacio-de-bellas-artes': { source: 'https://www.bellasartesrd.gob.do/' },
  'museo-del-hombre-dominicano': {
    source: 'https://museosrd.gob.do/museos/museo-del-hombre-dominicano/',
    hours: schedule({ es: 'De martes a viernes', en: 'Tuesday to Friday', zh: '周二至周五' }, '10:00–16:00'),
  },
  'museo-de-las-casas-reales': {
    source: 'https://museosrd.gob.do/museos/museo-de-las-casas-reales/',
  },
  'museo-de-la-resistencia': {
    source: 'https://www.museodelaresistencia.com/lugares/museo-memorial-de-la-resistencia-dominicana',
  },
  'museo-del-ambar': {
    source: 'https://www.godominicanrepublic.com/things-to-do/museo-mundo-del-ambar',
    hours: {
      es: 'Lunes a sábado, 09:00–18:00. Domingo, 09:30–13:30.',
      en: 'Monday to Saturday, 09:00–18:00. Sunday, 09:30–13:30.',
      zh: '周一至周六 09:00–18:00，周日 09:30–13:30。',
    },
  },
  'jardin-botanico': {
    source: 'https://jbn.gob.do/index.php/preguntas-frecuentes',
    hours: schedule(daily, '09:00–17:00'),
  },
  'zoologico-nacional': {
    source: 'https://www.gob.do/servicios/venta-entradas-general-zoodom',
    hoursSource: 'https://zoodom.gob.do/servicios/visitas-no-guiadas/',
    phone: '+1 809-378-2149',
    hours: {
      es: 'Martes a domingo 09:00–17:00. Boletería del servicio de visitas hasta las 15:30.',
      en: 'Tuesday to Sunday 09:00–17:00. The visit service ticket counter closes at 15:30.',
      zh: '周二至周日 09:00–17:00，参观服务售票处 15:30 关闭。',
    },
    price: {
      es: 'Entrada general del portal público: adultos RD$150, niños RD$100. Servicio con tren de ZOODOM: adultos RD$250, niños RD$200.',
      en: 'General admission on the government service portal: RD$150 for adults and RD$100 for children. ZOODOM’s service with train: RD$250 for adults and RD$200 for children.',
      zh: '政府服务平台公布的普通门票为成人 RD$150、儿童 RD$100。动物园公布的含小火车参观服务为成人 RD$250、儿童 RD$200。',
    },
  },
  'museo-de-arte-moderno': {
    source: 'https://museosrd.gob.do/museos/museo-de-arte-moderno/',
    hours: schedule(tueSun, '10:00–18:00'),
    price: {
      es: 'Adultos RD$100. Niños, estudiantes y docentes RD$20.',
      en: 'RD$100 for adults. RD$20 for children, students and teachers.',
      zh: '成人 RD$100。儿童、学生及教师 RD$20。',
    },
  },
  'museo-de-historia-natural': {
    source: 'https://mail.mnhn.gob.do/planea-tu-visita-2/precios-y-pagos',
    price: {
      es: 'Museo: RD$200 para mayores de 13 años y RD$100 para niños de 3 a 12 años y estudiantes con identificación. Museo y planetario: RD$400 y RD$300 para esas mismas categorías.',
      en: 'Museum: RD$200 for visitors over 13 and RD$100 for children aged 3–12 and students with ID. Museum and planetarium: RD$400 and RD$300 for the same groups.',
      zh: '博物馆票：13 岁以上 RD$200，3–12 岁儿童及持证学生 RD$100。博物馆和天文馆联票对应为 RD$400 和 RD$300。',
    },
  },
  'museo-de-historia-y-geografia': {
    source: 'https://museosrd.gob.do/museos/museo-de-historia-y-geografia/',
    hoursSource: 'https://dgm.gob.do/los-4-elementos-inaugura-nuevo-espacio-de-exposiciones-temporales-del-museo-nacional-de-historia-y-geografia/',
    hours: schedule(tueSun, '10:00–18:00'),
    price: {
      es: 'Adultos RD$100. Niños y alumnos de colegios o universidades RD$20. Alumnos de escuelas públicas RD$10.',
      en: 'Adults RD$100. Children and private-school or university students RD$20. Public-school students RD$10.',
      zh: '成人 RD$100。儿童、私立学校及大学学生 RD$20。公立学校学生 RD$10。',
    },
  },
  'faro-a-colon': {
    source: 'https://museosrd.gob.do/museos/museo-faro-a-colon/',
    hours: schedule(tueSun, '10:00–18:00'),
  },
  'los-tres-ojos': {
    source: 'https://lostresojos.com/es/horario/',
    hours: {
      es: 'Todos los días, 09:00–17:00. Última entrada a las 16:30.',
      en: 'Daily, 09:00–17:00. Last entry at 16:30.',
      zh: '每天 09:00–17:00，最晚 16:30 入园。',
    },
    price: {
      es: 'Compra el acceso en la taquilla. Si haces el cruce en balsa a la cuarta laguna, lleva efectivo en pesos dominicanos para pagarlo por separado.',
      en: 'Buy admission at the ticket office. If taking the raft to the fourth lagoon, carry Dominican pesos to pay separately.',
      zh: '在入口售票处买票。计划乘木筏去第四座湖时，带多米尼加比索现金另付船费。',
    },
  },
  'acuario-nacional': {
    source: 'https://acuarionacional.gob.do/preguntas-frecuentes/',
    phone: '+1 809-766-1709',
    hours: {
      es: 'De martes a domingo, 09:30–18:00. La taquilla cierra a las 17:00.',
      en: 'Tuesday to Sunday, 09:30–18:00. Ticket sales end at 17:00.',
      zh: '周二至周日 09:30–18:00，17:00 停止售票。',
    },
    price: {
      es: 'Dominicanos: RD$100 de 2 a 12 años y RD$150 desde los 13. Extranjeros: US$4 o RD$250 de 2 a 12 años, y US$5 o RD$300 desde los 13.',
      en: 'Dominican visitors: RD$100 ages 2–12 and RD$150 ages 13 and up. International visitors: US$4 or RD$250 ages 2–12, and US$5 or RD$300 ages 13 and up.',
      zh: '多米尼加游客：2–12 岁 RD$100，13 岁起 RD$150。外国游客：2–12 岁 US$4 或 RD$250，13 岁起 US$5 或 RD$300。',
    },
  },
  'fortaleza-ozama': {
    source: 'https://museosrd.gob.do/museos/museo-fortaleza-de-santo-domingo/',
    hours: schedule(tueSun, '10:00–21:00'),
    price: {
      es: 'Adultos residentes RD$200 y de 7 a 18 años RD$100. Adultos no residentes US$7 y de 7 a 18 años US$4.',
      en: 'Resident adults RD$200 and ages 7–18 RD$100. Non-resident adults US$7 and ages 7–18 US$4.',
      zh: '居民成人 RD$200、7–18 岁 RD$100。非居民成人 US$7、7–18 岁 US$4。',
    },
  },
  'alcazar-de-colon': {
    source: 'https://dgm.gob.do/todos-los-servicios/visita-a-museo-alcazar-de-colon/',
    hours: schedule(tueSun, '10:00–18:00'),
    price: {
      es: 'Adultos residentes RD$300 y de 7 a 18 años RD$100. Adultos no residentes US$10 y de 7 a 18 años US$5. De 0 a 6 años, entrada libre.',
      en: 'Resident adults RD$300 and ages 7–18 RD$100. Non-resident adults US$10 and ages 7–18 US$5. Ages 0–6 enter free.',
      zh: '居民成人 RD$300、7–18 岁 RD$100。非居民成人 US$10、7–18 岁 US$5。0–6 岁免费。',
    },
  },
  'casa-de-tostado': {
    source: 'https://museosrd.gob.do/museos/museo-de-la-familia-dominicana/',
    phone: '+1 809-689-5000',
    hours: schedule(tueSun, '10:00–18:00'),
  },
};

export const practicalCopy = {
  es: {
    intro: 'Explora el lugar', advice: 'Consejos para la visita', highlights: 'Qué observar', experience: 'Una experiencia para tu recorrido',
    area: 'Zona', kind: 'Tipo de visita', duration: 'Tiempo recomendado', minutes: 'min',
    hours: 'Horario de visita', tickets: 'Entradas y precios', notice: 'Antes de la visita', stays: 'Dónde alojarse', map: 'Dirección y mapa',
    source: 'Información de visita y entradas', timingQuestion: '¿Cuánto tiempo reservo para esta parada?', ticketQuestion: '¿Cómo funciona la entrada?', lodgingQuestion: '¿En qué zona conviene alojarse?',
    types: {
      garden: 'Parque o jardín', wildlife: 'Recinto de fauna', performance: 'Sala de espectáculos', square: 'Plaza pública', museum: 'Museo o monumento', cave: 'Parque de cuevas y lagunas', church: 'Templo histórico', street: 'Paseo urbano al aire libre', ruin: 'Ruinas históricas', facade: 'Visita exterior', event: 'Recinto deportivo',
    },
    hoursByKind: {
      garden: 'Haz el paseo con luz de día; para entrar por un acceso con verja, consulta el horario indicado en la entrada.',
      wildlife: 'Consulta la apertura y el cierre de la taquilla antes de salir y deja margen para las últimas entradas.',
      performance: 'La entrada a la sala sigue el horario de cada función. Para ver la fachada, pasa durante el día.',
      square: 'Pasea por la plaza durante el día. Los museos y teatros del entorno tienen horarios propios.',
      museum: 'Organiza la entrada con el horario de la sede o exposición que quieres visitar.',
      cave: 'Entra con margen para hacer completo el descenso y la subida antes del cierre.',
      church: 'Organiza la visita turística entre oficios y consulta los horarios litúrgicos en la entrada.',
      street: 'Haz este recorrido por la vía pública con luz de día para ver el pavimento y los detalles del entorno.',
      ruin: 'Contempla el conjunto desde la calle durante el día. Sigue la señalización si hay un acceso habilitado.',
      facade: 'Visita exterior durante el día desde la vía pública.',
      event: 'Los horarios de acceso se publican por partido o evento.',
    },
    priceByKind: {
      garden: 'Para una visita guiada, actividad o servicio del parque, consulta el precio de esa actividad por separado.',
      wildlife: 'Compra la entrada según el tipo de visitante; para una visita escolar, usa el canal de grupos del recinto.',
      performance: 'Ver la fachada desde la calle es gratis. Las localidades se compran por función y sector.',
      square: 'El paseo por el espacio público es gratuito. Compra por separado las entradas de los recintos que quieras visitar.',
      museum: 'Consulta el importe de la visita en la taquilla. Lleva identificación si solicitas una tarifa reducida.',
      cave: 'Compra la entrada en la taquilla y reserva efectivo para servicios adicionales.',
      church: 'Para el recorrido turístico, consulta en el acceso el precio o la contribución y si incluye audioguía.',
      street: 'El paseo por la vía pública es gratuito.',
      ruin: 'La vista de las ruinas desde la calle no requiere entrada.',
      facade: 'Ver la fachada o el monumento desde la acera no requiere entrada.',
      event: 'Las entradas de partido se venden por fecha y sector. El paseo por las calles exteriores es gratuito.',
    },
    rules: {
      garden: 'Lleva agua y elige un punto de reunión fácil de identificar antes de separarte del grupo.',
      wildlife: 'Respeta los límites de cada recinto y sigue en las salas las indicaciones sobre comida, bebidas y fotografía.',
      performance: 'Ten el boleto a mano para localizar sala y asiento. Deja tiempo entre la llegada y el inicio de la función.',
      square: 'Combina el tramo expuesto con una pausa a la sombra y deja libres los accesos a los edificios.',
      museum: 'Revisa las normas de fotografía al entrar y mantén libres los pasos entre salas.',
      cave: 'Usa calzado con agarre y deja una mano libre para el pasamanos. Haz las pausas en los descansos.',
      church: 'Mantén la voz baja, cede el paso a quienes asisten al culto y respeta las indicaciones de fotografía.',
      street: 'Respeta los cruces peatonales y haz las paradas para fotografiar desde un lateral.',
      ruin: 'Mantente en el espacio público abierto y evita apoyarte en estructuras antiguas o cierres.',
      facade: 'Fotografía desde la acera y deja libres los accesos de vehículos y peatones.',
      event: 'Comprueba puerta y sector en el boleto y acuerda un punto de reunión fuera del flujo de salida.',
    },
    lodging: {
      west: 'Para repartir el viaje entre Mirador Sur y varias sedes del Distrito Nacional, busca alojamiento alrededor de la avenida Máximo Gómez o en Gazcue. Cuenta con un traslado por carretera al primer punto del día.',
      old: 'Busca alojamiento en la Ciudad Colonial si quieres hacer esta parada a pie junto con otras del casco antiguo. Usa Parque Colón o El Conde como referencia al comparar la ubicación.',
      east: 'Si reúnes varias visitas del lado oriental, alojarte en Santo Domingo Este evita repetir el cruce del Ozama. Para combinar con la Ciudad Colonial, puedes dormir en el centro histórico y agrupar las visitas del este en una sola salida.',
    },
  },
  en: {
    intro: 'Explore the site', advice: 'Planning your visit', highlights: 'What to look for', experience: 'What to experience',
    area: 'District', kind: 'Type of visit', duration: 'Suggested visit time', minutes: 'min',
    hours: 'Opening hours', tickets: 'Tickets and prices', notice: 'Before you go', stays: 'Where to stay', map: 'Address and map',
    source: 'Visitor and ticket information', timingQuestion: 'How much time should I allow for this stop?', ticketQuestion: 'How does admission work?', lodgingQuestion: 'Which area is a convenient place to stay?',
    types: {
      garden: 'Park or garden', wildlife: 'Wildlife attraction', performance: 'Performance venue', square: 'Public square', museum: 'Museum or monument', cave: 'Cave and lagoon park', church: 'Historic church', street: 'Outdoor city walk', ruin: 'Historic ruins', facade: 'Exterior visit', event: 'Sports venue',
    },
    hoursByKind: {
      garden: 'Walk in daylight. For any gated entrance, check the hours posted at the gate.',
      wildlife: 'Check opening and ticket-office closing times before leaving and allow room for last admission.',
      performance: 'Auditorium access follows each performance’s schedule. Visit during daylight to see the façade.',
      square: 'Walk through the square in daylight. The surrounding museums and theatres keep their own hours.',
      museum: 'Plan your arrival around the hours of the venue or exhibition you want to visit.',
      cave: 'Arrive early enough to allow for the full descent and climb back out before closing.',
      church: 'Time your sightseeing between services and find the service schedule at the entrance.',
      street: 'Follow this public route in daylight for a better look at the paving and details along the way.',
      ruin: 'View the site from the street during daylight. Follow local signs if a visitor entrance is available.',
      facade: 'View the exterior from public streets during daylight.',
      event: 'Entry times are published for each game or event.',
    },
    priceByKind: {
      garden: 'Check separate pricing for any guided visit, activity or park service you plan to use.',
      wildlife: 'Buy the ticket for your visitor category. For school visits, use the venue’s group booking channel.',
      performance: 'Viewing the façade from the street is free. Tickets are sold by performance and seating area.',
      square: 'Walking through the public space is free. Buy separate tickets for any venues you want to visit.',
      museum: 'Check admission at the ticket office and bring ID if requesting a reduced rate.',
      cave: 'Buy admission at the ticket office and keep cash for additional services.',
      church: 'At the visitor entrance, ask for the tour price or contribution and whether it includes an audio guide.',
      street: 'Walking on the public route is free.',
      ruin: 'Viewing the ruins from the street requires no ticket.',
      facade: 'Viewing the façade or monument from the pavement requires no ticket.',
      event: 'Game tickets are sold by date and seating section. Walking along the streets outside is free.',
    },
    rules: {
      garden: 'Bring water and choose an easy-to-find meeting point before splitting up.',
      wildlife: 'Respect enclosure boundaries and follow the signs about food, drink and photography.',
      performance: 'Keep your ticket handy to find the auditorium and seat. Allow time between arrival and the start.',
      square: 'Break up the exposed walk with a shaded pause and keep building entrances clear.',
      museum: 'Check photography rules at the entrance and keep the passages between galleries clear.',
      cave: 'Wear shoes with grip and keep one hand free for the rail. Stop on landings for breaks.',
      church: 'Keep voices low, give people attending services room to pass and follow photography rules.',
      street: 'Use pedestrian crossings and step to one side for photo stops.',
      ruin: 'Stay in open public areas and avoid leaning on old structures or barriers.',
      facade: 'Photograph from the pavement, keeping vehicle and pedestrian entrances clear.',
      event: 'Check your ticket for your gate and section, and agree on a meeting point away from the exit flow.',
    },
    lodging: {
      west: 'For a trip that splits time between Mirador Sur and National District venues, look around Avenida Máximo Gómez or Gazcue. Allow for a road transfer to your first stop of the day.',
      old: 'Stay in the Colonial City if you want to pair this stop with other old-town sights on foot. Use Parque Colón or El Conde as a reference when comparing locations.',
      east: 'Staying in Santo Domingo Este avoids a second Ozama crossing if you have several eastern stops. To combine them with the Colonial City, stay in the historic centre and group the eastern venues into one outing.',
    },
  },
  zh: {
    intro: '探索这处景点', advice: '游览建议', highlights: '景区特色', experience: '发现魅力',
    area: '所在区域', kind: '游览类型', duration: '建议停留', minutes: '分钟',
    hours: '开放时间', tickets: '门票价格', notice: '游览须知', stays: '住宿建议', map: '地址与交通地图',
    source: '开放及购票信息', timingQuestion: '这一站留多久合适？', ticketQuestion: '门票怎么买？', lodgingQuestion: '住在哪里方便安排这一站？',
    types: {
      garden: '公园或花园', wildlife: '动物观赏场馆', performance: '演出场馆', square: '公共广场', museum: '博物馆或纪念建筑', cave: '洞穴与湖泊公园', church: '历史教堂', street: '户外城市步行', ruin: '历史遗址', facade: '建筑外观参观', event: '体育场馆',
    },
    hoursByKind: {
      garden: '白天到园里散步。走带门禁的入口时，看该入口公布的开放时段。',
      wildlife: '出门前查看开门和停止售票时间，给最晚入场留出余量。',
      performance: '剧场按当天演出安排入场；只看外观可选白天。',
      square: '白天在广场步行，周围博物馆和剧院按各自时段开放。',
      museum: '按打算参观的场馆或展览开放时段安排到达时间。',
      cave: '给下洞和爬回地面留足时间，在闭园前走完整段路线。',
      church: '把参观安排在礼拜之间，礼拜时间可看入口公告。',
      street: '白天走这段公共道路，便于观察铺地和沿途细节。',
      ruin: '白天从街上看遗址。如遇开放的参观入口，按现场标识行走。',
      facade: '白天从公共道路观赏建筑外观。',
      event: '入场时段随比赛或活动公布，按票面指引到场。',
    },
    priceByKind: {
      garden: '如果安排导览、活动或园内服务，按所选项目分别查看费用。',
      wildlife: '按游客类别购票。学校团体参观走场馆团体预约渠道。',
      performance: '从街上看建筑外观免费。演出门票按场次和座区购买。',
      square: '公共广场步行免费。进入周边场馆参观时，分别购买对应场馆门票。',
      museum: '入馆票价可在售票处查看。使用优惠票时带好对应证件。',
      cave: '在入口售票处购票，另备现金支付附加项目。',
      church: '参观入口会提供游览票价或捐献安排，想用语音导览可一并询问。',
      street: '沿公共道路步行免费。',
      ruin: '从街上看遗址无需购票。',
      facade: '从公共人行道观赏外立面或纪念碑无需购票。',
      event: '观赛票按比赛日期和座区购买。沿场馆外的公共道路步行免费。',
    },
    rules: {
      garden: '带水入园，多人分开活动前先约好一个容易找到的会合点。',
      wildlife: '在规定区域观赏，按展区标识处理饮食与拍摄。',
      performance: '把演出票放在手边，方便找场厅和座位。到场与开演之间留出余量。',
      square: '晒太阳的路段走完后找阴凉处休息，别挡住建筑入口。',
      museum: '进馆先看拍摄规定，停下看展时给展厅之间的通道留出空间。',
      cave: '穿抓地力好的鞋，下洞时腾出一只手扶栏杆。在平台停留休息。',
      church: '放轻声音，让出礼拜者的通道，并按教堂规定拍照。',
      street: '过街走人行横道，停下来拍照时站到步行方向一侧。',
      ruin: '沿开放的公共区域行走，与旧墙体和围挡保持距离。',
      facade: '从人行道拍摄，给车辆和行人出入口留足空间。',
      event: '按票面找入口和座区，约好避开散场人流的会合点。',
    },
    lodging: {
      west: '如果要在南观景公园和国家特区的几个场馆之间游览，可选马克西莫·戈麦斯大道一带或加斯奎区住宿。每天留一段乘车时间去第一站。',
      old: '想把这一站和其他老城景点走成一条线，可以住在殖民城区。比较住宿位置时，以哥伦布广场或埃尔孔德街为参照。',
      east: '计划连逛多个东岸景点，可以住在东圣多明各，减少重复过河。还有老城行程的话，可住殖民城区，把东岸景点排在同一天。',
    },
  },
} as const;
