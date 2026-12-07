import type { Locale } from '@/i18n/routing';

type Connection = {
  destination: string;
  lead: Record<Locale, string>;
};

export const nearbyConnections: Record<string, Connection | undefined> = {
  'malecon-de-santo-domingo': {
    destination: 'monumento-montesinos',
    lead: {
      es: 'Al llegar al extremo del paseo junto a la Ciudad Colonial, haz una parada en',
      en: 'At the Colonial City end of the promenade, stop at',
      zh: '沿滨海步道走到殖民城一端，可停下来看看',
    },
  },
  'obelisco-macho': {
    destination: 'monumento-montesinos',
    lead: {
      es: 'Para continuar por la costa hacia la Ciudad Colonial, sigue el Malecón hasta',
      en: 'To continue along the coast toward the Colonial City, follow the Malecón to',
      zh: '想沿海走向殖民城，可顺着滨海步道前往',
    },
  },
  'puerta-de-la-misericordia': {
    destination: 'regina-angelorum',
    lead: {
      es: 'Desde la puerta, toma Padre Billini hacia el interior de la Ciudad Colonial hasta',
      en: 'From the gate, follow Padre Billini into the Colonial City to',
      zh: '从慈悲门沿帕德雷·比利尼街向殖民城内走，可到达',
    },
  },
  'quinta-dominica': {
    destination: 'regina-angelorum',
    lead: {
      es: 'Después de la galería, sigue por Padre Billini para ver la portada de',
      en: 'After the gallery, continue on Padre Billini to see the façade of',
      zh: '看完展览后，沿帕德雷·比利尼街继续走，可看',
    },
  },
  'convento-de-los-dominicos': {
    destination: 'parque-duarte',
    lead: {
      es: 'Al salir del conjunto conventual, haz una pausa bajo los árboles de',
      en: 'After leaving the convent complex, pause under the trees at',
      zh: '走出修道院建筑群后，可到树荫下歇一歇，下一站是',
    },
  },
  'parque-colon': {
    destination: 'parque-duarte',
    lead: {
      es: 'Para seguir el paseo por las plazas de la Ciudad Colonial, baja por Meriño y continúa por Padre Billini hasta',
      en: 'To continue exploring the Colonial City’s squares, take Meriño to Padre Billini and follow it to',
      zh: '想继续逛殖民城的广场，可沿梅里尼奥街走到帕德雷·比利尼街，再前往',
    },
  },
  'fortaleza-ozama': {
    destination: 'faro-a-colon',
    lead: {
      es: 'Para continuar la visita en la orilla oriental del Ozama, cruza en vehículo y pon rumbo a',
      en: 'To continue the visit on the east bank of the Ozama, cross by vehicle and head to',
      zh: '若想继续游览奥萨马河东岸，可乘车过河前往',
    },
  },
  'palacio-de-bellas-artes': {
    destination: 'parque-hostos',
    lead: {
      es: 'Después del palacio, continúa hacia el Malecón y reserva una pausa junto a la fuente de',
      en: 'After Bellas Artes, head toward the Malecón and take a break by the fountain in',
      zh: '看完美术宫，可往滨海大道方向走，在喷泉旁休息一会儿。下一站是',
    },
  },
  'parque-independencia': {
    destination: 'fuerte-san-gil',
    lead: {
      es: 'Para enlazar las defensas de tierra y mar, baja por Palo Hincado hasta',
      en: 'To connect the city’s land and sea defenses, follow Palo Hincado downhill to',
      zh: '想把陆上城防和海防工事串起来，可沿帕洛因卡多街下行至',
    },
  },
  'monumento-montesinos': {
    destination: 'capilla-rosario-villa-duarte',
    lead: {
      es: 'Para seguir la historia de los primeros asentamientos al otro lado del río Ozama, cruza en vehículo hacia',
      en: 'To follow the city’s early settlement history across the Ozama, take a vehicle to',
      zh: '想接着看圣多明各的早期聚落，可乘车过奥萨马河前往',
    },
  },
  'faro-a-colon': {
    destination: 'capilla-rosario-villa-duarte',
    lead: {
      es: 'Para sumar una parada histórica en Villa Duarte, continúa en vehículo hacia',
      en: 'For another historic stop in Villa Duarte, continue by vehicle to',
      zh: '想在维拉杜阿尔特再安排一处历史景点，可乘车前往',
    },
  },
  'parque-hostos': {
    destination: 'obelisco-hembra',
    lead: {
      es: 'Para continuar por el Malecón hacia el casco antiguo, haz una parada en',
      en: 'To continue along the Malecón toward the old city, stop at',
      zh: '想沿滨海大道继续走向老城，可停下来看看',
    },
  },
  'fuerte-san-gil': {
    destination: 'centro-cultural-espana',
    lead: {
      es: 'Si prefieres seguir por las calles del casco antiguo, dirígete a la entrada de',
      en: 'If you want to continue through the old city streets, head to the entrance of',
      zh: '想从海边转入老城街巷，可步行前往',
    },
  },
  'plaza-de-espana': {
    destination: 'iglesia-santa-barbara',
    lead: {
      es: 'Para conocer el antiguo barrio de los canteros, continúa a pie hasta',
      en: 'To explore the old quarry workers’ neighborhood, walk on to',
      zh: '想逛过去的采石工匠街区，可从广场步行前往',
    },
  },

  "monasterio-de-san-francisco": {
    "destination": "iglesia-san-miguel",
    "lead": {
      "es": "Desde las ruinas, continúa por Juan Isidro Pérez hasta",
      "en": "From the ruins, follow Juan Isidro Pérez to",
      "zh": "从修道院遗址沿胡安·伊西德罗·佩雷斯街继续走，可到"
    }
  },
  "puerta-del-conde": {
    "destination": "iglesia-del-carmen",
    "lead": {
      "es": "Sigue por el interior de la Ciudad Colonial hasta la plazoleta de",
      "en": "Continue into the Colonial City to the square by",
      "zh": "从孔德门进入殖民城后，可以步行前往"
    }
  },
  "iglesia-santa-barbara": {
    "destination": "museo-juan-pablo-duarte",
    "lead": {
      "es": "Para seguir la historia de Duarte, baja por Isabel La Católica hasta",
      "en": "To continue Duarte’s story, follow Isabel La Católica toward",
      "zh": "想继续了解杜阿尔特，可沿伊莎贝尔天主教女王街前往"
    }
  },

  "casa-de-tostado": {
    "destination": "iglesia-santa-clara",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "museo-de-las-casas-reales": {
    "destination": "capilla-los-remedios",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "iglesia-san-miguel": {
    "destination": "iglesia-san-lazaro",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "hospital-san-nicolas-de-bari": {
    "destination": "santuario-altagracia",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "iglesia-de-las-mercedes": {
    "destination": "fuerte-de-la-concepcion",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "alcazar-de-colon": {
    "destination": "puerta-de-san-diego",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "obelisco-hembra": {
    "destination": "fuerte-san-jose",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "fuerte-de-la-concepcion": {
    "destination": "mercado-modelo",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "mercado-modelo": {
    "destination": "barrio-chino",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "museo-del-ambar": {
    "destination": "museo-del-ron",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "calle-las-damas": {
    "destination": "kahkow-experience",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
  "parque-iberoamerica": {
    "destination": "plaza-guibia",
    "lead": {
      "es": "Otra parada para tu recorrido es",
      "en": "Another stop to add to your route is",
      "zh": "行程中还可以安排"
    }
  },
};
