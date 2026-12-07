type Rating = {
  score: number;
  count: number;
  url: string;
  readOn: string;
};

export const nearbyRatings: Record<string, Rating | undefined> = {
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
