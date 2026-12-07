import type { Locale } from '@/i18n/routing';
import details from './nearby-content.json';

export const editorialDetails: Record<string, (typeof details)[keyof typeof details]> = details;

export const editorialCopy = {
  es: {
    about: 'Sobre este lugar',
    currentPhoto: 'Fuente de la foto actual',
    park: 'Sobre el Parque Mirador Sur',
    parkText: 'El Ayuntamiento del Distrito Nacional administra y mantiene el Parque Mirador Sur a través de su gobernación. El parque se extiende entre las avenidas Winston Churchill y Luperón, en el sur de Santo Domingo. Los senderos arbolados y la avenida paralela al mar enlazan varios accesos para caminar, correr o recorrer el parque en bicicleta.',
    parkHistory: 'La avenida y el Paseo de los Indios se inauguraron en 1970. Hoy puedes combinar una caminata por los senderos del parque con las paradas del Malecón y la Ciudad Colonial.',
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
    currentPhoto: 'Current photo source',
    park: 'About Mirador Sur Park',
    parkText: 'Santo Domingo’s National District City Hall manages and maintains Mirador Sur through the park administration. The park extends between Winston Churchill and Luperón avenues in southern Santo Domingo. Its tree-lined paths and the avenue running parallel to the coast connect several entrances for walking, running and cycling.',
    parkHistory: 'The avenue and Paseo de los Indios opened in 1970. Today you can pair a walk along the park paths with stops on the Malecón and in the Colonial City.',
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
    currentPhoto: '当前照片来源',
    park: '关于南观景公园',
    parkText: '南观景公园由圣多明各国家特区市政府通过公园管理处负责管理与维护。公园位于圣多明各南部，从温斯顿·丘吉尔大道延伸到卢佩龙大道。沿海岸平行展开的林荫步道与沿园大道串起多个入口，适合散步、跑步和骑行。',
    parkHistory: '沿园大道和印第安人步道于 1970 年启用。如今，走完园内林荫步道后，还可接着安排滨海大道和殖民城的景点。',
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
