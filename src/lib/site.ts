export const SITE_DOMAIN = "CuantaPinturaCompro.com";
export const SITE_NAME = "Cuánta Pintura Compro";
export const SITE_URL = "https://cuantapinturacompro.com";
export const SITE_TAGLINE = "Calculadora de Litros, Galones y Guía de Pintura para Hogar y Reformas";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-19";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "pinturas-interior-y-exterior",
    name: "Pinturas de Interior, Fachadas y Azulejos",
    shortName: "Pinturas Interior y Exterior",
    icon: "🏠",
    badge: "Paredes · Techos · Fachadas",
    description:
      "Comparativas reales de pinturas plásticas lavables, monocapa, fachadas impermeables, esmaltes para azulejos sin obras y técnicas de color y acabados.",
    seoTitle: "Pinturas de Interior, Fachadas y Azulejos: Guías y Comparativas",
    seoDescription:
      "Analizamos las mejores pinturas plásticas blancas, acrílicas para fachada, epoxi de suelos y renovadores de azulejos en Amazon con rendimiento real por m².",
  },
  {
    id: "humedades-imprimaciones-e-impermeabilizantes",
    name: "Humedades, Imprimaciones e Impermeabilizantes",
    shortName: "Humedades e Imprimaciones",
    icon: "💧",
    badge: "Antimoho · Selladores · Caucho",
    description:
      "Soluciones definitivas contra moho, condensación, salitre y filtraciones: imprimaciones bloqueadoras Zinsser y Kilz, cauchos Sika y selladores de pladur.",
    seoTitle: "Pinturas Antimoho, Imprimaciones e Impermeabilizantes: Guía Técnica",
    seoDescription:
      "Cómo diagnosticar condensación, capilaridad o filtraciones y elegir la mejor pintura antihumedad, imprimación goma laca o caucho líquido para terrazas.",
  },
  {
    id: "esmaltes-madera-metal-y-muebles",
    name: "Esmaltes, Madera, Metal y Renovación de Muebles",
    shortName: "Madera, Metal y Muebles",
    icon: "🪑",
    badge: "Chalk Paint · Lacas · Antióxido",
    description:
      "Guías prácticas y comparativas para lacar puertas, renovar muebles de melamina con chalk paint, proteger madera exterior con lasur y pintar hierro oxidado.",
    seoTitle: "Esmaltes, Chalk Paint, Lasures y Pintura Antióxido para Muebles",
    seoDescription:
      "Compara esmaltes al agua ecológicos, pintura a la tiza Rust-Oleum y La Pajarita, lasures Xylazel y antioxidantes directos al hierro como Hammerite y Oxirite.",
  },
  {
    id: "pistolas-de-pintar-y-equipos-airless",
    name: "Pistolas de Pintar Eléctricas y Equipos Airless",
    shortName: "Pistolas y Airless",
    icon: "🔫",
    badge: "HVLP · Turbinas · Airless",
    description:
      "Análisis a fondo de pistolas eléctricas Bosch PFS, Wagner FLEXiO, equipos Airless Control Pro y Graco Magnum, regulación de viscosidad y cálculo de merma.",
    seoTitle: "Mejores Pistolas de Pintar Eléctricas y Máquinas Airless en Amazon",
    seoDescription:
      "Reseñas técnicas, duelos directos y guía de uso de pistolas HVLP y sistemas Airless para pintar paredes, techos, fachadas y lacar muebles sin atascos.",
  },
  {
    id: "rodillos-brochas-y-extensores",
    name: "Rodillos Antigoteo, Brochas y Extensores",
    shortName: "Rodillos y Brochas",
    icon: "🖌️",
    badge: "Microfibra · Flocado · Recorte",
    description:
      "Selección de rodillos antigoteo de microfibra y pelo largo, brochas angulares Purdy y Wooster para recortar sin marcas y pértigas telescópicas.",
    seoTitle: "Rodillos Antigoteo, Brochas Profesionales y Pértigas de Pintor",
    seoDescription:
      "Qué longitud de pelo elegir según tu pared y comparativa de los mejores rodillos Pentrilo, Purdy y Wooster para pintar sin salpicaduras ni piel de naranja.",
  },
  {
    id: "lijadoras-decapadores-y-preparacion",
    name: "Lijadoras, Decapadores y Preparación de Paredes",
    shortName: "Lijadoras y Preparación",
    icon: "🛠️",
    badge: "Jirafas · Masillas · Gotelé",
    description:
      "Equipos para dejar la pared perfecta antes de pintar: lijadoras jirafa con aspiración, excéntricas para madera, masillas para quitar gotelé y decapadores.",
    seoTitle: "Lijadoras de Pared, Masillas y Preparación de Superficies",
    seoDescription:
      "Compara lijadoras jirafa Bosch y Einhell, mallas sin polvo Mirka Abranet, masillas Aguaplast y aprende a reparar grietas y alisar gotelé paso a paso.",
  },
  {
    id: "cintas-proteccion-y-seguridad",
    name: "Cintas de Carrocero, Protección y Mascarillas",
    shortName: "Cintas y Seguridad",
    icon: "🛡️",
    badge: "Washi · Cubretodos · Filtros A2P2",
    description:
      "Cintas de precisión que no levantan pintura (Tesa 4334, FrogTape), papeles con cinta 2-en-1, fieltros antideslizantes y mascarillas 3M con filtros para vapores.",
    seoTitle: "Cintas de Carrocero de Precisión, Cubretodos y Mascarillas de Pintor",
    seoDescription:
      "Evita filtraciones de pintura y protege tu salud: análisis de cintas washi Tesa y FrogTape, plásticos cubretodo y filtros A1P2/A2P3 para pintar con pistola.",
  },
  {
    id: "medidores-escaleras-y-calculo",
    name: "Medidores Láser, Escaleras y Cálculo de Pintura",
    shortName: "Medición, Escaleras y Cálculo",
    icon: "📐",
    badge: "m² · Higrómetros · Plataformas",
    description:
      "Herramientas de precisión para cubicar tu reforma sin fallar: medidores láser Bosch y Leica, higrómetros de pared, escaleras Hailo, plataformas Werner y fórmulas.",
    seoTitle: "Medidores Láser, Higrómetros, Escaleras y Cálculo de Pintura",
    seoDescription:
      "Fórmulas exactas para calcular litros, galones y presupuesto, junto con las mejores escaleras con bandeja, plataformas plegables y medidores láser de m².",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
