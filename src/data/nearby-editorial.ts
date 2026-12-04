import type { Locale } from '@/i18n/routing';
import details from './nearby-content.json';

export const editorialDetails: Record<string, (typeof details)[keyof typeof details]> = details;

export const editorialCopy = {
  es: {
    about: 'Sobre este lugar',
    park: 'Administración del Parque Mirador Sur',
    parkText: 'El Ayuntamiento del Distrito Nacional administra y mantiene el Parque Mirador Sur a través de su gobernación. Los paseos arbolados y la avenida que bordea el parque conectan distintos accesos para caminar y hacer ejercicio en el sur de Santo Domingo.',
    parkOffice: 'Gobernación del Parque Mirador Sur',
    camera: 'Dónde tomar fotos',
    cameraQuestion: '¿Desde dónde conviene tomar una foto?',
    routeQuestion: '¿Con qué lugar puedo combinar la visita?',
    map: 'Buscar {name} en Google Maps',
    walk: 'Ruta a pie hasta {name}',
    onward: 'Trayecto hasta {name}',
    directions: 'Cómo llegar a {name} desde Mirador Sur',
  },
  en: {
    about: 'About this place',
    park: 'Who manages Mirador Sur Park',
    parkText: 'Santo Domingo’s National District City Hall manages and maintains Mirador Sur through the park administration. Tree-lined paths and the avenue alongside the park connect several entrances for walking and exercise in southern Santo Domingo.',
    parkOffice: 'Mirador Sur Park Administration',
    camera: 'Where to take photos',
    cameraQuestion: 'Where is a good spot for a photo?',
    routeQuestion: 'Which stop can I pair with this visit?',
    map: 'Find {name} on Google Maps',
    walk: 'Walk to {name}',
    onward: 'Directions to {name}',
    directions: 'Get directions to {name} from Mirador Sur',
  },
  zh: {
    about: '关于这处景点',
    park: '南观景公园的管理主体',
    parkText: '南观景公园由圣多明各国家特区市政府通过公园管理处负责管理与维护。林荫步道和沿园大道串起多个入口，是圣多明各南部散步和运动的公共空间。',
    parkOffice: '南观景公园管理处',
    camera: '拍照机位',
    cameraQuestion: '站在哪里拍照比较合适？',
    routeQuestion: '可以和哪一站安排在同一次游览？',
    map: '在 Google 地图查找{name}',
    walk: '步行前往{name}',
    onward: '查看前往{name}的路线',
    directions: '从南观景公园导航至{name}',
  },
} satisfies Record<Locale, Record<string, string>>;
