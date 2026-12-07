type Rating = {
  score: number;
  count: number;
  url: string;
  readOn: string;
};

export const nearbyRatings: Record<string, Rating | undefined> = {
  'kahkow-experience': {
    score: 4.5,
    count: 404,
    url: 'https://www.tripadvisor.com/Attraction_Review-g147289-d11982132-Reviews-Kahkow_Experience-Santo_Domingo_Santo_Domingo_Province_Dominican_Republic.html',
    readOn: '2026-12-07',
  },
  'mercado-modelo': {
    score: 3.7,
    count: 186,
    url: 'https://www.tripadvisor.com/Attraction_Review-g147289-d546318-Reviews-Mercado_Modelo-Santo_Domingo_Santo_Domingo_Province_Dominican_Republic.html',
    readOn: '2026-12-07',
  },
  'museo-de-las-casas-reales': {
    score: 4.4,
    count: 471,
    url: 'https://www.tripadvisor.com/Attraction_Review-g147289-d149564-Reviews-Museo_De_Las_Casas_Reales-Santo_Domingo_Santo_Domingo_Province_Dominican_Republic.html',
    readOn: '2026-12-07',
  },
  'faro-a-colon': {
    score: 3.7,
    count: 749,
    url: 'https://www.tripadvisor.com/Attraction_Review-g147289-d149156-Reviews-Columbus_Lighthouse_Faro_A_Colon-Santo_Domingo_Santo_Domingo_Province_Dominican_Re.html',
    readOn: '2026-12-07',
  },
  'atarazanas-reales': {
    score: 4.8,
    count: 9,
    url: 'https://www.tripadvisor.com/Attraction_Review-g147289-d23629570-Reviews-Museo_de_las_Atarazanas_Reales-Santo_Domingo_Santo_Domingo_Province_Dominican_Re.html',
    readOn: '2026-12-06',
  },
  'monumento-montesinos': {
    score: 3.7,
    count: 50,
    url: 'https://www.tripadvisor.com/Attraction_Review-g147289-d4022972-Reviews-Monumento_de_Fray_Anton_de_Montesinos-Santo_Domingo_Santo_Domingo_Province_Domini.html',
    readOn: '2026-12-06',
  },
  'teatro-nacional-eduardo-brito': {
    score: 4.6,
    count: 25,
    url: 'https://www.tripadvisor.com/Attraction_Review-g147289-d149818-Reviews-National_Theater-Santo_Domingo_Santo_Domingo_Province_Dominican_Republic.html',
    readOn: '2026-12-06',
  },
  'quinta-dominica': {
    score: 4.5,
    count: 15,
    url: 'https://www.tripadvisor.com/Attraction_Review-g147289-d11658895-Reviews-Quinta_Dominica-Santo_Domingo_Santo_Domingo_Province_Dominican_Republic.html',
    readOn: '2026-12-06',
  },
  'jardin-botanico': {
    score: 4.4,
    count: 577,
    url: 'https://www.tripadvisor.es/Attraction_Review-g147289-d149782-Reviews-Jardin_Botanico_Nacional-Santo_Domingo_Santo_Domingo_Province_Dominican_Republic.html',
    readOn: '2026-12-07',
  },
  'los-tres-ojos': {
    score: 4.5,
    count: 2636,
    url: 'https://www.tripadvisor.es/Attraction_Review-g147289-d149176-Reviews-The_3_Eyes_National_Park-Santo_Domingo_Santo_Domingo_Province_Dominican_Republic.html',
    readOn: '2026-12-07',
  },
  'museo-infantil-trampolin': {
    score: 4.3,
    count: 86,
    url: 'https://www.tripadvisor.com/Attraction_Review-g147289-d2408857-Reviews-Museo_Infantil_Trampolin-Santo_Domingo_Santo_Domingo_Province_Dominican_Republic.html',
    readOn: '2026-12-07',
  },
};
