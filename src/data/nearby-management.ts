import type { Locale } from '@/i18n/routing';

export const managementLabels = {
  "management": {
    "zh": "管理方",
    "en": "Managing organization",
    "es": "Entidad gestora"
  },
  "maintenance": {
    "zh": "设施养护",
    "en": "Site maintenance",
    "es": "Mantenimiento del lugar"
  },
  "heritage": {
    "zh": "文物保护机构",
    "en": "Heritage conservation authority",
    "es": "Autoridad de conservación patrimonial"
  },
  "church": {
    "zh": "教务主管机构",
    "en": "Ecclesiastical authority",
    "es": "Autoridad eclesiástica"
  },
  "ownership": {
    "zh": "所有方",
    "en": "Owner",
    "es": "Propiedad"
  },
  "restoration": {
    "zh": "2025 年外立面修缮项目",
    "en": "2025 façade restoration project",
    "es": "Proyecto de restauración de fachada de 2025"
  },
  "permits": {
    "zh": "场地使用许可机构",
    "en": "Venue-use permits",
    "es": "Permisos de uso del espacio"
  }
} satisfies Record<string, Record<Locale, string>>;

type Management = {
  role: keyof typeof managementLabels;
  name: Record<Locale, string>;
  source: string;
};

// Each slug is reviewed separately. Null means the available sources did not identify a present-day authority.
export const nearbyManagement: Partial<Record<string, Management | null>> = {
  "parque-iberoamerica": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/638687389703305910-1.01.20-02-12-2024-puntos-limpios-noviembre-2024.pdf#page=15"
  },
  "jardin-botanico": {
    "role": "management",
    "name": {
      "zh": "多米尼加国家植物园",
      "en": "National Botanical Garden",
      "es": "Jardín Botánico Nacional Dr. Rafael María Moscoso"
    },
    "source": "https://jbn.gob.do/"
  },
  "zoologico-nacional": {
    "role": "management",
    "name": {
      "zh": "多米尼加国家动物园（ZOODOM）",
      "en": "National Zoo (ZOODOM)",
      "es": "Parque Zoológico Nacional (ZOODOM)"
    },
    "source": "https://map.gob.do/COEDOM/Home/Details/160?Ruta=1"
  },
  "palacio-de-bellas-artes": {
    "role": "management",
    "name": {
      "zh": "美术总局",
      "en": "General Directorate of Fine Arts",
      "es": "Dirección General de Bellas Artes"
    },
    "source": "https://map.gob.do/COEDOM/Home/Details/64?Ruta=1"
  },
  "plaza-de-la-cultura": {
    "role": "management",
    "name": {
      "zh": "胡安·巴勃罗·杜阿尔特文化广场管理处（文化部）",
      "en": "Juan Pablo Duarte Cultural Plaza Administration (Ministry of Culture)",
      "es": "Gobernación de la Plaza de la Cultura Juan Pablo Duarte (Ministerio de Cultura)"
    },
    "source": "https://old.cultura.gob.do/transparencia/index.php/base-legal/category/3107-2024?download=9683%3Aresolucin-nm-20-2024-que-actualiza-el-protocolo-para-uso-de-espacios-publicos-y-parqueos-dentro-de-la-plaza-de-la-cultura-juan-pablo-duarte#page=3"
  },
  "museo-del-hombre-dominicano": {
    "role": "management",
    "name": {
      "zh": "多米尼加人博物馆",
      "en": "Museum of the Dominican Man",
      "es": "Museo del Hombre Dominicano"
    },
    "source": "https://museosrd.gob.do/museos/museo-del-hombre-dominicano/"
  },
  "museo-de-arte-moderno": {
    "role": "management",
    "name": {
      "zh": "多米尼加博物馆总局",
      "en": "General Directorate of Museums",
      "es": "Dirección General de Museos"
    },
    "source": "https://www.dgm.gob.do/transparencia/index.php/portal-t/organigrama-t?download=1215%3Amanual-de-organiacion-y-funciones-de-la-dgm#page=16"
  },
  "museo-de-historia-natural": {
    "role": "management",
    "name": {
      "zh": "国家自然历史博物馆",
      "en": "National Museum of Natural History",
      "es": "Museo Nacional de Historia Natural Eugenio de Jesús Marcano"
    },
    "source": "https://mnhn.gov.do/sobre-nosotros/quienes-somos"
  },
  "museo-de-historia-y-geografia": {
    "role": "management",
    "name": {
      "zh": "多米尼加博物馆总局",
      "en": "General Directorate of Museums",
      "es": "Dirección General de Museos"
    },
    "source": "https://dgm.gob.do/el-presidente-luis-abinader-y-el-ministro-de-cultura-roberto-angel-salcedo-encabezan-reapertura-del-museo-nacional-de-historia-y-geografia/"
  },
  "faro-a-colon": {
    "role": "management",
    "name": {
      "zh": "哥伦布灯塔管理委员会",
      "en": "Columbus Lighthouse Board of Trustees",
      "es": "Patronato Faro a Colón"
    },
    "source": "https://cultura.gob.do/transparencia/index.php/base-legal/category/324-decretos?download=7067%3Adecreto-no-290-92-que-crea-e-integra-el-patronato-faro-a-c-que-se-encargara-de-velar-por-el-mantenimiento-vigilancia-y-seguridad-del-monumento-fecha-28-09-1992&start=60#page=1"
  },
  "los-tres-ojos": {
    "role": "management",
    "name": {
      "zh": "环境与自然资源部保护区与生物多样性部门",
      "en": "Protected Areas and Biodiversity Division, Ministry of Environment and Natural Resources",
      "es": "Área de Áreas Protegidas y Biodiversidad del Ministerio de Medio Ambiente y Recursos Naturales"
    },
    "source": "https://bvearmb.do/handle/123456789/1839?locale-attribute=es"
  },
  "acuario-nacional": {
    "role": "management",
    "name": {
      "zh": "国家水族馆",
      "en": "National Aquarium",
      "es": "Acuario Nacional"
    },
    "source": "https://map.gob.do/COEDOM/Home/Details/164?Ruta=1"
  },
  "parque-colon": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://dgcine.gob.do/locaciones/locacion/parque-colon/"
  },
  "catedral-primada-de-america": {
    "role": "church",
    "name": {
      "zh": "天主教圣多明各总教区",
      "en": "Roman Catholic Archdiocese of Santo Domingo",
      "es": "Arquidiócesis de Santo Domingo"
    },
    "source": "https://arquidiocesisd.org/wp-content/uploads/2026/07/Branding-Book-ARQUIDIOCESIS-SANTO-DOMINGO-2023-baja.pdf#page=8"
  },
  "fortaleza-ozama": {
    "role": "management",
    "name": {
      "zh": "多米尼加博物馆总局",
      "en": "General Directorate of Museums",
      "es": "Dirección General de Museos"
    },
    "source": "https://www.dgm.gob.do/transparencia/index.php/portal-t/organigrama-t?download=1215%3Amanual-de-organiacion-y-funciones-de-la-dgm#page=16"
  },
  "alcazar-de-colon": {
    "role": "management",
    "name": {
      "zh": "多米尼加博物馆总局",
      "en": "General Directorate of Museums",
      "es": "Dirección General de Museos"
    },
    "source": "https://dgm.gob.do/ministerio-de-turismo-entrega-restauracion-del-alcazar-de-colon-e-inicia-proyecto-de-iluminacion-en-la-ciudad-colonial/"
  },
  "museo-de-las-casas-reales": {
    "role": "management",
    "name": {
      "zh": "多米尼加博物馆总局",
      "en": "General Directorate of Museums",
      "es": "Dirección General de Museos"
    },
    "source": "https://www.dgm.gob.do/transparencia/index.php/portal-t/organigrama-t?download=1215%3Amanual-de-organiacion-y-funciones-de-la-dgm#page=16"
  },
  "panteon-nacional": {
    "role": "management",
    "name": {
      "zh": "多米尼加共和国文化部",
      "en": "Ministry of Culture of the Dominican Republic",
      "es": "Ministerio de Cultura de la República Dominicana"
    },
    "source": "https://ley.do/decretos/2023/decreto-214-2023/"
  },
  "calle-las-damas": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/638417123200060833-1.01.35-01.24-plan-de-rutas-frecuencias-y-horarios-de-servicio-de-barrido.pdf#page=10"
  },
  "plaza-de-espana": {
    "role": "permits",
    "name": {
      "zh": "国家古迹遗产局",
      "en": "National Directorate of Monumental Heritage",
      "es": "Dirección Nacional de Patrimonio Monumental"
    },
    "source": "https://cultura.gob.do/wp-content/uploads/2026/01/Resolucion-No.-22-2022.pdf"
  },
  "puerta-del-conde": {
    "role": "management",
    "name": {
      "zh": "多米尼加共和国国防部",
      "en": "Ministry of Defense of the Dominican Republic",
      "es": "Ministerio de Defensa de la República Dominicana"
    },
    "source": "https://bibliotecadelcongreso.gob.do/gaceta/Gaceta_oficial_2001.pdf#page=695"
  },
  "parque-independencia": {
    "role": "management",
    "name": {
      "zh": "多米尼加共和国国防部",
      "en": "Ministry of Defense of the Dominican Republic",
      "es": "Ministerio de Defensa de la República Dominicana"
    },
    "source": "https://bibliotecadelcongreso.gob.do/gaceta/Gaceta_oficial_2001.pdf#page=695"
  },
  "puerta-de-la-misericordia": {
    "role": "heritage",
    "name": {
      "zh": "国家古迹遗产局",
      "en": "National Directorate of Monumental Heritage",
      "es": "Dirección Nacional de Patrimonio Monumental"
    },
    "source": "https://www.cultura.gob.do/transparencia/index.php/plan-estrategico/informes?download=8329%3Amemoria-institucional-del-ministerio-de-cultura-2022#page=29"
  },
  "monasterio-de-san-francisco": {
    "role": "heritage",
    "name": {
      "zh": "国家古迹遗产局",
      "en": "National Directorate of Monumental Heritage",
      "es": "Dirección Nacional de Patrimonio Monumental"
    },
    "source": "https://cultura.gob.do/wp-content/uploads/2025/11/Memoria-Institucional-2019.pdf#page=58"
  },
  "hospital-san-nicolas-de-bari": {
    "role": "heritage",
    "name": {
      "zh": "国家古迹遗产局",
      "en": "National Directorate of Monumental Heritage",
      "es": "Dirección Nacional de Patrimonio Monumental"
    },
    "source": "https://dgcine.gob.do/locaciones/locacion/ruinas-del-hospital-nicolas-de-bari/"
  },
  "convento-de-los-dominicos": {
    "role": "church",
    "name": {
      "zh": "道明会圣多明各修院团体",
      "en": "Dominican friars of the Convent of Santo Domingo",
      "es": "Comunidad dominica del Convento de Santo Domingo"
    },
    "source": "https://www.dominicos.org/noticia/inicio-prenoviciado-republica-dominicana-2026/"
  },
  "iglesia-de-las-mercedes": {
    "role": "church",
    "name": {
      "zh": "天主教圣多明各总教区",
      "en": "Roman Catholic Archdiocese of Santo Domingo",
      "es": "Arquidiócesis de Santo Domingo"
    },
    "source": "https://arquidiocesisd.org/solemnidad-de-nuestra-senora-de-las-mercedes-patrona-de-republica-dominicana-diario-catolico-2/"
  },
  "casa-de-tostado": {
    "role": "management",
    "name": {
      "zh": "多米尼加博物馆总局",
      "en": "General Directorate of Museums",
      "es": "Dirección General de Museos"
    },
    "source": "https://dgm.gob.do/transparencia/phocadownload/PlanEstrategico/memoriainstitucional%202025.pdf#page=37"
  },
  "museo-de-la-resistencia": {
    "role": "management",
    "name": {
      "zh": "爱国基金会联合会理事会",
      "en": "Board of the Federation of Patriotic Foundations",
      "es": "Consejo Directivo de la Federación de Fundaciones Patrióticas"
    },
    "source": "https://s3-eu-west-1.amazonaws.com/s3-euw1-ap-pe-ws4-cws-documents.ri-prod/9781032750859/Decreto%20No.%20404-11.pdf#page=4"
  },
  "museo-del-ambar": {
    "role": "ownership",
    "name": {
      "zh": "豪尔赫·卡里达德",
      "en": "Jorge Caridad",
      "es": "Jorge Caridad"
    },
    "source": "https://museosrd.gob.do/el-museo-mundo-del-ambar-la-trayectoria-de-una-institucion-comprometida-con-la-comunidad-y-la-ciencia/"
  },
  "obelisco-macho": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/638747975590792307-1.01.07-10-02-2025-brigada-especial-y-cronograma-de-trabajo-al-2025-.pdf#page=7"
  },
  "palacio-nacional": {
    "role": "maintenance",
    "name": {
      "zh": "总统府行政部",
      "en": "Administrative Ministry of the Presidency",
      "es": "Ministerio Administrativo de la Presidencia"
    },
    "source": "https://mapre.gob.do/transparencia/estructura-organica-de-la-institucion/"
  },
  "estadio-quisqueya": {
    "role": "management",
    "name": {
      "zh": "基斯克亚球场管理与维护委员会",
      "en": "Quisqueya Stadium Administration and Maintenance Board",
      "es": "Patronato de Administración y Cuidado del Estadio Quisqueya"
    },
    "source": "https://eldia.com.do/administracion-estadio-quisqueya-quedaria-en-manos-de-corporacion-y-no-de-patronato/"
  },
  "parque-mirador-del-este": {
    "role": "management",
    "name": {
      "zh": "哥伦布灯塔管理委员会",
      "en": "Columbus Lighthouse Board of Trustees",
      "es": "Patronato Faro a Colón"
    },
    "source": "https://cultura.gob.do/wp-content/uploads/2025/11/Decreto-No.-57-95-que-pone-el-Parque-Mirador-este-bajo-responsabilidad-del-Patronato-Faro-a-Colon-de-fecha-10-03-1995.pdf#page=2"
  },
  "malecon-de-santo-domingo": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/639142671324135893-PPM-2026%2C-RENDICION-DE-CUENTAS-ANUAL%2C-DISTRITO-NACIONAL.pdf#page=15"
  },
  "plaza-de-la-bandera": {
    "role": "management",
    "name": {
      "zh": "多米尼加共和国国防部",
      "en": "Ministry of Defense of the Dominican Republic",
      "es": "Ministerio de Defensa de la República Dominicana"
    },
    "source": "https://noticiassin.com/adn-aclara-no-posee-jurisdiccion-sobre-la-plaza-de-la-bandera/"
  },
  "parque-nunez-de-caceres": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://adn.gob.do/carolina-supervisa-avances-en-remodelacion-del-parque-nunez-de-caceres/"
  },
  "parque-las-praderas": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/638554228668028238-PPM-2024%2C-RENDICION-CUENTA-ANUAL%2C-DISTRITO-NACIONAL.pdf#page=40"
  },
  "atarazanas-reales": {
    "role": "management",
    "name": {
      "zh": "多米尼加博物馆总局",
      "en": "General Directorate of Museums",
      "es": "Dirección General de Museos"
    },
    "source": "https://cultura.gob.do/wp-content/uploads/2026/01/RESOLUCION-NO.13-2022-Que-Aprueba-la-Estructura-Organizativa-de-la-Direccion-General-de-Museos-de-fecha-14-07-2022.pdf#page=11"
  },
  "casa-del-cordon": {
    "role": "management",
    "name": {
      "zh": "泰诺文化中心（由多米尼加大众银行支持）",
      "en": "Taíno Cultural Center (supported by Banco Popular Dominicano)",
      "es": "Centro Cultural Taíno Casa del Cordón (auspiciado por Banco Popular Dominicano)"
    },
    "source": "https://casadelcordon.com/guiadidactica#page=4"
  },
  "quinta-dominica": {
    "role": "management",
    "name": {
      "zh": "多米尼卡庭院艺术中心",
      "en": "Quinta Dominica",
      "es": "Quinta Dominica"
    },
    "source": "https://museosrd.gob.do/museos/quinta-dominica/"
  },
  "museo-infantil-trampolin": {
    "role": "management",
    "name": {
      "zh": "蹦床儿童博物馆",
      "en": "Museo Infantil Trampolín",
      "es": "Museo Infantil Trampolín"
    },
    "source": "https://trampolin.org.do/quienes-somos/"
  },
  "teatro-nacional-eduardo-brito": {
    "role": "management",
    "name": {
      "zh": "爱德华多·布里托国家剧院总管理与艺术部门",
      "en": "General and Artistic Directorate, Eduardo Brito National Theatre",
      "es": "Dirección General y Artística del Teatro Nacional Eduardo Brito"
    },
    "source": "https://teatronacional.gob.do/sobre-nosotros/direccion-general-y-artistica/"
  },
  "museo-del-larimar": {
    "role": "management",
    "name": {
      "zh": "Ámbar Nacional（AMBASA）",
      "en": "Ámbar Nacional (AMBASA)",
      "es": "Ámbar Nacional (AMBASA)"
    },
    "source": "https://larimarmuseum.com/conocenos/"
  },
  "monumento-montesinos": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://adn.gob.do/adn-interviene-monumento-fray-antonio-de-montesino-y-su-playa/"
  },
  "regina-angelorum": {
    "role": "church",
    "name": {
      "zh": "天主教圣多明各总教区",
      "en": "Roman Catholic Archdiocese of Santo Domingo",
      "es": "Arquidiócesis de Santo Domingo"
    },
    "source": "https://www.plazadelahispanidad.com/es/visita/iglesia-convento-regina-angelorum"
  },
  "parque-duarte": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/638428971984285713-1.01.07-02-24-cronograma-brigada-especial-adn-2024.pdf#page=9"
  },
  "parque-hostos": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/638747975590792307-1.01.07-10-02-2025-brigada-especial-y-cronograma-de-trabajo-al-2025-.pdf#page=7"
  },
  "fuerte-san-gil": {
    "role": "heritage",
    "name": {
      "zh": "国家古迹遗产局",
      "en": "National Directorate of Monumental Heritage",
      "es": "Dirección Nacional de Patrimonio Monumental"
    },
    "source": "https://cultura.gob.do/wp-content/uploads/2025/11/Memoria-Institucional-2019.pdf#page=58"
  },
  "capilla-rosario-villa-duarte": {
    "role": "permits",
    "name": {
      "zh": "国家古迹遗产局",
      "en": "National Directorate of Monumental Heritage",
      "es": "Dirección Nacional de Patrimonio Monumental"
    },
    "source": "https://cultura.gob.do/wp-content/uploads/2026/01/Resolucion-No.-22-2022.pdf"
  },
  "obelisco-hembra": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/638747975590792307-1.01.07-10-02-2025-brigada-especial-y-cronograma-de-trabajo-al-2025-.pdf#page=7"
  },
  "centro-cultural-espana": {
    "role": "management",
    "name": {
      "zh": "西班牙国际发展合作署（AECID）",
      "en": "Spanish Agency for International Development Cooperation (AECID)",
      "es": "Agencia Española de Cooperación Internacional para el Desarrollo (AECID)"
    },
    "source": "https://ccesd.aecid.es/cce/sobre-el-cce"
  },
  "iglesia-santa-barbara": {
    "role": "church",
    "name": {
      "zh": "多米尼加军警教区",
      "en": "Military Ordinariate of the Dominican Republic",
      "es": "Ordinariato Castrense de la República Dominicana"
    },
    "source": "https://eldia.com.do/iglesia-santa-barbara-es-catedral-castrense/"
  },
  "iglesia-san-miguel": {
    "role": "church",
    "name": {
      "zh": "圣弥额尔总领天使堂区",
      "en": "Saint Michael the Archangel Parish",
      "es": "Parroquia San Miguel Arcángel"
    },
    "source": "https://misas.uachatec.com.mx/horarios-de-misa-santo-domingo/zona/colonial/"
  },
  "iglesia-del-carmen": {
    "role": "church",
    "name": {
      "zh": "加尔默罗圣母与纳匝肋人耶稣堂区",
      "en": "Our Lady of Mount Carmel and Jesus the Nazarene Parish",
      "es": "Parroquia Nuestra Señora del Carmen y Jesús Nazareno"
    },
    "source": "https://arquidiocesisd.org/directoriocatolico/"
  },
  "museo-juan-pablo-duarte": {
    "role": "management",
    "name": {
      "zh": "杜阿尔特研究院",
      "en": "Duartian Institute",
      "es": "Instituto Duartiano"
    },
    "source": "https://institutoduartiano.gob.do/quienes-somos/dependencias/museo-juan-pablo-duarte/"
  },
  "iglesia-santa-clara": {
    "role": "management",
    "name": {
      "zh": "圣克拉拉学校（桑查枢机仁爱修女会）",
      "en": "Santa Clara School (Sisters of Charity of Cardinal Sancha)",
      "es": "Colegio Santa Clara (Hermanas de la Caridad del Cardenal Sancha)"
    },
    "source": "https://ccsanchasd.edu.do/portal/directorio-de-centros-sanchinos-republica-dominicana/"
  },
  "capilla-los-remedios": {
    "role": "restoration",
    "name": {
      "zh": "多米尼加共和国旅游部",
      "en": "Ministry of Tourism of the Dominican Republic",
      "es": "Ministerio de Turismo de la República Dominicana"
    },
    "source": "https://ceiztur.gob.do/categoria/noticias/turismo-inaugura-la-restauracion-de-15-fachadas-patrimoniales-en-la-ciudad-colonial"
  },
  "iglesia-san-lazaro": {
    "role": "restoration",
    "name": {
      "zh": "多米尼加共和国旅游部",
      "en": "Ministry of Tourism of the Dominican Republic",
      "es": "Ministerio de Turismo de la República Dominicana"
    },
    "source": "https://ceiztur.gob.do/categoria/noticias/turismo-inaugura-la-restauracion-de-15-fachadas-patrimoniales-en-la-ciudad-colonial"
  },
  "santuario-altagracia": {
    "role": "church",
    "name": {
      "zh": "天主教圣多明各总教区",
      "en": "Roman Catholic Archdiocese of Santo Domingo",
      "es": "Arquidiócesis de Santo Domingo"
    },
    "source": "https://dukx4ewcvnyp6.cloudfront.net/wp-content/uploads/2024/05/ARQUIDIOCESIS-DE-SANTO-DOMINGO.pdf#page=9"
  },
  "fuerte-de-la-concepcion": {
    "role": "heritage",
    "name": {
      "zh": "国家古迹遗产局",
      "en": "National Directorate of Monumental Heritage",
      "es": "Dirección Nacional de Patrimonio Monumental"
    },
    "source": "https://cultura.gob.do/wp-content/uploads/2025/11/Memoria-Institucional-2019.pdf#page=58"
  },
  "puerta-de-san-diego": {
    "role": "heritage",
    "name": {
      "zh": "国家古迹遗产局",
      "en": "National Directorate of Monumental Heritage",
      "es": "Dirección Nacional de Patrimonio Monumental"
    },
    "source": "https://old.cultura.gob.do/index.php/sobre-nosotros/quienes-somos/item/download/42_a1d446fac80dac63d6c827a6d199e22b#page=1"
  },
  "fuerte-san-jose": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/638747975590792307-1.01.07-10-02-2025-brigada-especial-y-cronograma-de-trabajo-al-2025-.pdf#page=7"
  },
  "mercado-modelo": {
    "role": "management",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/639142671324135893-PPM-2026%2C-RENDICION-DE-CUENTAS-ANUAL%2C-DISTRITO-NACIONAL.pdf#page=51"
  },
  "barrio-chino": {
    "role": "maintenance",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://www.sismap.gob.do/Municipal/uploads/evidencias/638248517191206807-1.02.B-07-23-cumplimiento-plan-de-barrido-literal-sur-junio-2023.pdf#page=2"
  },
  "plaza-guibia": {
    "role": "management",
    "name": {
      "zh": "圣多明各国家特区市政府（ADN）",
      "en": "Santo Domingo National District City Hall (ADN)",
      "es": "Ayuntamiento del Distrito Nacional (ADN)"
    },
    "source": "https://eldia.com.do/alcaldia-del-distrito-nacional-ordena-el-cierre-temporal-de-guibia-por-deterioro-en-su-estructura/"
  },
  "museo-del-ron": {
    "role": "management",
    "name": {
      "zh": "多米尼加朗姆酒博物馆",
      "en": "Dominican Rum Museum",
      "es": "Museo del Ron Dominicano"
    },
    "source": "https://museodelron.do/"
  },
  "kahkow-experience": {
    "role": "management",
    "name": {
      "zh": "Kahkow",
      "en": "Kahkow",
      "es": "Kahkow"
    },
    "source": "https://kahkow.do/tiendas/"
  }
};
