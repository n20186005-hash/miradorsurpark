import type { Locale } from '@/i18n/routing';
import newVisitDetails from './nearby-new-visit.json';

type Localized = Record<Locale, string>;

type VisitDetails = {
  website: string;
  operator?: Localized;
  hours?: Localized;
  transport?: Localized;
};

const culture = {
  es: 'Ministerio de Cultura de la República Dominicana',
  en: 'Ministry of Culture of the Dominican Republic',
  zh: '多米尼加共和国文化部',
};

const cityHall = {
  es: 'Ayuntamiento del Distrito Nacional',
  en: 'Santo Domingo National District City Hall',
  zh: '圣多明各国家特区市政府',
};

const municipality = { website: 'https://adn.gob.do/', operator: cityHall };
const culturePlazaTransport = {
  es: 'Toma la línea 1 hasta Casandra Damirón y sal hacia Plaza de la Cultura. Dentro de la plaza, sigue los carteles hasta la entrada indicada en el mapa.',
  en: 'Take Line 1 to Casandra Damirón and exit toward Plaza de la Cultura. In the plaza, follow signs to the entrance shown on the map.',
  zh: '搭地铁 1 号线到卡桑德拉·达米龙站，往文化广场方向出站。进入广场后，按标牌走到地图所示入口。',
};
const culturePlaza = {
  website: 'https://cultura.gob.do/',
  operator: culture,
  transport: culturePlazaTransport,
};

export const visitDetails: Record<string, VisitDetails | undefined> = {
  ...newVisitDetails,
  'museo-del-ron': { website: 'https://museodelron.do/' },
  'kahkow-experience': {
    website: 'https://kahkow.do/tiendas/',
    operator: { es: 'Kahkow', en: 'Kahkow', zh: 'Kahkow' },
  },
  'museo-juan-pablo-duarte': {
    website: 'https://institutoduartiano.gob.do/servicios/visitas-al-museo-juan-pablo-duarte/',
    operator: { es: 'Instituto Duartiano', en: 'Instituto Duartiano', zh: '杜阿尔特研究院' },
  },
  'centro-cultural-espana': {
    website: 'https://ccesd.aecid.es/cce/sobre-el-cce',
    operator: {
      es: 'Agencia Española de Cooperación Internacional para el Desarrollo',
      en: 'Spanish Agency for International Development Cooperation',
      zh: '西班牙国际发展合作署',
    },
  },
  'parque-hostos': municipality,
  'parque-las-praderas': municipality,
  'museo-de-arte-moderno': {
    ...culturePlaza,
    website: 'https://museosrd.gob.do/museos/museo-de-arte-moderno/',
  },
  'museo-de-las-casas-reales': { website: 'https://museosrd.gob.do/museos/museo-de-las-casas-reales/' },
  'museo-de-la-resistencia': { website: 'https://www.museodelaresistencia.com/lugares/museo-memorial-de-la-resistencia-dominicana' },
  'plaza-de-la-cultura': culturePlaza,
  'museo-de-historia-y-geografia': culturePlaza,
  'museo-del-hombre-dominicano': culturePlaza,
  'jardin-botanico': { website: 'https://jbn.gob.do/' },
  'zoologico-nacional': {
    website: 'https://zoodom.gob.do/',
    operator: { es: 'Parque Zoológico Nacional (ZOODOM)', en: 'National Zoo (ZOODOM)', zh: '多米尼加国家动物园（ZOODOM）' },
  },
  'acuario-nacional': {
    website: 'https://acuarionacional.gob.do/',
    operator: { es: 'Acuario Nacional', en: 'National Aquarium', zh: '多米尼加国家水族馆' },
  },
  'museo-de-historia-natural': {
    transport: culturePlazaTransport,
    website: 'https://project.mnhn.gob.do/planea-tu-visita-2/horario',
    hours: {
      es: 'Martes a domingo de 9:00 a. m. a 5:00 p. m. La boletería cierra a las 4:00 p. m. En feriados, el museo cierra a las 4:00 p. m. y la boletería a las 3:00 p. m.',
      en: 'Tuesday through Sunday, 9 a.m. to 5 p.m. Ticket sales end at 4 p.m. On public holidays, the museum closes at 4 p.m. and ticket sales end at 3 p.m.',
      zh: '周二至周日 09:00–17:00，16:00 停止售票。公众假日 16:00 闭馆，15:00 停止售票。',
    },
  },
};
