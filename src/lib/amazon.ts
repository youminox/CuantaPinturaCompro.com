export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate URL with automatic region support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinES" | "asinUS" | "queryES" | "queryUS">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the visitor is in Spain/Europe or Americas/Latam
 * based on browser timezone and locale.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  "pinturas-interior-y-exterior": {
    id: "bruguer-ultra-resist",
    badge: "🏆 Referencia en Paredes Lavables",
    title: "Bruguer Ultra Resist — Pintura Plástica Mate Hidrofóbica Interior",
    subtitle:
      "Tecnología repelente a manchas líquidas, alta cubrición (10–12 m²/L) y acabado mate sedoso lavable para salones y pasillos.",
    features: [
      "Rendimiento real aproximado de 10–12 m² por litro y mano sobre pared lisa",
      "Resiste roces y manchas domésticas sin dejar brillos al limpiar con paño húmedo",
      "Fórmula al agua de bajo olor, secado al tacto en 30 min y repintado en 3–4 h",
    ],
    queryES: "Bruguer Ultra Resist pintura plastica mate blanco",
    queryUS: "interior washable matte wall paint primer in one gallon",
    ctaLabel: "Ver precio en Amazon",
  },
  "humedades-imprimaciones-e-impermeabilizantes": {
    id: "zinsser-bin-sealer",
    badge: "🛡️ Bloqueador #1 de Manchas y Humedad",
    title: "Zinsser B-I-N — Imprimación Selladora Base Goma Laca",
    subtitle:
      "El estándar profesional para sellar manchas secas de goteras, nicotina, nudos de madera, olores y superficies difíciles sin lijar.",
    features: [
      "Bloquea manchas de agua, humo y taninos de forma permanente en 1 capa",
      "Secado ultrarrápido (repintable en 45 minutos) con adherencia sobre brillo",
      "Rendimiento de 10–12 m²/L, ideal antes de dar pintura plástica o esmalte blanco",
    ],
    queryES: "Zinsser BIN imprimacion goma laca selladora",
    queryUS: "Zinsser B-I-N Shellac-Base Primer Sealer",
    ctaLabel: "Ver oferta en Amazon",
  },
  "esmaltes-madera-metal-y-muebles": {
    id: "rust-oleum-chalked",
    badge: "✨ Favorita para Renovar Muebles",
    title: "Rust-Oleum Chalked — Pintura a la Tiza Ultra Mate para Muebles",
    subtitle:
      "Renueva cómodas, sillas, puertas y melamina con una cobertura aterciopelada de alta adherencia y mínimo lijado previo.",
    features: [
      "Acabado tiza ultra mate de alta opacidad (cubre en 1–2 manos ligeras)",
      "Apta para madera, melamina preparada, metal y cerámica en interiores",
      "Secado rápido al tacto en 30 minutos; admite cera protectora o barniz mate al agua",
    ],
    queryES: "Rust-Oleum Chalked pintura a la tiza muebles",
    queryUS: "Rust-Oleum Chalked Ultra Matte Furniture Paint",
    ctaLabel: "Ver colores en Amazon",
  },
  "pistolas-de-pintar-y-equipos-airless": {
    id: "bosch-pfs-5000-e",
    badge: "⚡ Turbina Todoterreno 1.200 W",
    title: "Bosch PFS 5000 E — Sistema de Pulverización AllPaint (1.200 W)",
    subtitle:
      "Pulveriza pintura plástica de pared, esmaltes y barnices con 3 boquillas dedicadas y motor sobre ruedas para cero fatiga en techos.",
    features: [
      "Potencia real de 1.200 W con caudal regulable hasta 500 ml/min (3 m²/min)",
      "Manguera flexible de 4 metros y doble depósito ConstantFeed de 1.000 ml",
      "Boquilla blanca para pared, gris para barnices y negra para esmaltes",
    ],
    queryES: "Bosch PFS 5000 E pistola de pintar electrica",
    queryUS: "Wagner FLEXiO 590 HVLP Paint Sprayer",
    ctaLabel: "Ver oferta en Amazon",
  },
  "rodillos-brochas-y-extensores": {
    id: "purdy-wooster-pro",
    badge: "🖌️ Acabado Sin Marcas ni Salpicaduras",
    title: "Pentrilo Velourex / Purdy Clearcut Glide — Dúo Profesional de Acabado",
    subtitle:
      "Microfibra densa antigoteo para paredes lisas combinada con brocha angular de corte preciso para recortar techos y marcos a pulso.",
    features: [
      "Rodillo de microfibra de alta carga con mínima piel de naranja y cero pelusa",
      "Filamentos sintéticos afilados para líneas limpias en esquinas y rodapiés",
      "Compatible con pinturas plásticas, acrílicas y esmaltes al agua",
    ],
    queryES: "Pentrilo Velourex rodillo microfibra antigoteo",
    queryUS: "Purdy Clearcut Glide angled paint brush 2.5 inch",
    ctaLabel: "Ver en Amazon",
  },
  "lijadoras-decapadores-y-preparacion": {
    id: "bosch-gtr-550",
    badge: "🌀 Lijado de Paredes y Techos Sin Polvo",
    title: "Bosch GTR 550 Professional — Lijadora de Pared Jirafa (225 mm)",
    subtitle:
      "Cabezal UltraFlexible con efecto succión en techo para alisar pladur, masilla de renovación y paredes enteras reduciendo el polvo al mínimo.",
    features: [
      "Motor de 550 W con velocidad variable (340–910 rpm) y plato de 225 mm",
      "Efecto vacío de techo que alivia el peso percibido al lijar en altura",
      "Compatible con discos de malla abrasiva sin polvo tipo Mirka Abranet",
    ],
    queryES: "Bosch GTR 550 Professional lijadora de pared jirafa",
    queryUS: "drywall sander vacuum dustless 225mm extendable",
    ctaLabel: "Ver disponibilidad en Amazon",
  },
  "cintas-proteccion-y-seguridad": {
    id: "tesa-precision-4334",
    badge: "📏 Líneas Perfectas Sin Sangrado",
    title: "Tesa Precision Mask 4334 / FrogTape — Cinta Washi de Precisión",
    subtitle:
      "Papel washi ultrafino con adhesivo acrílico equilibrado que sella el borde contra filtraciones y se retira limpia sin arrancar pintura.",
    features: [
      "Borde extrafino para cortes limpios entre dos colores y molduras",
      "Permanece hasta 6 meses en interior (o 8 semanas en exterior) sin dejar residuo",
      "Imprescindible junto a mascarilla 3M 6200 A2P2 al pulverizar con pistola",
    ],
    queryES: "Tesa Precision Mask 4334 cinta carrocero amarilla",
    queryUS: "FrogTape Multi-Surface Painters Tape PaintBlock",
    ctaLabel: "Ver pack en Amazon",
  },
  "medidores-escaleras-y-calculo": {
    id: "bosch-glm-50-27",
    badge: "📐 Cubica m² en Segundos",
    title: "Bosch GLM 50-27 CG — Medidor Láser Verde 50 m con Modo Área de Pared",
    subtitle:
      "Mide paredes, techos y fachadas con rayo verde de alta visibilidad, suma metros cuadrados automáticamente y envía planos por Bluetooth.",
    features: [
      "Alcance de 50 metros con precisión de ±1,5 mm y láser verde 4× más visible",
      "Función específica de suma de superficies de paredes para calcular pintura",
      "Carcasa IP65 resistente a salpicaduras, polvo de obra y caídas de 1,5 m",
    ],
    queryES: "Bosch GLM 50-27 CG medidor laser verde",
    queryUS: "Bosch GLM165-27CG Blaze Green Beam Laser Measure",
    ctaLabel: "Ver precio en Amazon",
  },
};
