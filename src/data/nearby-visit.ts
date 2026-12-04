import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;

type VisitDetails = {
  website: string;
  operator?: Localized;
  hours?: Localized;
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

export const visitDetails: Record<string, VisitDetails | undefined> = {
  'parque-las-praderas': municipality,
  'plaza-de-la-cultura': { website: 'https://cultura.gob.do/', operator: culture },
  'museo-de-historia-y-geografia': { website: 'https://cultura.gob.do/', operator: culture },
  'museo-del-hombre-dominicano': { website: 'https://cultura.gob.do/', operator: culture },
  'jardin-botanico': { website: 'https://jbn.gob.do/' },
  'zoologico-nacional': { website: 'https://zoodom.gob.do/' },
  'museo-de-historia-natural': {
    website: 'https://project.mnhn.gob.do/planea-tu-visita-2/horario',
    hours: {
      es: 'Martes a domingo de 9:00 a. m. a 5:00 p. m. La boletería cierra a las 4:00 p. m. En feriados, el museo cierra a las 4:00 p. m. y la boletería a las 3:00 p. m.',
      en: 'Tuesday through Sunday, 9 a.m. to 5 p.m. Ticket sales end at 4 p.m. On public holidays, the museum closes at 4 p.m. and ticket sales end at 3 p.m.',
      zh: '周二至周日 09:00–17:00，16:00 停止售票。公众假日 16:00 闭馆，15:00 停止售票。',
    },
  },
};
