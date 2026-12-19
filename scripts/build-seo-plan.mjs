#!/usr/bin/env node
/**
 * Builds the 300-item zero-cannibalization SEO Master Plan (data/seo-plan.json)
 * for CuantaPinturaCompro.com:
 * - 150 Transactional (54 single-product, 32 top-ranking, 30 product-type, 16 brand, 18 vs-comparison)
 * - 150 Informational (calculation, surface prep, humidity, finishes, tool techniques, safety)
 * - Exact 20 requiresImage: true (all Day-1 flagship transactional items)
 * - 60 Day-1 indexed (20% active on 2026-12-18, 7-8 per cluster)
 * - 240 Vault ISR drip-feed (80% remaining, 2/day over 120 consecutive days 2026-12-19 -> 2027-04-17)
 */
import fs from "node:fs";
import path from "node:path";

const LAUNCH_DATE = "2026-12-19";

const PHOTO_BRIEFS = {
  "mejores-pistolas-de-pintar-electricas":
    "Modern corded HVLP electric paint sprayer with detached floor turbine hose resting beside a masked white wall and clean paint cup",
  "mejores-maquinas-pintar-airless":
    "Compact high-pressure airless paint sprayer pump unit with flexible suction tube inside a 15-liter white paint bucket on canvas drop cloth",
  "bosch-pfs-5000-e-opiniones-analisis":
    "Heavy-duty green-and-black portable wheeled turbine paint sprayer connected to a corrugated air hose and handheld spray gun in a bright room",
  "wagner-control-pro-250-m-analisis":
    "Yellow-and-black wheeled airless paint sprayer system standing beside a freshly coated minimalist plaster wall and metallic spray lance",
  "wagner-w-590-flexio-vs-bosch-pfs-3000-2":
    "Two distinct electric HVLP paint spray guns side by side on a clean wooden painter workbench next to viscosity test cups and fresh painted boards",
  "mejores-pinturas-blancas-lavables-interior":
    "Open 15-liter matte white interior paint bucket with creamy paint swirl next to a microfiber roller on a freshly painted sunlit living room wall",
  "mejores-pinturas-fachadas-exteriores-impermeables":
    "Freshly painted smooth white Mediterranean exterior stucco facade wall with paint bucket and long-nap exterior roller on a sunlit stone patio",
  "mejores-pinturas-azulejos-bano-cocina":
    "Half-renovated bathroom ceramic subway tile wall transitioning smoothly into satin off-white tile paint with a clean foam mini roller",
  "mejores-pinturas-antimoho-anticondensacion":
    "Clean renovated white bathroom ceiling corner and wall treated with matte anti-mold coating beside a breathable paint can and soft brush",
  "mejores-impermeabilizantes-terrazas-caucho-liquido":
    "Rooftop concrete terrace deck being coated with thick elastomeric terracotta-red waterproofing liquid rubber membrane and fiberglass mesh",
  "zinsser-bin-imprimacion-goma-laca-analisis":
    "Stain-blocking bright white shellac primer coat cleanly sealing water-stained plaster wall beside an angled synthetic brush and stirring stick",
  "mejores-pinturas-chalk-paint-muebles":
    "Vintage solid wood chest of drawers partially transformed with velvety sage-green matte chalk paint next to natural wax brush on workshop floor",
  "mejores-esmaltes-antioxido-hierro-metal":
    "Wrought iron garden railing freshly coated in smooth satin matte black anti-rust metal enamel with a narrow trim brush resting on drop cloth",
  "mejores-rodillos-antigoteo-paredes-techos":
    "High-density white microfiber anti-drip paint roller loaded evenly with matte paint inside a ribbed metal paint grid tray on oak floor",
  "mejores-brochas-profesionales-recorte-lacado":
    "Set of handcrafted angled sash cutting-in paintbrushes with fine tapered synthetic filaments and natural wood handles on clean linen drop cloth",
  "mejores-lijadoras-pared-techo-jirafa":
    "Long-neck telescopic drywall giraffe wall sander with circular 225mm mesh sanding pad and vacuum hose leaning against newly plastered gypsum wall",
  "mejores-masillas-alisar-paredes-quitar-gotele":
    "Wide flexible stainless-steel skimming blade smoothing creamy white plaster filler smoothly over textured stucco wall in warm side light",
  "mejores-cintas-carrocero-precision-pintor":
    "Ultra-crisp yellow Japanese washi painter masking tape cleanly peeled back at 45 degrees revealing a razor-sharp two-tone painted wall edge",
  "mejores-mascarillas-filtros-pintar-pistola":
    "Half-face reusable respirator mask equipped with dual organic vapor and particulate cartridges beside safety goggles on a painter prep table",
  "mejores-medidores-laser-metros-cuadrados-pintura":
    "Compact green-beam digital laser distance meter resting on a wooden windowsill projecting a crisp green measurement point across an empty room",
};

const CLUSTERS = [
  "pinturas-interior-y-exterior",
  "humedades-imprimaciones-e-impermeabilizantes",
  "esmaltes-madera-metal-y-muebles",
  "pistolas-de-pintar-y-equipos-airless",
  "rodillos-brochas-y-extensores",
  "lijadoras-decapadores-y-preparacion",
  "cintas-proteccion-y-seguridad",
  "medidores-escaleras-y-calculo",
];

// ============================================================================
// 150 TRANSACTIONAL ITEMS (54 single-product, 32 top-ranking, 30 product-type, 16 brand, 18 vs-comparison)
// ============================================================================
const TRANSACTIONAL_RAW = [
  // ---------- TOP-RANKING (32 items: 4 per cluster) ----------
  ["top-ranking", "pinturas-interior-y-exterior", "mejores-pinturas-blancas-lavables-interior", "mejores pinturas blancas lavables interior", "Mejores Pinturas Blancas Lavables para Interior", "Comparamos las mejores pinturas plásticas blancas mates y lavables en Amazon (Bruguer, Titan, Montó, Valón) por cubrición real y m²/L.", ["Bruguer Ultra Resist", "Titan Una Capa", "Montó Ovaldine", "Valón Clean"]],
  ["top-ranking", "pinturas-interior-y-exterior", "mejores-pinturas-fachadas-exteriores-impermeables", "mejores pinturas fachadas exteriores impermeables", "Mejores Pinturas para Fachadas Exteriores", "Ranking técnico de pinturas acrílicas y revestimientos impermeables para fachadas resistentes a lluvia y sol UV en Amazon.", ["Bruguer Fachadas Acrílica", "Titan Acrílico Fachadas", "Montó Fachadas Ovaldine", "SikaColor Fachadas"]],
  ["top-ranking", "pinturas-interior-y-exterior", "mejores-pinturas-azulejos-bano-cocina", "mejores pinturas para azulejos bano y cocina", "Mejores Pinturas para Azulejos de Baño y Cocina", "Análisis de los mejores esmaltes para pintar azulejos sin obras (Bruguer, V33, Syntilor, Rust-Oleum) con resistencia real al vapor.", ["Bruguer Esmalte Azulejos", "V33 Renovación Azulejos", "Syntilor Renov'Azulejos", "Rust-Oleum Tub & Tile"]],
  ["top-ranking", "pinturas-interior-y-exterior", "mejores-pinturas-epoxi-suelos-garaje-terraza", "mejores pinturas epoxi suelos garaje", "Mejores Pinturas Epoxi para Suelos de Garaje", "Comparativa de pinturas epoxi bicomponentes y al agua para suelos de hormigón y garajes resistentes a neumáticos calientes y aceites.", ["Nazza Pintura Epoxi Suelos", "Rust-Oleum EpoxyShield", "V33 Suelos de Garaje", "Titanlux Suelos Poliuretano"]],

  ["top-ranking", "humedades-imprimaciones-e-impermeabilizantes", "mejores-pinturas-antimoho-anticondensacion", "mejores pinturas antimoho anticondensacion", "Mejores Pinturas Antimoho y Anticondensación", "Comparativa real de las mejores pinturas antimoho y térmicas en Amazon (Zinsser Perma-White, Bruguer, Rubson, Sopgal) para baños y paredes frías.", ["Zinsser Perma-White", "Rubson Antihumedad", "Bruguer Cocina y Baño Antimoho", "Sopgal Anticondensación"]],
  ["top-ranking", "humedades-imprimaciones-e-impermeabilizantes", "mejores-imprimaciones-selladoras-paredes-pladur", "mejores imprimaciones selladoras paredes pladur", "Mejores Imprimaciones Selladoras para Paredes", "Ranking de imprimaciones selladoras y fijadores penetrantes para pladur/drywall nuevo, yeso y manchas difíciles en Amazon.", ["Zinsser Bulls Eye 1-2-3", "Zinsser B-I-N", "Kilz 2 All-Purpose", "Beissier Aguaplast Todo Terreno"]],
  ["top-ranking", "humedades-imprimaciones-e-impermeabilizantes", "mejores-impermeabilizantes-terrazas-caucho-liquido", "mejores impermeabilizantes terrazas caucho liquido", "Mejores Impermeabilizantes de Caucho para Terrazas", "Evaluamos los mejores impermeabilizantes de caucho líquido con fibras y poliuretano (SikaFill-200, Ceys Agua Stop, Rubson) contra goteras.", ["SikaFill-200 Fibras", "Ceys Agua Stop Caucho", "Rubson Caucho Líquido", "Nazza Membrana Poliuretano"]],
  ["top-ranking", "humedades-imprimaciones-e-impermeabilizantes", "mejores-tratamientos-antihumedad-capilaridad-salitre", "mejores tratamientos humedad capilaridad salitre", "Mejores Tratamientos para Humedad por Capilaridad", "Comparativa de cremas de inyección de silanos, antisalitres y morteros transpirables en Amazon para frenar humedades ascendentes en muros bajos.", ["SikaMur InjectoCream-100", "SikaTop Seal-107", "Idroless Antisalitre", "Rubson Antihumedad Paredes"]],

  ["top-ranking", "esmaltes-madera-metal-y-muebles", "mejores-pinturas-chalk-paint-muebles", "mejores pinturas chalk paint muebles", "Mejores Pinturas Chalk Paint para Muebles", "Comparamos las mejores pinturas a la tiza en Amazon (Rust-Oleum Chalked, La Pajarita, Bruguer, Xylazel) por opacidad, tacto y agarre sin lijar.", ["Rust-Oleum Chalked", "La Pajarita Chalk Paint", "Bruguer Chalk Paint", "Xylazel Chalky Finish"]],
  ["top-ranking", "esmaltes-madera-metal-y-muebles", "mejores-esmaltes-al-agua-puertas-madera", "mejores esmaltes al agua puertas madera", "Mejores Esmaltes al Agua para Puertas y Madera", "Ranking de esmaltes acrílicos y de poliuretano al agua que no amarillean para lacar puertas, marcos y rodapiés en blanco impecable.", ["Titanlux Esmalte al Agua Ecológico", "Bruguer Acrylic Esmalte", "V33 Esmalte Multisuperficie", "Valentin Valacryl"]],
  ["top-ranking", "esmaltes-madera-metal-y-muebles", "mejores-esmaltes-antioxido-hierro-metal", "mejores pinturas antioxido hierro metal", "Mejores Pinturas Antióxido Directo al Hierro", "Comparativa de esmaltes antioxidantes directos sobre metal oxidado (Hammerite, Titanlux Oxirite, Rust-Oleum Stops Rust) para rejas y puertas.", ["Hammerite Directo sobre Óxido", "Titanlux Oxirite", "Rust-Oleum Stops Rust", "Bruguer Metal Directo"]],
  ["top-ranking", "esmaltes-madera-metal-y-muebles", "mejores-lasures-barnices-madera-exterior", "mejores lasures barnices madera exterior", "Mejores Lasures y Barnices para Madera Exterior", "Selección de protectores a poro abierto y barnices marinos UV (Xylazel, Titanlux, Bondex, Syntilor) para pérgolas, vallas y tarimas al sol.", ["Xylazel Lasur Protector", "Titanlux Lasur Agua", "Bondex Mate Exterior", "Syntilor Barniz Marino"]],

  ["top-ranking", "pistolas-de-pintar-y-equipos-airless", "mejores-pistolas-de-pintar-electricas", "mejores pistolas de pintar electricas", "Mejores Pistolas de Pintar Eléctricas en Amazon", "Comparamos las mejores pistolas eléctricas HVLP y turbinas (Bosch PFS 5000 E, Wagner W 590, Einhell TC-SY 700 S, Tilswall) por potencia y acabado.", ["Bosch PFS 5000 E", "Wagner W 590 FLEXiO", "Bosch PFS 3000-2", "Einhell TC-SY 700 S", "Tilswall 800W"]],
  ["top-ranking", "pistolas-de-pintar-y-equipos-airless", "mejores-maquinas-pintar-airless", "mejores maquinas de pintar airless", "Mejores Máquinas de Pintar Airless Calidad-Precio", "Ranking de equipos Airless domésticos y semiprofesionales (Wagner Control Pro 250 M, 350 M, Graco Magnum X5 y X7) para viviendas y fachadas.", ["Wagner Control Pro 250 M", "Wagner Control Pro 350 M", "Graco Magnum X5", "Graco Magnum Project Painter Plus"]],
  ["top-ranking", "pistolas-de-pintar-y-equipos-airless", "mejores-pistolas-pintar-bateria-inalambricas", "mejores pistolas de pintar a bateria", "Mejores Pistolas de Pintar a Batería 18V", "Evaluamos las mejores pistolas sin cables (Einhell TC-SY 18/60 Li, Bosch UniversalSpray 18V, Graco Ultra Cordless, Ryobi) para vallas y muebles.", ["Einhell TC-SY 18/60 Li", "Bosch UniversalSpray 18V-300", "Graco Ultra Cordless", "Ryobi P620 18V"]],
  ["top-ranking", "pistolas-de-pintar-y-equipos-airless", "mejores-pistolas-hvlp-lacar-muebles-puertas", "mejores pistolas hvlp lacar muebles madera", "Mejores Pistolas HVLP para Lacar Muebles y Puertas", "Guía de pistolas de pulverización fina para esmaltes, lacas y barnices sobre madera con mínimo overspray y acabado espejo de fábrica.", ["Wagner W 100 Wood & Metal", "Bosch PFS 2000", "Wagner Control Spray Max", "Einhell TC-SY 500 P"]],

  ["top-ranking", "rodillos-brochas-y-extensores", "mejores-rodillos-antigoteo-paredes-techos", "mejores rodillos antigoteo paredes techos", "Mejores Rodillos Antigoteo para Paredes y Techos", "Comparamos los rodillos de microfibra y poliamida mejor valorados en Amazon (Pentrilo Velourex, Purdy White Dove, Wooster Pro/Doo-Z, Nespoli).", ["Pentrilo Velourex Microfibra", "Purdy White Dove", "Wooster Pro/Doo-Z", "Nespoli Rollmatic Antigoteo"]],
  ["top-ranking", "rodillos-brochas-y-extensores", "mejores-brochas-profesionales-recorte-lacado", "mejores brochas profesionales recorte pintura", "Mejores Brochas Profesionales de Recorte y Lacado", "Ranking de brochas angulares de precisión (Purdy Clearcut Glide, Wooster Silver Tip, Wooster Shortcut, Pentrilo) que no dejan marcas de cerdas.", ["Purdy Clearcut Glide 2.5", "Wooster Silver Tip Angular", "Wooster Shortcut Flexible", "Pentrilo Serie 70"]],
  ["top-ranking", "rodillos-brochas-y-extensores", "mejores-pertigas-telescopicas-alargadores-pintor", "mejores pertigas telescopicas pintor", "Mejores Pértigas Telescópicas para Rodillo", "Análisis de mangos extensibles rígidos en aluminio y fibra de vidrio (Purdy Power Lock, Wooster Sherlock GT, Pentrilo) para techos sin escalera.", ["Purdy Power Lock", "Wooster Sherlock GT", "Pentrilo Alargador Aluminio", "Nespoli Telescópico"]],
  ["top-ranking", "rodillos-brochas-y-extensores", "mejores-kits-pintura-rodillos-cubetas-recortadores", "mejores kits completos pintar paredes casa", "Mejores Kits Completos de Rodillos y Cubetas", "Comparativa de sets completos con cubeta, rejilla, mini rodillos, brocha angular y recortador para pintar un piso en un fin de semana.", ["Kit Pentrilo Antigoteo Completo", "Kit Wooster Pelican & Sherlock", "Wagner HandiRoll 550", "Shur-Line Paint Edger Pro Kit"]],

  ["top-ranking", "lijadoras-decapadores-y-preparacion", "mejores-lijadoras-pared-techo-jirafa", "mejores lijadoras pared techo jirafa", "Mejores Lijadoras de Pared y Techo Tipo Jirafa", "Comparamos las mejores lijadoras jirafa con aspiración para pladur y gotelé (Bosch GTR 550, Einhell TE-DW 225 X, Menzer LHS 225, Scheppach).", ["Bosch GTR 550 Professional", "Einhell TE-DW 225 X", "Menzer LHS 225", "Einhell TC-DW 225"]],
  ["top-ranking", "lijadoras-decapadores-y-preparacion", "mejores-lijadoras-excentricas-orbitales-madera", "mejores lijadoras excentricas madera muebles", "Mejores Lijadoras Excéntricas para Madera", "Ranking de lijadoras roto-orbitales y multilijadoras (Bosch PEX 300 AE, Makita BO5031, DeWalt DWE6423, Einhell TE-RS 40 E) para muebles y puertas.", ["Bosch PEX 300 AE", "Makita BO5031", "DeWalt DWE6423", "Einhell TE-RS 40 E"]],
  ["top-ranking", "lijadoras-decapadores-y-preparacion", "mejores-masillas-alisar-paredes-quitar-gotele", "mejores masillas alisar paredes quitar gotele", "Mejores Masillas para Alisar Paredes y Gotelé", "Evaluamos las mejores masillas en polvo y al uso (Aguaplast Renovación, Aguaplast Standard, Toupret, DAP DryDex) por lijado fácil y cero merma.", ["Aguaplast Renovación Gotelé", "Aguaplast Standard Cima", "Toupret Masilla Rápida", "DAP DryDex Indicador Secado"]],
  ["top-ranking", "lijadoras-decapadores-y-preparacion", "mejores-decapadores-termicos-quitar-pintura", "mejores decapadores termicos quitar pintura", "Mejores Decapadores Térmicos para Quitar Pintura", "Comparativa de pistolas de aire caliente con control de temperatura (Bosch UniversalHeat 600, GHG 23-66, Einhell TE-HA 2000 E, Steinel) para madera.", ["Bosch UniversalHeat 600", "Bosch GHG 23-66", "Einhell TE-HA 2000 E", "Steinel HL 1920 E"]],

  ["top-ranking", "cintas-proteccion-y-seguridad", "mejores-cintas-carrocero-precision-pintor", "mejores cintas carrocero precision pintor", "Mejores Cintas de Carrocero de Precisión", "Comparamos las mejores cintas washi y con tecnología anti-sangrado (Tesa 4334, FrogTape Verde, 3M ScotchBlue 2093, Tesa Sensitive) en Amazon.", ["Tesa Precision Mask 4334", "FrogTape Multi-Surface Verde", "3M ScotchBlue Sharp Lines 2093", "Tesa Precision Sensitive 4333"]],
  ["top-ranking", "cintas-proteccion-y-seguridad", "mejores-mascarillas-filtros-pintar-pistola", "mejores mascarillas filtros pintar pistola", "Mejores Mascarillas con Filtro para Pintar", "Ranking de respiradores reutilizables con filtros A1P2 y A2P3 contra vapores orgánicos, esmaltes y neblina de pistola (3M 6200, 4251+, Dräger).", ["3M 6200 + Filtros 6055/5925", "3M 4251+ FFA1P2", "Dräger X-plore 3300", "3M 7502 Silicona"]],
  ["top-ranking", "cintas-proteccion-y-seguridad", "mejores-plasticos-papeles-con-cinta-cubrir-muebles", "mejores papeles con cinta cubrir muebles pintar", "Mejores Papeles y Plásticos con Cinta 2-en-1", "Selección de rollos desplegables con cinta integrada y dispensadores (Tesa Easy Cover, 3M Hand-Masker M3000) para proteger muebles y zócalos en minutos.", ["Tesa Easy Cover Film", "Tesa Easy Cover Paper", "3M Hand-Masker M3000", "Cinta Papel Kraft Protector Pentrilo"]],
  ["top-ranking", "cintas-proteccion-y-seguridad", "mejores-fieltros-protectores-suelos-monos-pintor", "mejores fieltros protectores suelos pintor", "Mejores Fieltros Antideslizantes y Monos de Pintor", "Comparativa de mantas de fieltro absorbente con lámina PE antideslizante para suelos de parquet y monos microporosos 3M/Tyvek para pintar.", ["Fieltro Protector Pintor 180g PE", "3M 4510 Mono Microporoso", "DuPont Tyvek 500 Xpert", "Trimaco SuperTuff Canvas Drop Cloth"]],

  ["top-ranking", "medidores-escaleras-y-calculo", "mejores-medidores-laser-metros-cuadrados-pintura", "mejores medidores laser metros cuadrados", "Mejores Medidores Láser para Calcular m² de Pintura", "Comparamos los distanciómetros láser más precisos en Amazon (Bosch GLM 50-27 CG, GLM 40, Leica DISTO D2, Mileseey) para cubicar paredes al instante.", ["Bosch GLM 50-27 CG", "Bosch GLM 40 Professional", "Leica DISTO D2", "Bosch Zamo 4ª Gen"]],
  ["top-ranking", "medidores-escaleras-y-calculo", "mejores-medidores-humedad-paredes-antes-pintar", "mejores medidores humedad paredes pintar", "Mejores Medidores de Humedad para Paredes", "Ranking de higrómetros de contacto y sin agujas (Brennenstuhl MD, Bosch UniversalHumid, Klein Tools ET140, Testo 606-1) para evitar ampollas.", ["Brennenstuhl MD", "Klein Tools ET140 Pinless", "Bosch UniversalHumid", "Testo 606-1"]],
  ["top-ranking", "medidores-escaleras-y-calculo", "mejores-escaleras-aluminio-bandeja-pintar-casa", "mejores escaleras aluminio pintar casa", "Mejores Escaleras con Bandeja para Pintar en Casa", "Evaluamos las escaleras domésticas de aluminio más estables y cómodas (Hailo L60, Hailo L80, Werner, Rolser) con peldaños anchos y portabotes.", ["Hailo L60 StandardLine", "Hailo L80 ComfortLine", "Werner Escalera Aluminio 5 Peldaños", "Rolser Escalera Doméstica"]],
  ["top-ranking", "medidores-escaleras-y-calculo", "mejores-plataformas-trabajo-plegables-andamios", "mejores plataformas trabajo plegables pintar", "Mejores Plataformas de Trabajo para Pintar Techos", "Comparativa de banquetas largas plegables y mini andamios domésticos (Werner AP-20, Hailo TP1, Little Giant, Gorilla) para pintar sin bajar escalones.", ["Werner AP-20 Plataforma Aluminio", "Hailo TP1 Plataforma Escaleras", "Little Giant Select Step", "Andamio Aluminio Plegable 3 m"]],

  // ---------- SINGLE-PRODUCT (54 iconic verified Amazon models) ----------
  // Sprayers (10)
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "bosch-pfs-5000-e-opiniones-analisis", "bosch pfs 5000 e opiniones", "Bosch PFS 5000 E: Análisis, Pruebas y Opiniones", "Reseña técnica de la pistola de pintar Bosch PFS 5000 E (1.200 W): prueba con pintura plástica y esmaltes, pros, contras y rivales en Amazon.", ["Bosch PFS 5000 E", "Wagner W 590 FLEXiO", "Wagner Control Pro 250 M", "Bosch PFS 3000-2"]],
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "bosch-pfs-3000-2-opiniones-analisis", "bosch pfs 3000-2 opiniones", "Bosch PFS 3000-2: Análisis Real y Rendimiento", "Probamos a fondo la Bosch PFS 3000-2 (650 W): qué dilución pide con pintura de pared, ventajas de la boquilla AllPaint y frente a qué rivales conviene.", ["Bosch PFS 3000-2", "Bosch PFS 5000 E", "Wagner W 590 FLEXiO", "Einhell TC-SY 700 S"]],
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "bosch-pfs-2000-opiniones-analisis", "bosch pfs 2000 opiniones", "Bosch PFS 2000: Análisis para Paredes y Madera", "Revisión completa de la pistola compacta Bosch PFS 2000 (440 W): dónde rinde mejor, límites con pinturas densas y alternativas reales en Amazon.", ["Bosch PFS 2000", "Bosch PFS 3000-2", "Einhell TC-SY 700 S", "Wagner W 100"]],
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "wagner-control-pro-250-m-analisis", "wagner control pro 250 m opiniones", "Wagner Control Pro 250 M: Análisis Airless HEA", "Análisis técnico del equipo Airless Wagner Control Pro 250 M: tecnología HEA con 55% menos niebla, boquillas 311/517, limpieza y comparativa.", ["Wagner Control Pro 250 M", "Wagner Control Pro 350 M", "Graco Magnum X5", "Bosch PFS 5000 E"]],
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "wagner-control-pro-350-m-analisis", "wagner control pro 350 m opiniones", "Wagner Control Pro 350 M: Análisis y Comparativa", "Todo sobre la máquina Airless sobre carro Wagner Control Pro 350 M: caudal de 1,5 L/min, manguera de 15 m y cuándo compensa frente a la 250 M.", ["Wagner Control Pro 350 M", "Wagner Control Pro 250 M", "Graco Magnum X5", "Graco Magnum X7"]],
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "wagner-w-590-flexio-analisis-opiniones", "wagner w 590 flexio opiniones", "Wagner W 590 FLEXiO: Análisis Completo y Pruebas", "Evaluamos la Wagner Universal Sprayer W 590 FLEXiO con doble cabezal I-Spray y Standard: precisión en muebles, paredes, dilución y alternativas.", ["Wagner W 590 FLEXiO", "Bosch PFS 3000-2", "Wagner W 690 FLEXiO", "Bosch PFS 5000 E"]],
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "wagner-w-950-flexio-lanza-analisis", "wagner w 950 flexio opiniones", "Wagner W 950 FLEXiO: Análisis con Lanza 70 cm", "Analizamos la Wagner W 950 FLEXiO con aspiración directa del bote y lanza para techos: autolimpieza, peso en mano, pros y contras reales.", ["Wagner W 950 FLEXiO", "Wagner Control Pro 250 M", "Bosch PFS 5000 E", "Wagner W 590 FLEXiO"]],
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "graco-magnum-x5-airless-analisis", "graco magnum x5 opiniones", "Graco Magnum X5 Airless: Análisis y Opiniones", "Revisión técnica de la Graco Magnum X5 (207 bar): bomba de pistón inox, adaptador PowerFlush para limpieza con manguera y comparativa frente a Wagner.", ["Graco Magnum X5", "Graco Magnum X7", "Wagner Control Pro 350 M", "Graco Magnum Project Painter Plus"]],
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "einhell-tc-sy-700-s-analisis-opiniones", "einhell tc-sy 700 s opiniones", "Einhell TC-SY 700 S: Análisis Calidad-Precio", "Análisis de la pistola semiestacionaria Einhell TC-SY 700 S (700 W): depósito de 1.000 ml, correa al hombro, qué pinturas admite y alternativas.", ["Einhell TC-SY 700 S", "Bosch PFS 2000", "Bosch PFS 3000-2", "Tilswall 800W"]],
  ["single-product", "pistolas-de-pintar-y-equipos-airless", "einhell-tc-sy-18-60-li-bateria-analisis", "einhell tc-sy 18/60 li opiniones", "Einhell TC-SY 18/60 Li: Análisis a Batería 18V", "Probamos la pistola sin cables Einhell Power X-Change TC-SY 18/60 Li: autonomía real por batería, boquillas de 2 y 2,5 mm y rivales a batería.", ["Einhell TC-SY 18/60 Li", "Bosch UniversalSpray 18V-300", "Einhell TC-SY 700 S", "Ryobi P620 18V"]],

  // Paints & Renovators (7)
  ["single-product", "pinturas-interior-y-exterior", "bruguer-ultra-resist-opiniones-rendimiento", "bruguer ultra resist opiniones", "Bruguer Ultra Resist: Análisis y Rendimiento Real", "Evaluamos la pintura plástica lavable Bruguer Ultra Resist: tecnología hidrofóbica antimanchas, m² reales por litro, cubrición y alternativas.", ["Bruguer Ultra Resist", "Titan Una Capa", "Valón Clean", "Bruguer Amplitude"]],
  ["single-product", "pinturas-interior-y-exterior", "titan-una-capa-opiniones-rendimiento", "titan una capa opiniones", "Titan Una Capa: ¿Cubre de Verdad en Una Mano?", "Análisis honesto de Titan Una Capa: cuándo logra cubrir en una sola pasada, cuándo exige dos manos, rendimiento real y comparativa en Amazon.", ["Titan Una Capa", "Bruguer Ultra Resist", "Montó Uno", "Bruguer Colores del Mundo"]],
  ["single-product", "pinturas-interior-y-exterior", "bruguer-esmalte-azulejos-opiniones-analisis", "bruguer esmalte azulejos opiniones", "Bruguer Esmalte Azulejos: Análisis y Durabilidad", "Todo sobre el esmalte para azulejos Bruguer: preparación sin imprimación, resistencia a humedad en ducha, rendimiento y comparativa con V33.", ["Bruguer Esmalte Azulejos", "V33 Renovación Azulejos", "Syntilor Renov'Azulejos", "Titan Azulejos"]],
  ["single-product", "pinturas-interior-y-exterior", "v33-renovacion-azulejos-analisis-opiniones", "v33 renovacion azulejos opiniones", "V33 Renovación Azulejos: Análisis Técnico Real", "Analizamos el esmalte bicomponente V33 Renovación para azulejos de baño y cocina: aditivo endurecedor, tiempo de curado y comparación con Syntilor.", ["V33 Renovación Azulejos", "Bruguer Esmalte Azulejos", "Syntilor Renov'Azulejos", "Rust-Oleum Tub & Tile"]],
  ["single-product", "pinturas-interior-y-exterior", "syntilor-renov-azulejos-opiniones-analisis", "syntilor renov azulejos opiniones", "Syntilor Renov'Azulejos: Opiniones y Rendimiento", "Reseña de la resina para azulejos Syntilor Renov'Azulejos: resistencia al agua estancada, aplicación con rodillo flocado y rivales en Amazon.", ["Syntilor Renov'Azulejos", "V33 Renovación Azulejos", "Bruguer Esmalte Azulejos", "Titan Azulejos"]],
  ["single-product", "pinturas-interior-y-exterior", "monto-ovaldine-mate-opiniones-rendimiento", "monto ovaldine opiniones", "Montó Ovaldine Mate: Análisis de Pintor Profesional", "Evaluamos la pintura plástica profesional Montó Ovaldine: blancura, poder cubriente en techos y paredes de obra nueva y alternativas equivalentes.", ["Montó Ovaldine Mate", "Bruguer Ultra Resist", "Titan Blanco Mate Profesional", "Valón Extramate"]],
  ["single-product", "pinturas-interior-y-exterior", "rust-oleum-pintura-pizarra-chalkboard-analisis", "rust-oleum pintura pizarra opiniones", "Rust-Oleum Pintura Pizarra: Análisis y Uso Real", "Reseña de Rust-Oleum Chalkboard (bote y spray): cuántas capas dar en paredes o puertas, tiempo de curado antes de escribir con tiza y alternativas.", ["Rust-Oleum Chalkboard Pintura Pizarra", "Bruguer Pintura Pizarra", "Titanlux Pizarra", "La Pajarita Pizarra"]],

  // Mold/Primers/Waterproofing (8)
  ["single-product", "humedades-imprimaciones-e-impermeabilizantes", "zinsser-bin-imprimacion-goma-laca-analisis", "zinsser bin imprimacion opiniones", "Zinsser B-I-N Imprimación Goma Laca: Análisis", "Análisis técnico de Zinsser B-I-N (base goma laca/shellac): bloqueo definitivo de goteras, nicotina, olores y nudos de pino, con alternativas.", ["Zinsser B-I-N", "Kilz Original", "Zinsser Bulls Eye 1-2-3", "Aguaplast Todo Terreno"]],
  ["single-product", "humedades-imprimaciones-e-impermeabilizantes", "zinsser-perma-white-antimoho-analisis", "zinsser perma-white opiniones", "Zinsser Perma-White Antimoho: Análisis Baños", "Probamos Zinsser Perma-White Interior (mate y satinado): garantía 5 años contra moho en techos de ducha, autoadherencia y rivales en Amazon.", ["Zinsser Perma-White", "Rubson Antihumedad", "Bruguer Cocina y Baño", "Kilz Mold & Mildew"]],
  ["single-product", "humedades-imprimaciones-e-impermeabilizantes", "kilz-original-imprimacion-manchas-analisis", "kilz original imprimacion opiniones", "Kilz Original Bloqueador de Manchas: Análisis", "Revisión técnica de Kilz Original base aceite: poder bloqueador sobre humedad seca, humo y taninos, ventilación necesaria y duelo frente a Zinsser.", ["Kilz Original", "Zinsser B-I-N", "Kilz 2 All-Purpose", "Kilz Restoration"]],
  ["single-product", "humedades-imprimaciones-e-impermeabilizantes", "sikafill-200-fibras-impermeabilizante-analisis", "sikafill 200 fibras opiniones", "SikaFill-200 Fibras: Análisis Impermeabilizante", "Evaluamos el revestimiento elástico con fibras SikaFill-200 para terrazas y cubiertas: consumo exacto kg/m², puenteo de fisuras y comparativa.", ["SikaFill-200 Fibras", "Ceys Agua Stop Caucho", "Rubson Caucho Líquido", "SikaFill-300 Thermic"]],
  ["single-product", "humedades-imprimaciones-e-impermeabilizantes", "sikamur-injectocream-100-capilaridad-analisis", "sikamur injectocream 100 opiniones", "SikaMur InjectoCream-100: Análisis Capilaridad", "Guía y análisis técnico de la crema de silanos SikaMur InjectoCream-100: cuántos cartuchos necesitas por metro lineal de muro y resultados reales.", ["SikaMur InjectoCream-100", "SikaTop Seal-107", "Idroless Crema Silanos", "Rubson Antihumedad"]],
  ["single-product", "humedades-imprimaciones-e-impermeabilizantes", "rubson-pintura-antihumedad-paredes-analisis", "rubson pintura antihumedad opiniones", "Rubson Pintura Antihumedad Paredes: Análisis", "Analizamos Rubson Antihumedad para muros interiores húmedos y sótanos: adherencia sobre soporte ligeramente húmedo, olor, rendimiento y rivales.", ["Rubson Pintura Antihumedad", "Zinsser Watertite", "Zinsser Perma-White", "SikaTop Seal-107"]],
  ["single-product", "humedades-imprimaciones-e-impermeabilizantes", "ceys-agua-stop-caucho-fibras-analisis", "ceys agua stop caucho opiniones", "Ceys Agua Stop Caucho con Fibras: Análisis", "Reseña completa de Ceys Agua Stop (caucho líquido fibrado y barrera total): aplicación en terrazas, resistencia al agua estancada y comparativa.", ["Ceys Agua Stop Caucho", "SikaFill-200 Fibras", "Rubson Caucho Líquido", "Ceys Aguastop Barrera Total"]],
  ["single-product", "humedades-imprimaciones-e-impermeabilizantes", "aguaplast-todo-terreno-imprimacion-analisis", "aguaplast todo terreno imprimacion opiniones", "Beissier Aguaplast Todo Terreno: Análisis Real", "Evaluamos la imprimación multiadherente al agua Beissier Aguaplast Todo Terreno para PVC, melamina, azulejo y galvanizado frente a Zinsser 1-2-3.", ["Beissier Aguaplast Todo Terreno", "Zinsser Bulls Eye 1-2-3", "Titanlux Multiusos Imprimación", "V33 Imprimación Universal"]],

  // Wood, Metal & Furniture (7)
  ["single-product", "esmaltes-madera-metal-y-muebles", "rust-oleum-chalked-pintura-tiza-analisis", "rust-oleum chalked opiniones", "Rust-Oleum Chalked Pintura a la Tiza: Análisis", "Revisión a fondo de Rust-Oleum Chalked Ultra Matte: cobertura real en muebles oscuros, rendimiento por bote de 750 ml, barnizado y alternativas.", ["Rust-Oleum Chalked", "La Pajarita Chalk Paint", "Bruguer Chalk Paint", "Rust-Oleum Matte Clear Topcoat"]],
  ["single-product", "esmaltes-madera-metal-y-muebles", "titanlux-esmalte-al-agua-ecologico-analisis", "titanlux esmalte al agua ecologico opiniones", "Titanlux Esmalte al Agua Ecológico: Análisis", "Analizamos el esmalte multisuperficie Titanlux al agua (mate, satinado y brillante): secado en 30 min, nivelación en puertas y comparativa en Amazon.", ["Titanlux Esmalte al Agua Ecológico", "Bruguer Acrylic Esmalte", "V33 Esmalte Multisuperficie", "Titanlux Esmalte Sintético"]],
  ["single-product", "esmaltes-madera-metal-y-muebles", "hammerite-directo-sobre-oxido-analisis", "hammerite directo sobre oxido opiniones", "Hammerite Directo sobre Óxido: Análisis Real", "Evaluamos el esmalte antioxidante Hammerite (liso, forja y martelé): grosor de película, dilución con disolvente propio y duelo frente a Oxirite.", ["Hammerite Directo sobre Óxido", "Titanlux Oxirite", "Rust-Oleum Stops Rust", "Bruguer Metal Directo"]],
  ["single-product", "esmaltes-madera-metal-y-muebles", "xylazel-lasur-protector-madera-analisis", "xylazel lasur madera opiniones", "Xylazel Lasur Protector Madera: Análisis UV", "Reseña técnica de Xylazel Lasur (mate y satinado, al agua y al disolvente): protección contra sol y lluvia en pérgolas y vallas sin cuarteo.", ["Xylazel Lasur Protector", "Titanlux Lasur Agua", "Bondex Mate Exterior", "Xylazel Carcomas"]],
  ["single-product", "esmaltes-madera-metal-y-muebles", "v33-renovacion-muebles-cocina-analisis", "v33 renovacion muebles cocina opiniones", "V33 Renovación Muebles de Cocina: Análisis", "Probamos la pintura V33 para muebles de cocina de melamina y madera: resistencia a grasa, rayaduras, pasos de desengrasado y rivales directos.", ["V33 Renovación Muebles Cocina", "Syntilor Renov'Muebles Cocina", "Bruguer Esmalte Muebles", "Titanlux Esmalte al Agua"]],
  ["single-product", "esmaltes-madera-metal-y-muebles", "bona-mega-barniz-parquet-agua-analisis", "bona mega barniz parquet opiniones", "Bona Mega Barniz Parquet al Agua: Análisis", "Análisis profesional del barniz de poliuretano al agua Bona Mega (mate, extramate y satinado): rendimiento m²/L, durabilidad y alternativas.", ["Bona Mega Barniz Parquet", "Bona Traffic HD", "Syntilor Barniz Parquet", "Xylazel Barniz Suelos"]],
  ["single-product", "esmaltes-madera-metal-y-muebles", "rust-oleum-painters-touch-2x-spray-analisis", "rust-oleum painters touch 2x spray opiniones", "Rust-Oleum Painter's Touch 2X Spray: Análisis", "Reseña del spray multisuperficie Rust-Oleum 2X Ultra Cover: boquilla de pulverización en cualquier ángulo, cobertura doble en plástico/metal y rivales.", ["Rust-Oleum Painter's Touch 2X", "Krylon Fusion All-In-One", "Montana MTN 94", "Pintyplus Evolution"]],

  // Rollers & Brushes (6)
  ["single-product", "rodillos-brochas-y-extensores", "purdy-clearcut-glide-brocha-angular-analisis", "purdy clearcut glide opiniones", "Purdy Clearcut Glide Angular 2.5\": Análisis", "Evaluamos la brocha de recorte más respetada por pintores profesionales: filamentos Tynex/Orel, carga de pintura sin goteo y comparativa con Wooster.", ["Purdy Clearcut Glide 2.5", "Wooster Silver Tip Angular", "Purdy XL Elite", "Wooster Alpha"]],
  ["single-product", "rodillos-brochas-y-extensores", "wooster-silver-tip-brocha-angular-analisis", "wooster silver tip opiniones", "Wooster Silver Tip Brocha Angular: Análisis", "Análisis técnico de la brocha Wooster Silver Tip: suavidad extrema para esmaltes al agua y lacados sin surcos, precio en Amazon y alternativas.", ["Wooster Silver Tip Angular", "Purdy Clearcut Glide 2.5", "Wooster Shortcut", "Pentrilo Serie 70"]],
  ["single-product", "rodillos-brochas-y-extensores", "pentrilo-velourex-rodillo-microfibra-analisis", "pentrilo velourex rodillo opiniones", "Pentrilo Velourex Microfibra: Análisis Real", "Reseña del rodillo Pentrilo Velourex (pelo 11 mm): por qué reduce salpicaduras y deja un acabado extrafino en paredes lisas y techos de pladur.", ["Pentrilo Velourex", "Pentrilo Antigoteo Poliamida", "Purdy White Dove", "Nespoli Rollmatic"]],
  ["single-product", "rodillos-brochas-y-extensores", "wooster-sherlock-montura-rodillo-analisis", "wooster sherlock montura rodillo opiniones", "Wooster Sherlock 9\": Análisis de la Montura", "Por qué la montura de rodillo Wooster Sherlock con rodamientos internos nunca se traba ni desliza el recambio, y con qué fundas combinarla.", ["Wooster Sherlock 9 Frame", "Purdy Revolution Frame", "Wooster Pro/Doo-Z", "Wooster Sherlock GT Pole"]],
  ["single-product", "rodillos-brochas-y-extensores", "wagner-handiroll-550-rodillo-deposito-analisis", "wagner handiroll 550 opiniones", "Wagner HandiRoll 550: Análisis Rodillo Depósito", "Probamos el rodillo con depósito interno Wagner HandiRoll 550 (550 ml): cuánto tiempo ahorra realmente en techos, limpieza y cuándo conviene un rodillo clásico.", ["Wagner HandiRoll 550", "Pentrilo Velourex", "Nespoli Rollmatic", "Bosch PFS 2000"]],
  ["single-product", "rodillos-brochas-y-extensores", "loutil-parfait-parfaitliss-kit-alisado-analisis", "loutil parfait parfaitliss opiniones", "L'Outil Parfait ParfaitLiss: Análisis Alisado", "Reseña del maletín profesional de cuchillas flexibles ParfaitLiss con pértiga: cómo alisa paredes y gotelé en la mitad de tiempo sin marcas de llana.", ["L'Outil Parfait ParfaitLiss", "Espátula Inox Rubi 50 cm", "Aguaplast Renovación", "Bosch GTR 550"]],

  // Sanders & Prep (6)
  ["single-product", "lijadoras-decapadores-y-preparacion", "bosch-gtr-550-lijadora-pared-jirafa-analisis", "bosch gtr 550 opiniones", "Bosch GTR 550 Professional: Análisis Jirafa", "Análisis completo de la lijadora de paredes Bosch GTR 550 (550 W, 225 mm): succión al techo, cabezal flexible y comparativa frente a Einhell y Menzer.", ["Bosch GTR 550 Professional", "Einhell TE-DW 225 X", "Menzer LHS 225", "Mirka Abranet 225mm"]],
  ["single-product", "lijadoras-decapadores-y-preparacion", "einhell-te-dw-225-x-lijadora-jirafa-analisis", "einhell te-dw 225 x opiniones", "Einhell TE-DW 225 X: Análisis Lijadora Jirafa", "Revisión técnica de la Einhell TE-DW 225 X (750 W) con cabezal redondo y triangular para esquinas: relación calidad-precio para quitar gotelé.", ["Einhell TE-DW 225 X", "Einhell TC-DW 225", "Bosch GTR 550 Professional", "Menzer LHS 225"]],
  ["single-product", "lijadoras-decapadores-y-preparacion", "bosch-pex-300-ae-lijadora-excentrica-analisis", "bosch pex 300 ae opiniones", "Bosch PEX 300 AE: Análisis Lijadora Excéntrica", "Evaluamos la lijadora excéntrica Bosch PEX 300 AE (270 W, 125 mm) para lijar puertas y muebles antes de lacar: microfiltro, vibración y rivales.", ["Bosch PEX 300 AE", "Bosch PEX 400 AE", "Makita BO5031", "DeWalt DWE6423"]],
  ["single-product", "lijadoras-decapadores-y-preparacion", "mirka-abranet-malla-lijado-sin-polvo-analisis", "mirka abranet discos opiniones", "Mirka Abranet Malla Abrasiva: Análisis Sin Polvo", "Por qué los discos de malla Mirka Abranet duran hasta 4 veces más sin embozarse al lijar masilla y pintura acrílica, y qué granos comprar.", ["Mirka Abranet 125mm/225mm", "3M Xtract Cubitron II Net", "Bosch Expert M480 Net", "Bosch PEX 300 AE"]],
  ["single-product", "lijadoras-decapadores-y-preparacion", "aguaplast-renovacion-quitar-gotele-analisis", "aguaplast renovacion gotele opiniones", "Aguaplast Renovación Gotelé: Análisis y Consumo", "Análisis técnico de Aguaplast Renovación (polvo y al uso): rendimiento real kg/m² sobre gotelé plástico, lijado y comparativa frente a Toupret.", ["Aguaplast Renovación", "Aguaplast Standard Cima", "Toupret Masilla Cubregotelé", "L'Outil Parfait ParfaitLiss"]],
  ["single-product", "lijadoras-decapadores-y-preparacion", "bosch-universalheat-600-decapador-analisis", "bosch universalheat 600 opiniones", "Bosch UniversalHeat 600: Análisis Decapador", "Probamos la pistola de aire caliente Bosch UniversalHeat 600 (1.800 W, 3 temperaturas): rapidez decapando esmaltes viejos en puertas y ventanas.", ["Bosch UniversalHeat 600", "Bosch GHG 23-66", "Einhell TE-HA 2000 E", "Steinel HL 1920 E"]],

  // Tape & Safety (5)
  ["single-product", "cintas-proteccion-y-seguridad", "tesa-precision-mask-4334-amarilla-analisis", "tesa precision mask 4334 opiniones", "Tesa Precision Mask 4334 Amarilla: Análisis", "Reseña de la cinta de carrocero washi favorita de los pintores en España: bordes ultrafinos sin filtración, 6 meses sin residuo y duelo con FrogTape.", ["Tesa Precision Mask 4334", "FrogTape Multi-Surface Verde", "Tesa Precision Sensitive 4333", "3M ScotchBlue 2093"]],
  ["single-product", "cintas-proteccion-y-seguridad", "frogtape-multi-surface-verde-paintblock-analisis", "frogtape verde opiniones", "FrogTape Multi-Surface Verde: Análisis PaintBlock", "Cómo funciona el polímero PaintBlock de FrogTape con pinturas al agua para sellar microfugas, cuándo rinde mejor y comparativa frente a Tesa 4334.", ["FrogTape Multi-Surface Verde", "Tesa Precision Mask 4334", "FrogTape Delicate Amarilla", "3M ScotchBlue 2090"]],
  ["single-product", "cintas-proteccion-y-seguridad", "tesa-easy-cover-film-paper-analisis", "tesa easy cover opiniones", "Tesa Easy Cover Film y Paper: Análisis 2-en-1", "Evaluamos las bobinas desplegables Tesa Easy Cover con cinta Precision integrada: ahorro de tiempo cubriendo rodapiés, ventanas y armarios.", ["Tesa Easy Cover Film", "Tesa Easy Cover Paper", "3M Hand-Masker M3000", "Tesa Precision Mask 4334"]],
  ["single-product", "cintas-proteccion-y-seguridad", "3m-6200-mascarilla-reutilizable-pintor-analisis", "3m 6200 mascarilla pintura opiniones", "Mascarilla 3M 6200 para Pintar: Análisis Filtros", "Guía y análisis del respirador 3M Serie 6200 combinado con cartuchos 6055 (A2) y prefiltros 5925 (P2) para pintar con pistola, disolventes y epoxi.", ["3M 6200 + 6055 A2 + 5925 P2", "3M 4251+ FFA1P2", "3M 7502", "Dräger X-plore 3300"]],
  ["single-product", "cintas-proteccion-y-seguridad", "3m-hand-masker-m3000-dispensador-analisis", "3m hand-masker m3000 opiniones", "3M Hand-Masker M3000: Análisis Dispensador", "Análisis del dispensador profesional 3M M3000 que aplica cinta y papel/plástico en una pasada: cuándo amortizas la inversión en reformas.", ["3M Hand-Masker M3000", "Tesa Easy Cover", "3M ScotchBlue 2090", "Cuchilla 3M FB12"]],

  // Measurement & Ladders (5)
  ["single-product", "medidores-escaleras-y-calculo", "bosch-glm-50-27-cg-medidor-laser-analisis", "bosch glm 50-27 cg opiniones", "Bosch GLM 50-27 CG Láser Verde: Análisis m²", "Reseña del medidor láser Bosch GLM 50-27 CG: rayo verde visible a pleno día, modo suma de paredes para pintura, IP65 y Bluetooth frente a Leica.", ["Bosch GLM 50-27 CG", "Leica DISTO D2", "Bosch GLM 40", "Bosch Zamo 4ª Gen"]],
  ["single-product", "medidores-escaleras-y-calculo", "leica-disto-d2-medidor-laser-analisis", "leica disto d2 opiniones", "Leica DISTO D2 Bluetooth: Análisis de Precisión", "Evaluamos el distanciómetro Leica DISTO D2 (100 m, ±1,5 mm): pieza final inteligente para esquinas, función pintor y duelo contra Bosch GLM 50-27.", ["Leica DISTO D2", "Bosch GLM 50-27 CG", "Leica DISTO D1", "Bosch GLM 40"]],
  ["single-product", "medidores-escaleras-y-calculo", "brennenstuhl-md-medidor-humedad-pared-analisis", "brennenstuhl md medidor humedad opiniones", "Brennenstuhl MD Medidor de Humedad: Análisis", "Probamos el higrómetro de agujas Brennenstuhl MD para madera y yeso/cemento: cómo interpretar el % antes de pintar y alternativas sin agujas.", ["Brennenstuhl MD", "Klein Tools ET140", "Bosch UniversalHumid", "Testo 606-1"]],
  ["single-product", "medidores-escaleras-y-calculo", "hailo-l60-escalera-aluminio-bandeja-analisis", "hailo l60 escalera opiniones", "Hailo L60 StandardLine: Análisis Escalera Pintor", "Análisis de la escalera de aluminio Hailo L60 con bandeja portaherramientas y gancho para cubo: estabilidad 150 kg, altura de trabajo y comparativa.", ["Hailo L60 StandardLine", "Hailo L80 ComfortLine", "Werner Escalera Aluminio", "Hailo TP1"]],
  ["single-product", "medidores-escaleras-y-calculo", "werner-ap-20-plataforma-plegable-analisis", "werner ap-20 plataforma trabajo opiniones", "Werner AP-20 Plataforma Plegable: Análisis Techos", "Por qué la plataforma plegable Werner AP-20 (100 cm de largo) supera a una escalera de tijera al pintar paredes y techos: estabilidad y alternativas.", ["Werner AP-20", "Hailo TP1", "Hailo L60 StandardLine", "Gorilla Plataforma Aluminio"]],

  // ---------- PRODUCT-TYPE (30 specific technical subcategories / budget cuts) ----------
  ["product-type", "pinturas-interior-y-exterior", "pinturas-termicas-aislantes-microesferas-ceramicas", "pintura termica aislante microesferas", "Pinturas Térmicas Aislantes con Microesferas", "Comparamos las mejores pinturas térmicas anticondensación en Amazon: cómo actúan las microesferas huecas en paredes frías y cuándo funcionan de verdad.", ["Sopgal Pintura Térmica", "Nazza Pintura Térmica Microesferas", "Juno Therm", "Idroless Térmica"]],
  ["product-type", "pinturas-interior-y-exterior", "pinturas-ecologicas-sin-olor-cov-cero-bebes", "pintura ecologica sin olor cov cero", "Pinturas Ecológicas Sin Olor (COV Cero) para Bebés", "Selección de pinturas plásticas con certificación Ecolabel / A+ libres de compuestos orgánicos volátiles para dormitorios infantiles y alérgicos.", ["Bruguer Ecológica Ecolabel", "Titanlux Ecológica Mate", "Graphenstone Biosphere", "Jotun Majestic Pure"]],
  ["product-type", "pinturas-interior-y-exterior", "pintura-elastica-antigrietas-fachadas-fisuras", "pintura elastica antigrietas fachadas", "Pinturas Elásticas Antigrietas para Fachadas", "Ranking de revestimientos elastoméricos con alta elongación para puentear microfisuras dinámicas en muros exteriores sin que se vuelvan a abrir.", ["SikaColor Elástico", "Bruguer Fachadas Elástica", "Montó Ovaldine Fachadas Elástica", "Ceys Revestimiento Elástico"]],
  ["product-type", "pinturas-interior-y-exterior", "pintura-suelos-exterior-terrazas-antideslizante", "pintura suelos exterior antideslizante", "Pinturas Antideslizantes para Suelos de Terraza", "Comparamos pinturas de poliuretano y acrílicas resistentes a rayos UV y lluvia con acabado antideslizante para patios, porches y escalones.", ["V33 Pintura Suelos Exterior", "Nazza Poliuretano Suelos Exterior", "Titanlux Suelos Antideslizante", "Rust-Oleum RockSolid"]],

  ["product-type", "humedades-imprimaciones-e-impermeabilizantes", "imprimacion-pvc-aluminio-galvanizado-sin-poro", "imprimacion pvc aluminio galvanizado", "Imprimaciones para PVC, Aluminio y Galvanizado", "Los mejores puentes de adherencia en Amazon para pintar ventanas de PVC, perfiles de aluminio anodizado o chapa galvanizada sin que se pele.", ["Zinsser Bulls Eye 1-2-3", "Beissier Aguaplast Todo Terreno", "Titanlux Imprimación Multiusos", "Hammerite Especial Metales No Férricos"]],
  ["product-type", "humedades-imprimaciones-e-impermeabilizantes", "pintura-bituminosa-asfaltica-muros-enterrados", "pintura bituminosa asfaltica muros sotanos", "Pinturas Bituminosas Asfálticas para Muros y Sótanos", "Comparativa de emulsiones bituminosas y caucho negro impermeabilizante para cimentaciones, jardineras y muros en contacto con tierra húmeda.", ["Sika Igolflex", "Ceys Pintura Bituminosa", "Rubson Impermeabilizante Bituminoso", "Chova Emulsión Asfáltica"]],
  ["product-type", "humedades-imprimaciones-e-impermeabilizantes", "hidrofugos-transparentes-ladrillo-visto-piedra", "hidrofugo transparente ladrillo piedra", "Hidrófugos Transparentes para Ladrillo y Piedra", "Análisis de repelentes de agua invisibles al siloxano (SikaGard-703 W, Idroless, Rubson) que frenan filtraciones manteniendo intacto el aspecto natural.", ["SikaGard-703 W", "Idroless Hidrófugo Fachadas", "Rubson Hidrófugo Invisible", "Sopgal Hidrófugo Ladrillo"]],
  ["product-type", "humedades-imprimaciones-e-impermeabilizantes", "resina-poliuretano-transitable-transparente-balcones", "resina poliuretano transparente balcones baldosas", "Resinas de Poliuretano Transparentes para Balcones", "Comparamos membranas alifáticas invisibles para impermeabilizar terrazas con baldosas sin levantar el suelo ni cambiar la estética.", ["Nazza Resina Poliuretano Transparente", "Sikalastic-490 T", "Ceys Membrana Transparente", "Idroless Impermeabilizante Invisible"]],

  ["product-type", "esmaltes-madera-metal-y-muebles", "pintura-anticalorica-chimeneas-estufas-radiadores", "pintura anticalorica chimeneas estufas", "Pinturas Anticalóricas para Chimeneas y Estufas", "Comparativa de esmaltes resistentes a 600–800 °C en spray y bote (Rust-Oleum High Heat, Titanlux Anticalórica, Pintyplus) para estufas y barbacoas.", ["Rust-Oleum High Heat 650°C", "Titanlux Anticalórica 600°C", "Pintyplus Tech Anticalórica", "Bruguer Radiadores"]],
  ["product-type", "esmaltes-madera-metal-y-muebles", "esmalte-epoxi-renovar-baneras-platos-ducha", "pintura epoxi renovar baneras lavabos", "Kits de Esmalte Epoxi para Renovar Bañeras", "Análisis de kits bicomponentes de esmalte porcelánico (Rust-Oleum Tub & Tile, Nadur, Homax) para restaurar bañeras y platos de ducha desgastados.", ["Rust-Oleum Tub & Tile Kit", "Homax Tough As Tile", "Nazza Esmalte Epoxi Sanitarios", "V33 Renovación Baño"]],
  ["product-type", "esmaltes-madera-metal-y-muebles", "aceite-teca-vs-lasur-muebles-jardin-tarimas", "aceite de teca muebles jardin exterior", "Aceites de Teca y Protectores para Madera de Jardín", "Selección de aceites nutritivos UV y lasures para mesas, sillas de teca y tarimas de piscina: rendimiento real y frecuencia de mantenimiento.", ["Xylazel Aceite de Teca", "Titanlux Aceite de Teca", "V33 Aceite Terrazas", "Star Brite Aceite Teca"]],
  ["product-type", "esmaltes-madera-metal-y-muebles", "pintura-spray-acrilica-secado-rapido-bricolaje", "pintura spray acrilica bricolaje metal", "Mejores Pinturas en Spray Acrílicas de Secado Rápido", "Comparamos sprays de alta opacidad y válvulas de precisión (Rust-Oleum 2X, Montana MTN 94, Pintyplus Evolution, Krylon) para bricolaje y metal.", ["Rust-Oleum Painter's Touch 2X", "Montana MTN 94", "Pintyplus Evolution", "Krylon Fusion All-In-One"]],

  ["product-type", "pistolas-de-pintar-y-equipos-airless", "pistolas-de-pintar-baratas-menos-70-euros", "pistolas de pintar baratas buenas", "Pistolas de Pintar Baratas por Menos de 70 €/$", "Selección honesta de las mejores pistolas eléctricas económicas en Amazon (Tilswall 800W, Vonroc, Tacklife, Einhell TC-SY 500 P) y sus límites reales.", ["Tilswall 800W HVLP", "Einhell TC-SY 500 P", "Vonroc SG501AC", "Cecotec CecoRaptor Paint"]],
  ["product-type", "pistolas-de-pintar-y-equipos-airless", "boquillas-airless-baja-presion-hea-fflp-alargadores", "boquillas airless baja presion hea fflp", "Boquillas Airless HEA/FFLP y Alargadores de Lanza", "Guía comercial de boquillas reversibles de baja presión (Wagner HEA 311/517, Graco RAC X FFLP) y lanzas de 30–60 cm para reducir niebla al 50%.", ["Wagner Boquilla HEA ProTip 517", "Graco RAC X FFLP 310/514", "Wagner Alargador Lanza 30 cm", "Graco Extensión Lanza 50 cm"]],
  ["product-type", "pistolas-de-pintar-y-equipos-airless", "pistolas-hvlp-gravedad-compresor-aire-carpinteria", "pistola hvlp gravedad compresor carpinteria", "Pistolas HVLP de Gravedad para Compresor de Aire", "Comparamos pistolas neumáticas HVLP con depósito superior (Sagola Junior, DeVilbiss StartingLine, Aeropro A604, Einhell) para lacar puertas y metal.", ["Aeropro A604 HVLP", "Sagola Junior G", "DeVilbiss StartingLine HVLP", "Einhell Pistola Gravedad"]],

  ["product-type", "rodillos-brochas-y-extensores", "rodillos-flocados-porocero-lacar-puertas-muebles", "rodillos flocados porocero lacar puertas", "Rodillos Flocados Porocero para Lacar Puertas", "Comparativa de mini rodillos de espuma poro cero y velour flocado (Pentrilo Porocero, Nespoli Flocado, Wooster Mohair) para esmaltar sin burbujas.", ["Pentrilo Flocado Porocero", "Pentrilo Velour Lana Corta", "Wooster Mohair Blend 4\"", "Nespoli Mini Rodillo Lacar"]],
  ["product-type", "rodillos-brochas-y-extensores", "rodillos-pelo-largo-fachadas-rugosas-gotele", "rodillos pelo largo fachadas gotele", "Rodillos de Pelo Largo (18–25 mm) para Gotelé y Fachadas", "Selección de rodillos acolchados de alta carga (Purdy Colossus, Pentrilo Fachadas Poliamida, Wooster Super/Fab) que cubren relieves en menos pasadas.", ["Purdy Colossus 1\" Nap", "Pentrilo Poliamida Hilo Continuo", "Wooster Super/Fab 3/4\"", "Nespoli Rodillo Fachadas 22 mm"]],
  ["product-type", "rodillos-brochas-y-extensores", "recortadores-pintura-ruedas-techos-esquinas-rodapies", "recortador pintura ruedas esquinas techos", "Recortadores de Pintura con Ruedas para Techos", "Comparamos recortadores de almohadilla con ruedas guía (Shur-Line Edger Pro, Accubrush MX, Nespoli Recortador) para perfiles sin cinta.", ["Shur-Line Paint Edger Pro", "Accubrush MX Paint Edger", "Nespoli Recortador Esquinas", "Purdy Clearcut Glide 2.5"]],
  ["product-type", "rodillos-brochas-y-extensores", "cubetas-pintura-rejilla-forros-desechables", "cubetas pintura rejilla forros desechables", "Cubetas de Pintura, Rejillas y Forros Desechables", "Los mejores cubos de pintor con imán porta-brocha y liners desechables (Wooster Pelican, Handy Paint Pail, Cubeta Pentrilo 16 L) para limpiar en 10 s.", ["Wooster Pelican Handheld Pail", "Handy Paint Pail + Liners", "Cubeta Profesional Pentrilo 16 L", "Bandeja Rodillo 22 cm + Forros"]],

  ["product-type", "lijadoras-decapadores-y-preparacion", "esponjas-tacos-abrasivos-flexibles-molduras-puertas", "esponjas abrasivas flexibles lijar puertas", "Esponjas y Tacos Abrasivos Flexibles para Molduras", "Selección de esponjas lavables de grano fino/medio (3M Softback, Bosch Expert S471, Mirka Goldflex) para curvas, marcos y lijado entre capas.", ["3M Softback Esponja Lija", "Bosch Expert S471", "Mirka Goldflex Soft", "Norton ProFlex"]],
  ["product-type", "lijadoras-decapadores-y-preparacion", "espatulas-emplastecedoras-anchas-acero-inoxidable", "espatulas anchas acero inoxidable alisar paredes", "Espátulas Anchas de Acero Inoxidable (30–60 cm)", "Comparamos cuchillas de alisar flexibles para masillar paredes y juntas de pladur (L'Outil Parfait, Rubi, Marshalltown, Stanley) sin marcas.", ["L'Outil Parfait ParfaitLiss 45 cm", "Rubi Espátula Alisado Inox", "Marshalltown Taping Knife 12\"", "Stanley FatMax Juego Espátulas"]],
  ["product-type", "lijadoras-decapadores-y-preparacion", "masillas-acrilicas-elasticas-cartucho-juntas-rodapies", "masilla acrilica pintable juntas rodapies", "Masillas Acrílicas Pintables para Juntas y Rodapiés", "Ranking de selladores acrílicos y polímeros MS pintables (SikaHyflex, Ceys Montack/Sellador Acrílico, Fischer, DAP Alex Flex) que no se agrietan.", ["DAP Alex Flex Pintable", "SikaSeal-183 Acrílico", "Ceys Sellador Acrílico Pintable", "Fischer Masilla Acrílica"]],
  ["product-type", "lijadoras-decapadores-y-preparacion", "quitapinturas-decapantes-gel-sin-cloruro-metileno", "quitapinturas decapante gel madera metal", "Quitapinturas y Decapantes en Gel Sin Cloruro", "Comparamos geles decapantes modernos de bajo olor (Syntilor Decapante Universal, Citristrip, Titanlux Quitapinturas, V33) para muebles y rejas.", ["Citristrip Gel Decapante", "V33 Decapante Gel Universal", "Titanlux Quitapinturas Gel", "Syntilor Decapante Madera"]],

  ["product-type", "cintas-proteccion-y-seguridad", "cinta-pintor-baja-adherencia-papel-pintado-pladur", "cinta pintor baja adherencia paredes delicadas", "Cintas de Baja Adherencia para Paredes Delicadas", "Comparamos las mejores cintas Sensitive (Tesa 4333 Rosa, FrogTape Delicate Amarilla, 3M 2080) que no levantan pintura fresca ni papel pintado.", ["Tesa Precision Sensitive 4333", "FrogTape Delicate Surface Amarilla", "3M ScotchBlue Delicate 2080", "Kip 3308 Washi Fine"]],
  ["product-type", "cintas-proteccion-y-seguridad", "cinta-carrocero-exterior-resistente-uv-fachadas", "cinta carrocero exterior resistente rayos uv", "Cintas de Carrocero para Exterior Resistentes UV", "Ranking de cintas de pintor azul y washi exterior (Tesa 4440, 3M ScotchBlue Exterior 2097, FrogTape Exterior) que no dejan goma pegajosa al sol.", ["Tesa Precision Exterior 4440", "3M ScotchBlue Exterior 2097", "FrogTape Exterior", "Kip 3808 UV Exterior"]],
  ["product-type", "cintas-proteccion-y-seguridad", "filtros-combinados-a1p2-a2p3-vapores-organicos-pintura", "filtros a1p2 a2p3 mascarilla pintura", "Filtros Combinados A1P2 y A2P3 para Pintura", "Guía comercial de cartuchos de carbón activo y prefiltros de partículas (3M 6055 A2, 6051 A1, 5925 P2, Dräger A2P3) compatibles con mascarillas.", ["3M 6055 Filtros A2", "3M 5925 Prefiltros P2 + Retenedor 501", "3M 6099 A2B2E2K2P3", "Dräger Filtros Bayoneta A2P3"]],

  ["product-type", "medidores-escaleras-y-calculo", "higrometros-sin-agujas-pinless-yeso-madera", "higrometro pared sin agujas pinless", "Higrómetros Sin Agujas (Pinless) para Paredes", "Comparamos medidores de humedad no destructivos por radiofrecuencia (Klein Tools ET140, General Tools MMD7NP, Trotec BM31) que no dejan marcas.", ["Klein Tools ET140 Pinless", "General Tools MMD7NP", "Trotec BM31", "Brennenstuhl MD"]],
  ["product-type", "medidores-escaleras-y-calculo", "escaleras-articuladas-multiposicion-4x3-andamio", "escalera articulada multiposicion 4x3 andamio", "Escaleras Articuladas Multiposición 4×3 con Plataforma", "Análisis de escaleras transformables de aluminio con chapas de andamio para pintar fachadas, huecos de escalera y techos altos en casa.", ["Escalera Articulada 4x3 con Plataforma", "Little Giant Velocity", "Hailo ProfiStep Multi", "Finether Escalera Telescópica 4x3"]],
  ["product-type", "medidores-escaleras-y-calculo", "escaleras-huecos-escalera-desnivel-patas-regulables", "escalera para pintar hueco escalera desnivel", "Escaleras y Plataformas para Huecos de Escalera", "Soluciones seguras para pintar cajas de escalera en desnivel (Hailo TP1, niveladores de pata, plataformas ajustables) sin improvisar apoyos.", ["Hailo TP1 Plataforma Escaleras", "Little Giant Leveler", "Werner Escalera Desnivel", "Extensor Pértiga Purdy Power Lock"]],
  ["product-type", "medidores-escaleras-y-calculo", "mezcladores-electricos-varillas-batidoras-pintura", "varilla mezcladora pintura taladro batidora", "Mezcladores Eléctricos y Varillas para Botes de Pintura", "Comparamos varillas batidoras hexagonales/SDS y mezcladores eléctricos (Einhell TE-MX 1600-2, Bosch GRW, Wolfcraft) para homogeneizar botes de 15 L.", ["Einhell TE-MX 1600-2 CE", "Wolfcraft Varilla Mezcladora Pintura", "Rubi Rubimix-9", "Bosch Varilla Batidora Hex"]],

  // ---------- BRAND (16 items: 2 major brands per cluster) ----------
  ["brand", "pinturas-interior-y-exterior", "mejores-pinturas-bruguer-guia-gamas", "mejores pinturas bruguer gama", "Mejores Pinturas Bruguer: Comparativa de Gamas", "Guía completa del catálogo Bruguer en Amazon: diferencias entre Ultra Resist, Amplitude, Colores del Mundo, Cocina y Baño y Esmalte Azulejos.", ["Bruguer Ultra Resist", "Bruguer Amplitude", "Bruguer Colores del Mundo", "Bruguer Esmalte Azulejos"]],
  ["brand", "pinturas-interior-y-exterior", "mejores-pinturas-titanlux-guia-productos", "mejores pinturas titanlux catalogo", "Mejores Pinturas y Esmaltes Titanlux: Cuál Elegir", "Analizamos la gama Titan y Titanlux en Amazon: Una Capa, Blanco Mate Profesional, Esmalte al Agua Ecológico, Oxirite y Acrílico Fachadas.", ["Titan Una Capa", "Titanlux Esmalte al Agua", "Titanlux Oxirite", "Titan Acrílico Fachadas"]],

  ["brand", "humedades-imprimaciones-e-impermeabilizantes", "mejores-imprimaciones-pinturas-zinsser-cual-elegir", "mejores imprimaciones zinsser comparativa", "Mejores Imprimaciones y Pinturas Zinsser en Amazon", "Comparamos toda la línea técnica Zinsser: cuándo usar B-I-N (goma laca), Bulls Eye 1-2-3 (multiusos), Perma-White (antimoho) y Watertite.", ["Zinsser B-I-N", "Zinsser Bulls Eye 1-2-3", "Zinsser Perma-White", "Zinsser Watertite"]],
  ["brand", "humedades-imprimaciones-e-impermeabilizantes", "mejores-impermeabilizantes-selladores-sika-paredes", "mejores impermeabilizantes sika catalogo", "Mejores Impermeabilizantes y Selladores Sika", "Guía técnica del catálogo Sika para humedades domésticas: SikaFill-200 Fibras, SikaMur InjectoCream-100, SikaGard-703 W y SikaTop Seal-107.", ["SikaFill-200 Fibras", "SikaMur InjectoCream-100", "SikaGard-703 W", "SikaTop Seal-107"]],

  ["brand", "esmaltes-madera-metal-y-muebles", "mejores-pinturas-sprays-rust-oleum-comparativa", "mejores pinturas rust-oleum amazon", "Mejores Pinturas y Sprays Rust-Oleum en Amazon", "Repasamos los superventas de Rust-Oleum: Chalked para muebles, Painter's Touch 2X, Tub & Tile azulejos, High Heat y Stops Rust para metal.", ["Rust-Oleum Chalked", "Rust-Oleum Painter's Touch 2X", "Rust-Oleum Stops Rust", "Rust-Oleum High Heat"]],
  ["brand", "esmaltes-madera-metal-y-muebles", "mejores-protectores-madera-xylazel-lasures-barnices", "mejores protectores madera xylazel", "Mejores Protectores de Madera Xylazel: Guía Real", "Comparativa de la gama Xylazel para interior y exterior: Lasur Protector Mate/Satinado, Aceite de Teca, Carcomas y Barniz Suelos.", ["Xylazel Lasur Protector", "Xylazel Aceite de Teca", "Xylazel Carcomas", "Xylazel Chalky Finish"]],

  ["brand", "pistolas-de-pintar-y-equipos-airless", "mejores-pistolas-pintar-wagner-comparativa-gama", "mejores pistolas pintar wagner modelos", "Mejores Pistolas de Pintar Wagner: Guía de Gama", "Diferencias reales entre Wagner W 100, W 590/690/950 FLEXiO y los Airless Control Pro 250 M y 350 M para acertar con tu presupuesto.", ["Wagner W 100", "Wagner W 590 FLEXiO", "Wagner W 950 FLEXiO", "Wagner Control Pro 250 M", "Wagner Control Pro 350 M"]],
  ["brand", "pistolas-de-pintar-y-equipos-airless", "mejores-pistolas-pintar-bosch-pfs-comparativa", "mejores pistolas pintar bosch pfs", "Mejores Pistolas de Pintar Bosch PFS: Diferencias", "Comparamos toda la familia Bosch PFS (1000, 2000, 3000-2, 5000 E y UniversalSpray 18V): vatios, boquillas AllPaint y cuál elegir por m².", ["Bosch PFS 1000", "Bosch PFS 2000", "Bosch PFS 3000-2", "Bosch PFS 5000 E", "Bosch UniversalSpray 18V-300"]],

  ["brand", "rodillos-brochas-y-extensores", "mejores-brochas-rodillos-purdy-guia-amazon", "mejores brochas rodillos purdy", "Mejores Brochas y Rodillos Purdy en Amazon", "Guía experta de herramientas Purdy: diferencias entre cerdas Clearcut Glide, XL Elite, rodillos White Dove y Colossus y pértigas Power Lock.", ["Purdy Clearcut Glide 2.5", "Purdy XL Elite", "Purdy White Dove", "Purdy Colossus", "Purdy Power Lock"]],
  ["brand", "rodillos-brochas-y-extensores", "mejores-rodillos-brochas-wooster-comparativa", "mejores brochas rodillos wooster", "Mejores Rodillos y Brochas Wooster: Cuál Elegir", "Analizamos los imprescindibles de Wooster Brush: Silver Tip, Alpha, Shortcut, monturas Sherlock 9\", fundas Pro/Doo-Z y cubetas Pelican.", ["Wooster Silver Tip", "Wooster Alpha", "Wooster Shortcut", "Wooster Sherlock 9 Frame", "Wooster Pro/Doo-Z"]],

  ["brand", "lijadoras-decapadores-y-preparacion", "mejores-masillas-aguaplast-beissier-cual-usar", "mejores masillas aguaplast tipos", "Mejores Masillas Aguaplast: Guía de Variedades", "Cuándo usar Aguaplast Standard, Renovación Gotelé, Fibra Flexible, Pluma Ultra Ligero o Exterior para reparar grietas y alisar sin fisuras.", ["Aguaplast Standard Cima", "Aguaplast Renovación", "Aguaplast Fibra", "Aguaplast Pluma", "Aguaplast Exterior"]],
  ["brand", "lijadoras-decapadores-y-preparacion", "mejores-herramientas-pintura-einhell-catalogo", "mejores herramientas pintura einhell", "Mejores Herramientas de Pintura Einhell en Amazon", "Comparativa del ecosistema Einhell para pintar y preparar paredes: pistolas TC-SY 700 S y 18/60 Li, lijadoras jirafa TE-DW 225 X y mezcladores.", ["Einhell TC-SY 700 S", "Einhell TC-SY 18/60 Li", "Einhell TE-DW 225 X", "Einhell TE-HA 2000 E"]],

  ["brand", "cintas-proteccion-y-seguridad", "mejores-cintas-protectores-tesa-pintar", "mejores cintas tesa pintar comparativa", "Mejores Cintas y Protectores Tesa para Pintar", "Diferencias entre Tesa Precision Mask 4334 Amarilla, Sensitive 4333 Rosa, Exterior 4440 Azul y Easy Cover para elegir la cinta exacta.", ["Tesa Precision Mask 4334", "Tesa Precision Sensitive 4333", "Tesa Precision Exterior 4440", "Tesa Easy Cover"]],
  ["brand", "cintas-proteccion-y-seguridad", "mejores-mascarillas-cintas-3m-pintura", "mejores mascarillas cintas 3m pintar", "Mejores Mascarillas y Cintas 3M para Pintores", "Guía completa de protección y encintado 3M en Amazon: respiradores 6200 y 4251+, cintas ScotchBlue 2090/2093 y dispensador Hand-Masker M3000.", ["3M 6200", "3M 4251+ FFA1P2", "3M ScotchBlue 2093", "3M Hand-Masker M3000"]],

  ["brand", "medidores-escaleras-y-calculo", "mejores-escaleras-andamios-hailo-pintar", "mejores escaleras hailo comparativa", "Mejores Escaleras y Plataformas Hailo en Amazon", "Comparamos los modelos de aluminio alemán Hailo (L60, L80 ComfortLine, TP1 para escaleras y ProfiStep) por estabilidad, bandeja y altura.", ["Hailo L60 StandardLine", "Hailo L80 ComfortLine", "Hailo TP1 Plataforma", "Hailo ProfiStep Multi"]],
  ["brand", "medidores-escaleras-y-calculo", "mejores-medidores-laser-bosch-calcular-pintura", "mejores medidores laser bosch comparativa", "Mejores Medidores Láser Bosch para Calcular m²", "Diferencias entre Bosch Zamo 4ª Gen, GLM 40, GLM 50-27 CG láser verde y UniversalHumid para medir habitaciones y humedad antes de pintar.", ["Bosch GLM 50-27 CG", "Bosch GLM 40", "Bosch Zamo 4ª Gen", "Bosch UniversalHumid"]],

  // ---------- VS-COMPARISON (18 high-converting head-to-head duels) ----------
  ["vs-comparison", "pinturas-interior-y-exterior", "bruguer-ultra-resist-vs-titan-una-capa", "bruguer ultra resist vs titan una capa", "Bruguer Ultra Resist vs Titan Una Capa: ¿Cuál Comprar?", "Duelo directo entre dos superventas de Amazon España: cubrición en 1 vs 2 manos, lavabilidad real, rendimiento m²/L y coste total por habitación.", ["Bruguer Ultra Resist", "Titan Una Capa", "Montó Ovaldine"]],
  ["vs-comparison", "pinturas-interior-y-exterior", "bruguer-esmalte-azulejos-vs-v33-renovacion", "bruguer azulejos vs v33 renovacion", "Bruguer Esmalte Azulejos vs V33 Renovación", "Comparamos monocomponente vs bicomponente para pintar azulejos de ducha y cocina: adherencia, tiempo de curado y resistencia a productos de limpieza.", ["Bruguer Esmalte Azulejos", "V33 Renovación Azulejos", "Syntilor Renov'Azulejos"]],

  ["vs-comparison", "humedades-imprimaciones-e-impermeabilizantes", "zinsser-bin-vs-kilz-original-manchas", "zinsser bin vs kilz original", "Zinsser B-I-N vs Kilz Original: ¿Qué Imprimación Bloquea Mejor?", "Cara a cara entre la imprimación base goma laca Zinsser B-I-N y la base aceite Kilz Original frente a goteras, humo, olores y nudos de madera.", ["Zinsser B-I-N", "Kilz Original", "Zinsser Bulls Eye 1-2-3"]],
  ["vs-comparison", "humedades-imprimaciones-e-impermeabilizantes", "sikafill-200-fibras-vs-ceys-agua-stop-caucho", "sikafill 200 vs ceys agua stop", "SikaFill-200 Fibras vs Ceys Agua Stop Caucho", "Comparativa técnica de dos impermeabilizantes líderes para terrazas: elasticidad, agua estancada, consumo por m² y durabilidad al sol.", ["SikaFill-200 Fibras", "Ceys Agua Stop Caucho", "Rubson Caucho Líquido"]],

  ["vs-comparison", "esmaltes-madera-metal-y-muebles", "hammerite-vs-titanlux-oxirite-antioxido", "hammerite vs titanlux oxirite", "Hammerite vs Titanlux Oxirite: Mejor Antióxido", "Enfrentamos los dos esmaltes antioxidantes directos al hierro más vendidos: tiempo de repintado, acabados forja/liso, diluyente y resistencia exterior.", ["Hammerite Directo sobre Óxido", "Titanlux Oxirite", "Rust-Oleum Stops Rust"]],
  ["vs-comparison", "esmaltes-madera-metal-y-muebles", "rust-oleum-chalked-vs-la-pajarita-chalk-paint", "rust-oleum chalked vs la pajarita chalk paint", "Rust-Oleum Chalked vs La Pajarita Chalk Paint", "Duelo de pintura a la tiza para muebles: poder cubriente en madera oscura, textura, carta de colores y precio por litro en Amazon.", ["Rust-Oleum Chalked", "La Pajarita Chalk Paint", "Bruguer Chalk Paint"]],

  ["vs-comparison", "pistolas-de-pintar-y-equipos-airless", "wagner-w-590-flexio-vs-bosch-pfs-3000-2", "wagner w 590 flexio vs bosch pfs 3000-2", "Wagner W 590 FLEXiO vs Bosch PFS 3000-2: Comparativa", "El gran duelo HVLP doméstico en Amazon: potencia, peso en mano (todo-en-uno vs turbina al hombro), dilución de pintura plástica y limpieza.", ["Wagner W 590 FLEXiO", "Bosch PFS 3000-2", "Bosch PFS 5000 E"]],
  ["vs-comparison", "pistolas-de-pintar-y-equipos-airless", "wagner-control-pro-250-m-vs-bosch-pfs-5000-e", "wagner control pro 250 m vs bosch pfs 5000 e", "Wagner Control Pro 250 M vs Bosch PFS 5000 E", "Airless HEA sin aire vs turbina HVLP de 1.200 W: velocidad en pisos enteros, niebla (overspray), limpieza y qué elegir para paredes y muebles.", ["Wagner Control Pro 250 M", "Bosch PFS 5000 E", "Graco Magnum X5"]],
  ["vs-comparison", "pistolas-de-pintar-y-equipos-airless", "graco-magnum-x5-vs-wagner-control-pro-350-m", "graco magnum x5 vs wagner control pro 350 m", "Graco Magnum X5 vs Wagner Control Pro 350 M", "Comparativa de máquinas Airless para casas y fachadas: presión, boquillas baja niebla, manguera, repuestos y cuál compensa en España y Latam.", ["Graco Magnum X5", "Wagner Control Pro 350 M", "Wagner Control Pro 250 M"]],
  ["vs-comparison", "pistolas-de-pintar-y-equipos-airless", "bosch-pfs-2000-vs-einhell-tc-sy-700-s", "bosch pfs 2000 vs einhell tc-sy 700 s", "Bosch PFS 2000 vs Einhell TC-SY 700 S: ¿Cuál Elegir?", "Duelo de pistolas económicas de iniciación: 440 W vs 700 W, capacidad de depósito, pulverización de esmaltes y rendimiento en paredes.", ["Bosch PFS 2000", "Einhell TC-SY 700 S", "Tilswall 800W"]],
  ["vs-comparison", "pistolas-de-pintar-y-equipos-airless", "pistola-electrica-hvlp-vs-rodillo-antigoteo", "pistola de pintar vs rodillo cual conviene", "Pistola Eléctrica vs Rodillo Antigoteo: Comparativa", "Comparamos litros consumidos, horas de encintado, velocidad y acabado real entre pistola eléctrica y rodillo profesional para saber cuál comprar.", ["Bosch PFS 5000 E", "Wagner W 590 FLEXiO", "Pentrilo Velourex", "Purdy White Dove"]],

  ["vs-comparison", "rodillos-brochas-y-extensores", "purdy-clearcut-glide-vs-wooster-silver-tip", "purdy clearcut vs wooster silver tip", "Purdy Clearcut Glide vs Wooster Silver Tip", "Duelo de las dos mejores brochas angulares de recorte del mundo: rigidez de cerda, líneas rectas en techos, lacado al agua y precio en Amazon.", ["Purdy Clearcut Glide 2.5", "Wooster Silver Tip Angular", "Wooster Alpha"]],
  ["vs-comparison", "rodillos-brochas-y-extensores", "rodillo-microfibra-pentrilo-velourex-vs-poliamida", "rodillo microfibra vs poliamida antigoteo", "Rodillo Microfibra Velourex vs Poliamida Antigoteo", "Comparamos capacidad de carga, textura piel de naranja y salpicaduras entre microfibra densa y poliamida trenzada en paredes lisas y gotelé.", ["Pentrilo Velourex Microfibra", "Pentrilo Antigoteo Poliamida", "Purdy White Dove"]],

  ["vs-comparison", "lijadoras-decapadores-y-preparacion", "bosch-gtr-550-vs-einhell-te-dw-225-x", "bosch gtr 550 vs einhell te-dw 225 x", "Bosch GTR 550 vs Einhell TE-DW 225 X: Jirafas", "Comparamos la lijadora profesional de techo Bosch GTR 550 frente a la superventas doméstica Einhell TE-DW 225 X en peso, polvo y esquinas.", ["Bosch GTR 550 Professional", "Einhell TE-DW 225 X", "Menzer LHS 225"]],

  ["vs-comparison", "cintas-proteccion-y-seguridad", "tesa-precision-mask-4334-vs-frogtape-verde", "tesa 4334 vs frogtape verde", "Tesa Precision Mask 4334 vs FrogTape Verde", "Prueba definitiva de líneas perfectas sin sangrado: papel washi japonés de Tesa frente a la tecnología PaintBlock de FrogTape en paredes y molduras.", ["Tesa Precision Mask 4334", "FrogTape Multi-Surface Verde", "3M ScotchBlue 2093"]],
  ["vs-comparison", "cintas-proteccion-y-seguridad", "tesa-sensitive-4333-vs-3m-scotchblue-delicate", "tesa sensitive rosa vs 3m scotchblue delicate", "Tesa Sensitive 4333 Rosa vs 3M ScotchBlue Delicate", "Cuál protege mejor paredes recién pintadas y papel pintado sin arrancar la capa base al despegar: adherencia, días de margen y coste por rollo.", ["Tesa Precision Sensitive 4333", "3M ScotchBlue Delicate 2080", "FrogTape Delicate Amarilla"]],

  ["vs-comparison", "medidores-escaleras-y-calculo", "bosch-glm-50-27-cg-vs-leica-disto-d2", "bosch glm 50-27 cg vs leica disto d2", "Bosch GLM 50-27 CG vs Leica DISTO D2: Láser m²", "Enfrentamos los dos mejores medidores láser para cubicar metros de pintura: visibilidad del láser verde, robustez IP65, alcance y apps de planos.", ["Bosch GLM 50-27 CG", "Leica DISTO D2", "Bosch GLM 40"]],
  ["vs-comparison", "medidores-escaleras-y-calculo", "escalera-tijera-hailo-vs-plataforma-werner-pintar", "escalera tijera vs plataforma trabajo pintar", "Escalera Hailo L60 vs Plataforma Werner AP-20", "Qué resulta más rápido, estable y descansado para pintar techos y recortes largos: una escalera de aluminio con bandeja o una banqueta de trabajo.", ["Hailo L60 StandardLine", "Werner AP-20", "Hailo TP1"]],
];

// ============================================================================
// 150 INFORMATIONAL ITEMS (0 images, 18-20 per cluster, 0 numeric doorway spam)
// ============================================================================
const INFORMATIONAL_RAW = [
  // Cluster 1: pinturas-interior-y-exterior (19)
  ["pinturas-interior-y-exterior", "diferencia-pintura-mate-satinada-cascara-huevo-brillante", "diferencia pintura mate satinada y brillante", "Pintura Mate, Satinada o Brillante: Diferencias Reales", "Comparamos nivel de brillo, lavabilidad, disimulo de imperfecciones y rendimiento por m² para elegir el acabado exacto de cada habitación."],
  ["pinturas-interior-y-exterior", "diferencia-pintura-plastica-acrilica-vinilica-temple", "diferencia pintura plastica acrilica vinilica temple", "Pintura Plástica, Acrílica, Vinílica y Temple: Guía", "Qué significa cada término en España y Latinoamérica, cómo saber qué pintura tiene tu pared vieja (prueba del paño húmedo) y compatibilidades."],
  ["pinturas-interior-y-exterior", "como-pintar-encima-pintura-al-temple-sin-arrancarla", "como pintar encima de pintura al temple", "Cómo Pintar Encima de Pintura al Temple Sin Fallos", "Protocolo paso a paso para identificar el temple antiguo, aplicar fijador penetrante y evitar que el rodillo levante escamas al pintar con plástica."],
  ["pinturas-interior-y-exterior", "como-pintar-azulejos-bano-ducha-paso-a-paso", "como pintar azulejos del bano paso a paso", "Cómo Pintar Azulejos de Baño y Ducha Paso a Paso", "Desengrasado profundo, sellado de silicona nueva, tiempos de curado antes de abrir la ducha y trucos para que el esmalte aguante años."],
  ["pinturas-interior-y-exterior", "como-pintar-techo-blanco-sin-marcas-de-rodillo", "como pintar un techo sin marcas de rodillo", "Cómo Pintar un Techo Blanco Sin Marcas a Contraluz", "La regla de la luz natural de la ventana, mantenimiento del borde húmedo y elección de pintura extramate para lograr un techo uniforme."],
  ["pinturas-interior-y-exterior", "combinacion-colores-salones-pequenos-poca-luz-lrv", "colores para salones pequenos poca luz lrv", "Colores para Pisos Pequeños con Poca Luz: Regla LRV", "Cómo usar el índice de reflectancia lumínica (LRV) para ampliar espacios reducidos sin caer en tonos grises apagados ni fríos."],
  ["pinturas-interior-y-exterior", "como-cambia-color-pintura-luz-dia-noche-metamerismo", "como cambia color pintura luz dia y noche", "Cómo Cambia el Color entre Luz de Día y Noche (2700K)", "Qué es el metamerismo cromático y por qué un gris o beige perfecto en la tienda se vuelve verdoso o amarillento bajo tus bombillas en casa."],
  ["pinturas-interior-y-exterior", "blanco-puro-blanco-roto-tiza-calido-como-elegir", "diferencia blanco puro blanco roto blanco calido", "Blanco Puro, Roto, Tiza o Cálido: Cuál Elegir en Casa", "Subtonos ocultos del blanco según orientación norte/sur y color del suelo de madera o gres para evitar el efecto frío de hospital."],
  ["pinturas-interior-y-exterior", "como-pintar-pared-de-acento-agrandar-habitacion", "como elegir pared de acento para pintar", "Cómo Elegir una Pared de Acento para Agrandar Cuartos", "Reglas ópticas de proporción y color para decidir qué pared pintar en tono intenso según ventanas, cabecero o mueble principal."],
  ["pinturas-interior-y-exterior", "como-pintar-suelo-hormigon-garaje-epoxi-sin-levantar", "como pintar suelo garaje hormigon epoxi", "Cómo Pintar un Suelo de Garaje con Epoxi Sin Que Salte", "Preparación mecánica o grabado ácido, prueba de humedad del hormigón y prevención del desprendimiento por neumáticos calientes (hot-tire pickup)."],
  ["pinturas-interior-y-exterior", "como-limpiar-paredes-pintadas-mate-sin-dejar-brillos", "como limpiar paredes pintadas en mate", "Cómo Limpiar Paredes en Mate Sin Dejar Cercos Brillantes", "Qué productos caseros dañan las resinas mates (bruñido o burnishing) y técnica correcta con jabón neutro para quitar roces y manchas."],
  ["pinturas-interior-y-exterior", "por-que-salen-burbujas-ampollas-pintura-solucion", "por que salen burbujas en la pintura pared", "Por Qué Salen Burbujas y Ampollas al Pintar y Solución", "Las 5 causas reales de ampollamiento (polvo, calor extremo, temple previo, humedad o grasa) y cómo sanear solo la zona afectada."],
  ["pinturas-interior-y-exterior", "por-que-quedan-marcas-rodillo-brillos-desiguales-flashing", "por que quedan marcas de rodillo al secar", "Por Qué Quedan Marcas de Rodillo al Secar (Flashing)", "Cómo evitar el solapamiento seco, la absorción desigual de masilla y los brillos a rayas al pintar paredes largas con luz lateral."],
  ["pinturas-interior-y-exterior", "orden-correcto-pintar-habitacion-techo-paredes-puertas", "orden correcto para pintar una habitacion", "Orden Correcto para Pintar una Habitación Completa", "Secuencia profesional paso a paso (preparación, techo, recortes, paredes, puertas y rodapiés) para no manchar superficies ya terminadas."],
  ["pinturas-interior-y-exterior", "cuanto-esperar-entre-primera-y-segunda-mano-pintura", "cuanto esperar entre capas de pintura", "Cuánto Esperar entre la Primera y Segunda Mano de Pintura", "Diferencia entre secado al tacto, tiempo de repintado y curado total en pinturas plásticas, fachadas, esmaltes al agua y sintéticos."],
  ["pinturas-interior-y-exterior", "como-pintar-ladrillo-visto-interior-exterior", "como pintar pared de ladrillo visto", "Cómo Pintar Ladrillo Visto Interior o Exterior", "Limpieza de sales, sellado mineral transpirable y técnica de rodillo pelo largo para cubrir llagas profundas sin desperdiciar pintura."],
  ["pinturas-interior-y-exterior", "como-pintar-sobre-papel-pintado-sin-danar-pared", "como pintar sobre papel pintado", "Cómo Pintar Sobre Papel Pintado Cuando No Se Puede Quitar", "Cuándo es seguro pintar encima de papel vinílico o textil, cómo fijar juntas levantadas y por qué la imprimación al disolvente evita burbujas."],
  ["pinturas-interior-y-exterior", "colores-fachada-exterior-menos-decoloran-sol", "colores fachada exterior que no se decoloran sol", "Colores de Fachada Exterior que Menos Se Decoloran al Sol", "Pigmentos inorgánicos minerales frente a tintes orgánicos intensos: qué tonos soportan años de radiación UV y reducen el calor interior."],
  ["pinturas-interior-y-exterior", "como-hacer-retoques-desconchones-pared-sin-notar-parche", "como retocar pintura pared sin que se note", "Cómo Retocar Desconchones en la Pared Sin Notar Parche", "Técnica de difuminado en seco (feathering), dilución ligera y regla del cambio de ángulo para igualar el brillo en retoques puntuales."],

  // Cluster 2: humedades-imprimaciones-e-impermeabilizantes (19)
  ["humedades-imprimaciones-e-impermeabilizantes", "como-distinguir-humedad-condensacion-filtracion-capilaridad", "diferencia humedad condensacion filtracion capilaridad", "Humedad por Condensación, Filtración o Capilaridad: Guía", "Test doméstico del papel de aluminio y signos visuales para diagnosticar el origen exacto de la humedad antes de gastar en pintura."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-eliminar-moho-negro-paredes-antes-de-pintar", "como quitar moho negro pared antes de pintar", "Cómo Desinfectar Moho Negro en Paredes Antes de Pintar", "Por qué pintar encima del moho agrava el problema y protocolo seguro con fungicida, peróxido o lejía diluida para matar la raíz del hongo."],
  ["humedades-imprimaciones-e-impermeabilizantes", "que-es-salitre-paredes-como-neutralizarlo-antes-pintar", "como quitar salitre paredes antes de pintar", "Salitre en Paredes: Qué Es y Cómo Neutralizarlo", "Cómo cepillar eflorescencias blancas en ladrillo o cemento, tratar las sales cristalizadas y elegir mortero o pintura transpirable adecuada."],
  ["humedades-imprimaciones-e-impermeabilizantes", "cuando-es-obligatorio-aplicar-imprimacion-antes-pintar", "cuando usar imprimacion antes de pintar", "Cuándo Es Obligatorio Usar Imprimación y Cuándo No", "Tabla de decisión según soporte y color previo para ahorrar tiempo y dinero sin comprometer la adherencia ni el rendimiento de la pintura."],
  ["humedades-imprimaciones-e-impermeabilizantes", "imprimacion-agua-vs-disolvente-vs-goma-laca-shellac", "imprimacion al agua vs disolvente vs goma laca", "Imprimación al Agua, al Disolvente o Goma Laca: Guía", "Qué química bloquea realmente taninos, humo, goteras, olores o superficies sin poro, tiempos de secado y limpieza de herramientas."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-tapar-manchas-amarillas-goteras-nicotina-grasa", "como tapar manchas goteras humo antes pintar", "Cómo Tapar Manchas Amarillas de Goteras y Nicotina", "Por qué las manchas traspasan 3 capas de pintura plástica blanca y cómo sellarlas en 1 mano bloqueadora para que jamás vuelvan a sangrar."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-sellar-pintar-pladur-drywall-nuevo-primera-vez", "como pintar pladur drywall nuevo primera vez", "Cómo Sellar y Pintar Pladur o Drywall Nuevo Sin Marcas", "Cómo igualar la absorción distinta entre el cartón yeso y la pasta de juntas para que no se marquen las bandas verticales al contraluz."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-impermeabilizar-terraza-caucho-liquido-malla", "como impermeabilizar terraza caucho liquido pasos", "Cómo Impermeabilizar una Terraza con Caucho y Malla", "Guía de obra paso a paso: limpieza, imprimación diluida, armado con velo de fibra de vidrio, medias cañas y consumo exacto en kg/m²."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-eliminar-condensacion-esquinas-frias-armarios", "como quitar humedad condensacion esquinas frias", "Condensación en Esquinas Frías y Detrás de Armarios", "Causas de los puentes térmicos en fachadas mal aisladas y cómo combinar ventilación higrométrica con pintura térmica anticondensación."],
  ["humedades-imprimaciones-e-impermeabilizantes", "que-es-fijador-penetrante-paredes-caleadas-arenosas", "fijador penetrante paredes caleadas arenosas", "Fijador Penetrante para Paredes Arenosas o Caleadas", "Cómo consolidar yesos pulverulentos o pinturas viejas que manchan la mano de polvo blanco antes de aplicar la pintura definitiva."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-inyectar-crema-silanos-humedad-capilaridad", "como inyectar crema silanos humedad capilaridad", "Cómo Inyectar Crema de Silanos Contra la Capilaridad", "Diámetro de broca (12 mm), separación cada 12 cm, profundidad exacta y tiempo de espera antes de revocar un muro con humedad ascendente."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-sellar-grietas-vivas-vs-microfisuras-fachadas", "como reparar grietas fachada antes de pintar", "Grietas Vivas vs Microfisuras en Fachadas: Cómo Sellar", "Cómo abrir en V una fisura, elegir masilla de poliuretano flexible o malla armada y evitar que el agua vuelva a entrar tras pintar."],
  ["humedades-imprimaciones-e-impermeabilizantes", "cuanto-tarda-secar-pared-fuga-agua-antes-pintar", "cuanto tarda secar pared humedad antes pintar", "Cuánto Tarda en Secar un Muro Tras una Fuga de Agua", "Tiempos reales de secado según espesor de ladrillo, yeso y época del año, uso de deshumidificador y lectura segura con higrómetro."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-pintar-sotano-bodega-muro-transpirable-silicato", "como pintar sotano muro humedad transpirable", "Cómo Pintar un Sótano o Bodega con Pintura Transpirable", "Por qué las pinturas plásticas estancas se caen a placas en sótanos y ventajas de las pinturas minerales al silicato y cal hidráulica."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-quitar-verdin-musgo-muros-exteriores-pintar", "como quitar verdin muros exteriores antes pintar", "Cómo Quitar Verdín y Musgo de Muros Exteriores", "Limpieza con hidrolimpiadora controlada, tratamiento biocida de choque y elección de revestimiento algicida en fachadas orientadas al norte."],
  ["humedades-imprimaciones-e-impermeabilizantes", "diferencia-impermeabilizante-acrilico-poliuretano-osmotico", "impermeabilizante acrilico vs poliuretano vs osmotico", "Impermeabilizante Acrílico, Poliuretano u Osmótico", "Tabla comparativa técnica de resistencia al agua estancada, transitabilidad, presión negativa y vida útil para elegir sin equivocarte."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-imprimar-superficies-sin-poro-pvc-aluminio-melamina", "como pintar pvc aluminio melamina imprimacion", "Cómo Imprimar PVC, Aluminio, Cristal y Melamina", "Protocolo de desengrasado, matizado suave con estropajo abrasivo y aplicación de imprimación multiadherente para que la pintura no salte."],
  ["humedades-imprimaciones-e-impermeabilizantes", "por-que-se-cuartea-pintura-piel-cocodrilo-solucion", "por que se cuartea la pintura pared madera", "Por Qué Se Cuartea la Pintura (Piel de Cocodrilo)", "Incompatibilidad entre pintura al agua sobre esmalte brillante, exceso de espesor o secado forzado al sol, y cómo sanear el soporte."],
  ["humedades-imprimaciones-e-impermeabilizantes", "como-bloquear-taninos-nudos-amarillos-madera-pino", "como tapar nudos madera pino manchas amarillas", "Cómo Bloquear Taninos y Nudos Amarillos en Madera de Pino", "Por qué la resina de la madera atraviesa el esmalte blanco al agua y cómo sellar nudos con goma laca antes de lacar puertas o vigas."],

  // Cluster 3: esmaltes-madera-metal-y-muebles (19)
  ["esmaltes-madera-metal-y-muebles", "como-lacar-puertas-madera-sapelly-blanco-casa", "como lacar puertas de madera en blanco", "Cómo Lacar Puertas de Madera Oscura en Blanco en Casa", "Guía completa con rodillo flocado o pistola HVLP: desengrasado, lijado fino, imprimación selladora de taninos y 2 manos de esmalte al agua."],
  ["esmaltes-madera-metal-y-muebles", "como-pintar-muebles-melamina-ikea-sin-que-salte", "como pintar muebles de melamina ikea", "Cómo Pintar Muebles de Melamina (IKEA) Sin Que Salte", "La regla del puente de adherencia, tiempos de curado real de 7 días (prueba de la uña) y barniz protector para mesas y estanterías."],
  ["esmaltes-madera-metal-y-muebles", "chalk-paint-cuando-proteger-con-cera-o-barniz-agua", "chalk paint cera o barniz protector", "Chalk Paint: Cuándo Proteger con Cera o Barniz al Agua", "Ventajas e inconvenientes de la cera incolora frente al barniz poliuretano mate según si el mueble es decorativo o de uso diario."],
  ["esmaltes-madera-metal-y-muebles", "esmalte-al-agua-acrilico-vs-esmalte-sintetico-disolvente", "esmalte al agua vs esmalte sintetico", "Esmalte al Agua vs Esmalte Sintético: Cuál Conviene", "Comparativa real de amarilleamiento en blancos, olor, dureza al rayado, tiempo de secado y limpieza de brochas para madera y metal."],
  ["esmaltes-madera-metal-y-muebles", "diferencia-barniz-y-lasur-madera-exterior-sol", "diferencia entre barniz y lasur madera exterior", "Barniz vs Lasur en Madera Exterior: Por Qué Uno Se Pela", "Cómo funciona el lasur a poro abierto frente a la película rígida del barniz bajo lluvia y sol intenso, y cómo mantener pérgolas sin decapar."],
  ["esmaltes-madera-metal-y-muebles", "como-pintar-rejas-hierro-oxidadas-paso-a-paso", "como pintar rejas de hierro oxidadas", "Cómo Pintar Rejas y Barandillas de Hierro Oxidadas", "Cepillado de cascarilla suelta, cuándo usar convertidor de óxido vs esmalte directo y trucos para proteger soldaduras y rincones."],
  ["esmaltes-madera-metal-y-muebles", "como-pintar-radiadores-calefaccion-sin-amarillear", "como pintar radiadores de calefaccion", "Cómo Pintar Radiadores de Hierro o Aluminio Sin Olores", "Por qué la pintura normal amarillea con el calor, preparación en frío, brocha acodada y elección de esmalte específico para radiadores."],
  ["esmaltes-madera-metal-y-muebles", "como-renovar-muebles-cocina-pintura-desengrasado", "como pintar muebles de cocina antiguos", "Cómo Pintar Muebles de Cocina Sin Que Se Pele la Grasa", "El secreto del desengrasado alcalino invisible alrededor de la campana, desmontaje de bisagras y aplicación de esmalte de poliuretano."],
  ["esmaltes-madera-metal-y-muebles", "como-barnizar-vitrificar-suelo-parquet-tarima-madera", "como barnizar suelo de parquet paso a paso", "Cómo Barnizar un Suelo de Parquet o Tarima Paso a Paso", "Lijado progresivo, sellado de juntas, cálculo de litros por mano en barniz al agua poliuretano y tiempos antes de pisar y colocar muebles."],
  ["esmaltes-madera-metal-y-muebles", "como-pintar-sillas-mesas-plastico-resina-jardin", "como pintar sillas de plastico jardin", "Cómo Pintar Sillas y Mesas de Plástico o Resina Exterior", "Preparación antiestática con alcohol, imprimación para plásticos difíciles y sprays de adherencia directa para que no se descascarille al sol."],
  ["esmaltes-madera-metal-y-muebles", "como-restaurar-vigas-pergolas-madera-grisacea-sol", "como restaurar madera exterior grisacea", "Cómo Restaurar Vigas y Pérgolas de Madera Grisácea", "Cómo devolver el tono original a madera envejecida usando limpiador desagrisador oxálico antes de nutrir con lasur protector UV."],
  ["esmaltes-madera-metal-y-muebles", "como-pintar-electrodomesticos-nevera-esmalte-epoxi", "como pintar una nevera frigorifico", "Cómo Pintar una Nevera o Electrodoméstico con Acabado Liso", "Preparación de chapa lacada, retirada de juntas de goma, elección de esmalte epoxi o poliuretano y aplicación en capas ultrafinas."],
  ["esmaltes-madera-metal-y-muebles", "tecnica-pintar-con-spray-sin-chorretones-piel-naranja", "como pintar con spray sin gotas ni chorretones", "Cómo Pintar con Spray Sin Chorretones ni Piel de Naranja", "Distancia exacta (25 cm), temperatura del bote, pasadas cruzadas empezando fuera de la pieza y purgado invertido de la boquilla."],
  ["esmaltes-madera-metal-y-muebles", "como-tenir-madera-natural-conservando-veta-barniz", "como tenir madera natural antes de barnizar", "Cómo Teñir Madera Natural Conservando la Veta Vista", "Diferencia entre tinte al agua, al alcohol y al disolvente, cómo evitar manchas desiguales en pino y sellado posterior con barniz transparente."],
  ["esmaltes-madera-metal-y-muebles", "como-tratar-carcoma-activa-muebles-antes-pintar", "como quitar carcoma muebles antes de pintar", "Cómo Tratar la Carcoma Activa Antes de Masillar y Pintar", "Cómo distinguir agujeros viejos de plaga activa, inyección de insecticida, envoltura hermética y masillado final de orificios."],
  ["esmaltes-madera-metal-y-muebles", "como-pintar-banera-esmaltada-epoxi-curado", "como pintar una banera esmaltada", "Cómo Pintar una Bañera con Esmalte Epoxi Paso a Paso", "Desincrustado de cal, lijado al agua P400, mezcla exacta de catalizador y por qué respetar 48–72 h de curado antes de mojarla es decisivo."],
  ["esmaltes-madera-metal-y-muebles", "como-decapar-repintar-contraventanas-mallorquinas-lamas", "como pintar contraventanas mallorquinas madera", "Cómo Decapar y Pintar Mallorquinas y Contraventanas", "Trucos para lijar y pintar lamas estrechas sin crear puentes de pintura ni atascar el cierre, comparando paletina estrecha frente a pistola HVLP."],
  ["esmaltes-madera-metal-y-muebles", "que-aguarras-disolvente-universal-sintetico-usar", "diferencia aguarras disolvente universal sintetico", "Aguarrás, Disolvente Universal o Sintético: Cuál Usar", "Guía rápida para no estropear pintura ni herramientas: compatibilidad química para diluir esmaltes, lacas, goma laca, epoxi y limpiar brochas."],
  ["esmaltes-madera-metal-y-muebles", "como-reparar-golpes-esquinas-muebles-mdf-masilla", "como reparar esquinas rotas muebles mdf", "Cómo Reparar Golpes y Esquinas en Muebles de MDF o Madera", "Cuándo usar masilla de poliéster de dos componentes frente a pasta de madera y cómo sellar los cantos porosos del MDF antes de lacar."],

  // Cluster 4: pistolas-de-pintar-y-equipos-airless (18)
  ["pistolas-de-pintar-y-equipos-airless", "diferencia-pistola-hvlp-turbina-vs-sistema-airless", "diferencia pistola hvlp y airless", "Pistola HVLP vs Máquina Airless: Diferencias Clave", "Cómo funciona cada tecnología, qué tipo de pinturas admite sin diluir, nivel de niebla (overspray) y cuál compensa para reformas en casa."],
  ["pistolas-de-pintar-y-equipos-airless", "como-medir-viscosidad-pintura-copa-din-dilucion", "como medir viscosidad pintura copa din pistola", "Cómo Medir la Viscosidad con Copa DIN y Diluir Pintura", "Tabla de segundos de caída para pinturas plásticas, esmaltes y barnices, y regla del 5% en 5% para no aguar la cubrición."],
  ["pistolas-de-pintar-y-equipos-airless", "como-regular-abanico-caudal-pistola-electrica", "como regular abanico y caudal pistola pintar", "Cómo Regular Abanico y Caudal en una Pistola Eléctrica", "Posición horizontal, vertical y circular del cabezal, prueba en cartón previo y ajuste fino del gatillo para cero descuelgues."],
  ["pistolas-de-pintar-y-equipos-airless", "tecnica-solapamiento-50-movimiento-brazo-pistola", "como pintar paredes con pistola electrica tecnica", "Técnica Profesional para Pintar con Pistola Sin Rayas", "Movimiento de brazo paralelo (nunca muñequeo en arco), solapamiento del 50% y disparo fuera de los bordes para un acabado uniforme."],
  ["pistolas-de-pintar-y-equipos-airless", "como-limpiar-pistola-pintar-electrica-airless-sin-atascos", "como limpiar pistola de pintar electrica", "Cómo Limpiar una Pistola Eléctrica o Airless en 10 Minutos", "Protocolo inmediato tras terminar con agua o disolvente, limpieza de aguja y tobera, y qué error común destruye las juntas de goma."],
  ["pistolas-de-pintar-y-equipos-airless", "que-significan-numeros-boquillas-airless-515-517-311", "tabla numeros boquillas airless 515 517 311", "Significado de los Números de Boquillas Airless (Tabla)", "Cómo leer los 3 dígitos (ángulo de abanico en cm y orificio en milésimas de pulgada) para elegir la boquilla exacta para lacas, paredes o fachadas."],
  ["pistolas-de-pintar-y-equipos-airless", "por-que-pistola-pintar-escupe-gotas-gruesas-soluciones", "por que mi pistola de pintar escupe gotas", "Por Qué una Pistola Escupe Gotas Gruesas: 7 Soluciones", "Diagnóstico rápido en obra: pintura demasiado densa, aguja sucia, junta del depósito floja, tubo pescador girado o falta de presión."],
  ["pistolas-de-pintar-y-equipos-airless", "se-puede-usar-pintura-plastica-pistola-electrica-barata", "se puede usar pintura plastica en pistola electrica", "¿Sirve una Pistola Eléctrica Barata para Pintura Plástica?", "Límites reales de vatios (400 W vs 1.200 W), diámetros de boquilla mínimos (2,5 mm) y por qué las pinturas monocapa espesas atascan modelos básicos."],
  ["pistolas-de-pintar-y-equipos-airless", "como-encintar-proteger-habitacion-pistola-overspray", "como proteger habitacion pintar con pistola", "Cómo Proteger una Habitación del Overspray al Usar Pistola", "Estrategia de enmascarado completo en ventanas, suelos y marcos, ventilación controlada y trucos para minimizar la neblina flotante."],
  ["pistolas-de-pintar-y-equipos-airless", "presion-ideal-bares-psi-airless-eliminar-colas-abanico", "presion ideal maquina airless eliminar colas", "Presión Ideal en Airless y Cómo Eliminar las Colas del Abanico", "Cómo calibrar la rueda de presión desde abajo hacia arriba para lograr pulverización fina sin rayas gruesas en los bordes (tails)."],
  ["pistolas-de-pintar-y-equipos-airless", "cuando-hacer-back-rolling-rodillo-detras-airless", "que es back rolling pintar con airless", "Back-Rolling con Airless: Cuándo Pasar el Rodillo Detrás", "Por qué los pintores profesionales pasan un rodillo ligero justo tras rociar sobre pladur nuevo, ladrillo o fachadas porosas."],
  ["pistolas-de-pintar-y-equipos-airless", "como-colar-pintura-filtros-malla-antes-pistola", "como colar pintura para pistola electrica", "Cómo Colar la Pintura Antes de Llenar la Pistola", "Elección de micras (125–190 micras) en embudos de nylon o malla de cubo para evitar que un grumo pare tu trabajo a mitad de pared."],
  ["pistolas-de-pintar-y-equipos-airless", "compresor-aire-vs-turbina-electrica-hvlp-litros-minuto", "cuantos litros compresor para pintar con pistola", "Compresor de Aire vs Turbina HVLP: Litros/Minuto Reales", "Por qué un compresor doméstico de 24 L se queda sin aire a los 15 segundos y cuándo una turbina eléctrica autónoma es mejor inversión."],
  ["pistolas-de-pintar-y-equipos-airless", "como-guardar-invernar-maquina-airless-liquido-protector", "como guardar maquina airless mantenimiento bomba", "Cómo Invernar y Conservar una Máquina Airless Sin Averías", "Uso de líquido protector de bomba (Pump Armor), purgado anticongelante y cuidado de válvulas de bolas para que arranque tras meses guardada."],
  ["pistolas-de-pintar-y-equipos-airless", "como-pintar-techos-pistola-electrica-tubo-pescador", "como pintar techos con pistola electrica", "Cómo Pintar Techos con Pistola Sin Perder Succión", "Orientación correcta del tubo de aspiración curvo hacia atrás, depósitos ConstantFeed o lanzas extensibles para pintar sin salpicarte."],
  ["pistolas-de-pintar-y-equipos-airless", "cuanto-tiempo-ahorra-pintar-casa-pistola-vs-rodillo", "cuanto se tarda pintar casa pistola vs rodillo", "Tiempo Real de Obra: Pintar un Piso con Pistola vs Rodillo", "Desglose realista incluyendo horas de encintado, pulverización y limpieza para saber a partir de cuántos m² compensa sacar la pistola."],
  ["pistolas-de-pintar-y-equipos-airless", "como-lacar-muebles-puertas-pistola-hvlp-acabado-espejo", "como lacar puertas con pistola hvlp", "Cómo Lacar Puertas y Muebles con Pistola HVLP en Casa", "Caballetes horizontales vs secado vertical, dilución exacta del esmalte al agua, lijado P320 entre manos y control de polvo ambiental."],
  ["pistolas-de-pintar-y-equipos-airless", "que-pinturas-nunca-meter-pistola-hvlp-domestica", "que pinturas no usar en pistola electrica", "Qué Pinturas NUNCA Debes Meter en una Pistola HVLP", "Pinturas con árido, fibras de vidrio, caucho espeso, cal gruesa o silicato abrasivo: qué daña irreversiblemente el motor y las juntas."],

  // Cluster 5: rodillos-brochas-y-extensores (18)
  ["rodillos-brochas-y-extensores", "que-largo-pelo-rodillo-elegir-pared-lisa-gotele-fachada", "que largo de pelo de rodillo elegir", "Qué Largo de Pelo de Rodillo Elegir Según tu Pared", "Tabla exacta de milímetros (4 mm, 9–12 mm, 18 mm y 25 mm) para lacado, pladur liso, pared estándar, gotelé y fachadas rugosas."],
  ["rodillos-brochas-y-extensores", "diferencia-rodillo-microfibra-poliamida-lana-espuma-flocado", "tipos de rodillos de pintar y para que sirve cada uno", "Rodillo de Microfibra, Poliamida, Lana o Flocado: Guía", "Qué tejido carga más pintura, cuál salpica menos y cuál deja la superficie más lisa con pintura plástica, fachada o esmalte."],
  ["rodillos-brochas-y-extensores", "como-preparar-rodillo-nuevo-para-que-no-suelte-pelusa", "como evitar que rodillo nuevo suelte pelusa", "Cómo Preparar un Rodillo Nuevo para Cero Pelusas", "El truco profesional de la cinta de carrocero en espiral, pre-humedecido con agua y centrifugado antes de tocar la pintura."],
  ["rodillos-brochas-y-extensores", "tecnica-en-w-cruzado-rodillo-sin-salpicar-ni-costuras", "como pintar con rodillo tecnica en w", "Técnica en W con Rodillo: Carga y Reparto Sin Costuras", "Cómo escurrir en la rejilla sin saturar los bordes, repartir en franjas de 1 m² y peinar siempre en el mismo sentido al terminar."],
  ["rodillos-brochas-y-extensores", "como-recortar-esquinas-techos-a-pulso-brocha-angular", "como recortar pintura sin cinta brocha angular", "Cómo Recortar Esquinas y Techos a Pulso Sin Cinta", "Técnica de 'cutting in' con brocha angular de 2,5 pulgadas: carga del tercio inferior, presión de abanico y línea limpia en una pasada."],
  ["rodillos-brochas-y-extensores", "cerdas-sinteticas-nylon-poliester-vs-cerdas-naturales", "brochas cerdas sinteticas vs naturales pintura", "Brochas de Cerdas Sintéticas vs Naturales: Cuál Elegir", "Por qué las cerdas naturales absorben agua, se hinchan y dejan marcas con pinturas plásticas o esmaltes acrílicos modernos."],
  ["rodillos-brochas-y-extensores", "como-limpiar-conservar-brochas-rodillos-entre-manos", "como limpiar y guardar rodillos y brochas", "Cómo Limpiar y Guardar Brochas y Rodillos Entre Manos", "Truco hermético del film transparente para pausas de 24 h, peine limpiador de cerdas y recuperación de rodillos sin malgastar litros de agua."],
  ["rodillos-brochas-y-extensores", "como-usar-pertiga-telescopica-pintar-paredes-rapido", "como usar alargador rodillo pintar paredes", "Cómo Usar una Pértiga Telescópica y Pintar al Doble de Ritmo", "Postura ergonómica que salva lumbares y hombros, presión equilibrada de suelo a techo y por qué evita subir y bajar de la escalera."],
  ["rodillos-brochas-y-extensores", "por-que-patina-desliza-rodillo-en-pared-solucion", "por que patina el rodillo al pintar", "Por Qué el Rodillo Patina en Lugar de Girar y Solución", "Eje oxidado, exceso de pintura diluida o presión incorrecta en el mango: 4 ajustes inmediatos para que ruede con suavidad."],
  ["rodillos-brochas-y-extensores", "que-es-efecto-piel-naranja-rodillo-como-evitarlo", "como evitar efecto piel de naranja al pintar", "Efecto Piel de Naranja al Pintar: Causas y Solución", "Cómo controlar el stipple excesivo en paredes lisas y puertas eligiendo pelo corto de microfibra/velour y evitando repasar pintura semi-seca."],
  ["rodillos-brochas-y-extensores", "cuando-usar-paletina-plana-brocha-redonda-pincel-radiador", "tipos de brochas y paletinas para pintar", "Paletina, Brocha Redonda o Pincel Acodado: Cuándo Usar", "Guía visual de formatos y numeración de brochas para recortar molduras, rincones estrechos, barandillas y barnizado de madera."],
  ["rodillos-brochas-y-extensores", "funcionan-rodillos-con-deposito-y-recortadores-ruedas", "funcionan los rodillos con deposito opiniones", "¿Funcionan los Rodillos con Depósito y Recortadores?", "Análisis objetivo de ventajas, fallos habituales en esquinas y en qué tipo de paredes sí aceleran el trabajo."],
  ["rodillos-brochas-y-extensores", "como-evitar-efecto-marco-hatbanding-brocha-y-rodillo", "efecto marco pintura bordes distintos al centro", "Cómo Evitar el Efecto Marco (Hatbanding) en Paredes", "Por qué la franja recortada con brocha brilla o cubre distinto al centro con rodillo y cómo acercar el rodillo en húmedo."],
  ["rodillos-brochas-y-extensores", "como-pintar-detras-radiadores-tuberias-huecos-estrechos", "como pintar detras de un radiador sin quitarlo", "Cómo Pintar Detrás de Radiadores y Tuberías Sin Desmontar", "Uso de mini rodillo largo ('pata de conejo'), cartón protector tras el radiador y orden de ejecución para no manchar los laterales."],
  ["rodillos-brochas-y-extensores", "como-organizar-cubeta-rejilla-regla-tercio-brocha", "como cargar bien rodillo y brocha sin gotear", "Cómo Cargar la Cubeta, el Rodillo y la Brocha Sin Gotear", "La regla del tercio de cerda en brochas, nivel óptimo de pintura en cubeta de 16 L y por qué no debes golpear el borde del cubo."],
  ["rodillos-brochas-y-extensores", "cuantos-usos-dura-rodillo-profesional-vs-economico", "cuanto dura un rodillo de pintar reutilizable", "Cuántos Usos Aguanta un Rodillo Profesional vs Barato", "Coste real por metro cuadrado pintado, señales de fibras apelmazadas y cuándo conviene lavar frente a estrenar funda."],
  ["rodillos-brochas-y-extensores", "como-pintar-techos-altos-doble-altura-caja-escalera", "como pintar techos muy altos caja escalera", "Cómo Pintar Techos Altos y Cajas de Escalera con Seguridad", "Combinación de pértiga telescópica rígida, adaptador articulado para brocha y plataforma niveladora sin asumir posturas peligrosas."],
  ["rodillos-brochas-y-extensores", "como-evitar-salpicaduras-microscopicas-al-pintar-techos", "como pintar techos sin salpicar gotas", "Cómo Pintar Techos Sin Llenarte de Salpicaduras Microscópicas", "Velocidad lenta de giro del rodillo, tejido antigoteo de hilo continuo y consistencia adecuada para mantener limpio suelo y cara."],

  // Cluster 6: lijadoras-decapadores-y-preparacion (20)
  ["lijadoras-decapadores-y-preparacion", "como-quitar-gotele-temple-en-humedo-vs-gotele-plastico", "como quitar gotele paso a paso temple plastico", "Cómo Quitar el Gotelé: Raspar en Húmedo vs Cubrir", "Prueba del agua para saber si tu gotelé es al temple o plástico, materiales exactos, kilos de masilla por m² y proceso de alisado."],
  ["lijadoras-decapadores-y-preparacion", "guia-granos-de-lija-para-pintar-p40-p400", "tabla granos de lija para madera yeso pintura", "Guía de Granos de Lija para Pintar (P40 a P400)", "Tabla completa del grano exacto para decapar, alisar masilla, preparar puertas de madera, matizar barniz y lijar entre capas de esmalte."],
  ["lijadoras-decapadores-y-preparacion", "como-reparar-agujeros-tacos-grietas-pared-sin-hundir", "como tapar agujeros tacos y grietas pared", "Cómo Reparar Agujeros de Tacos y Grietas Sin Que Se Hundan", "Retirada limpia del taco plástico, humedecido del polvo interior, rellenado en dos tiempos y lijado rasante invisible."],
  ["lijadoras-decapadores-y-preparacion", "masilla-en-polvo-vs-masilla-al-uso-lista-en-bote", "masilla en polvo vs pasta lista al uso", "Masilla en Polvo vs Masilla al Uso: Ventajas y Usos", "Diferencias en dureza final, merma al secar, precio por kilo y tiempo de fraguado para elegir entre reparación puntual o alisado completo."],
  ["lijadoras-decapadores-y-preparacion", "como-conectar-lijadora-jirafa-aspirador-sin-polvo", "como lijar paredes sin polvo lijadora jirafa", "Cómo Lijar Paredes con Jirafa y Aspirador (95% Menos Polvo)", "Por qué un aspirador doméstico sin bolsa HEPA se quema con polvo de yeso, uso de separador ciclónico y discos de malla."],
  ["lijadoras-decapadores-y-preparacion", "como-reparar-juntas-despegadas-bollos-pladur-drywall", "como reparar juntas y golpes pladur drywall", "Cómo Reparar Juntas, Tornillos y Golpes en Pladur", "Cinta de papel microperforada frente a malla de fibra, ensanchado progresivo de manos con espátula de 30 cm y nivel de acabado Q3/Q4."],
  ["lijadoras-decapadores-y-preparacion", "como-alisar-pared-entera-llana-espatula-ancha", "como alisar una pared con llana o espatula ancha", "Cómo Alisar una Pared Entera con Cuchilla o Llana Inox", "Consistencia cremosa ideal de la pasta, ángulo de 30° en tendido cruzado y cómo evitar rebarbas gruesas que luego cuestan horas de lija."],
  ["lijadoras-decapadores-y-preparacion", "cuando-decapar-calor-vs-quimico-gel-vs-lijar", "decapar pintura con calor o decapante quimico", "Decapar con Aire Caliente, Gel Químico o Lijar: Cuál Elegir", "Cuándo merece la pena llegar a la madera virgen, tiempos reales por puerta y qué método protege mejor molduras talladas."],
  ["lijadoras-decapadores-y-preparacion", "precauciones-pintura-antigua-antes-1980-plomo", "como saber si pintura antigua tiene plomo precauciones", "Pintura Antigua Anterior a 1980: Precauciones con el Plomo", "Por qué jamás debes lijar en seco ni superar 450 °C al decapar carpintería antigua, kits de test rápido y encapsulado seguro."],
  ["lijadoras-decapadores-y-preparacion", "como-limpiar-paredes-cocina-grasa-tsp-antes-pintar", "como desengrasar paredes cocina antes de pintar", "Cómo Desengrasar Paredes de Cocina Antes de Pintar", "Uso de fosfato trisódico (TSP) o desengrasante alcalino, aclarado obligatorio con agua limpia y prueba de la gota de agua."],
  ["lijadoras-decapadores-y-preparacion", "lijadora-orbital-vs-excentrica-vs-delta-muebles", "lijadora orbital vs excentrica vs delta", "Lijadora Orbital, Excéntrica o Delta: Cuál Usar en Muebles", "Velocidad de desbaste, marcas circulares en madera vista y qué herramienta cubre mejor tableros amplios, puertas y esquinas."],
  ["lijadoras-decapadores-y-preparacion", "por-que-se-emboza-papel-lija-pintura-acrilica", "por que se tapa la lija con pintura solucion", "Por Qué Se Emboza la Lija con Pintura Acrílica y Solución", "Efecto del calor por fricción sobre resinas termoplásticas, lijado a baja velocidad, bloques limpiadores de caucho y malla abierta."],
  ["lijadoras-decapadores-y-preparacion", "como-reparar-esquinas-pared-rotas-guardavivos", "como reparar esquina pared rota cantonera", "Cómo Reparar Esquinas de Pared Rotas con Guardavivos", "Colocación a plomo de perfil metálico o PVC con masilla de agarre y difuminado lateral de 25 cm para una arista indestructible."],
  ["lijadoras-decapadores-y-preparacion", "como-preparar-hormigon-mortero-nuevo-28-dias-ph", "cuanto esperar para pintar cemento mortero nuevo", "Cómo Preparar Cemento y Mortero Nuevo (Regla de 28 Días)", "Por qué la alcalinidad elevada (pH > 10) saponifica y quema la pintura fresca, y cuándo aplicar imprimación resistente a álcalis."],
  ["lijadoras-decapadores-y-preparacion", "como-lijar-entre-manos-esmalte-barniz-tacto-sedoso", "como lijar entre capas de barniz o esmalte", "Cómo Lijar Suavemente Entre Capas para un Tacto Sedoso", "Qué es el repelo de la madera con productos al agua y cómo pasar lija P320–P400 a mano sin comerse las aristas."],
  ["lijadoras-decapadores-y-preparacion", "como-quitar-silicona-vieja-marcos-antes-pintar", "por que no agarra pintura sobre silicona solucion", "Por Qué la Pintura No Agarra Sobre Silicona y Cómo Quitarla", "Retirada mecánica y con eliminador de silicona, limpieza del rastro aceitoso y sustitución por sellador acrílico o polímero MS pintable."],
  ["lijadoras-decapadores-y-preparacion", "como-quitar-papel-pintado-antiguo-sin-picar-pared", "como quitar papel pintado viejo facilmente", "Cómo Quitar Papel Pintado Rebelde Sin Picar el Yeso", "Uso de rodillo perforador, agua tibia con quitapapeles o vaporizador y limpieza de restos de cola antes de imprimar."],
  ["lijadoras-decapadores-y-preparacion", "como-eliminar-polvo-fino-tras-lijar-antes-imprimar", "como quitar polvo pared despues de lijar", "Cómo Eliminar el Polvo Microscópico Tras Lijar Paredes", "Por qué el polvo de masilla provoca desconchones meses después y comparación entre aspirado con cepillo, microfibra húmeda y tack cloth."],
  ["lijadoras-decapadores-y-preparacion", "como-sanear-techo-bano-escamado-vapor-ducha", "como reparar techo bano descascarillado vapor", "Cómo Sanear un Techo de Baño Escamado por el Vapor", "Raspado hasta soporte firme, masilla resistente a humedad, imprimación penetrante y acabado antimoho transpirable."],
  ["lijadoras-decapadores-y-preparacion", "como-detectar-imperfecciones-pared-foco-luz-rasante", "truco luz rasante detectar fallos pared alisar", "Truco del Foco de Luz Rasante Antes de Dar Color", "Cómo colocan los pintores profesionales una lámpara LED paralela al muro para marcar con lápiz cada defecto antes de lijar y pintar."],

  // Cluster 7: cintas-proteccion-y-seguridad (19)
  ["cintas-proteccion-y-seguridad", "cuando-retirar-cinta-carrocero-humeda-o-seca-angulo", "cuando quitar cinta carrocero humeda o seca", "Cuándo Retirar la Cinta de Carrocero: ¿Húmeda o Seca?", "El momento exacto según el tipo de pintura, extracción lenta a 45° y uso de cúter limpio cuando la película ya curó para no arrancar bordes."],
  ["cintas-proteccion-y-seguridad", "por-que-se-cuela-pintura-debajo-cinta-truco-sellado", "como evitar que se cuele pintura debajo cinta", "Cómo Evitar que Se Cuele Pintura Debajo de la Cinta", "El truco profesional del sellado previo con el color base (o sellador transparente) para conseguir cortes de navaja incluso en gotelé."],
  ["cintas-proteccion-y-seguridad", "diferencia-cinta-crepe-normal-washi-japones-paintblock", "diferencia cinta carrocero crepe washi paintblock", "Cinta Crepé, Washi Japonés o PaintBlock: Diferencias", "Por qué la cinta crepé blanca barata deja bordes dentados y pegamento, y cuándo se amortiza el papel de arroz washi en 5 minutos."],
  ["cintas-proteccion-y-seguridad", "que-filtro-mascarilla-necesitas-pintar-p2-a1p2-a2p3", "que filtro mascarilla usar para pintar", "Qué Filtro de Mascarilla Necesitas para Pintar (P2 vs A2P3)", "Guía de códigos de color europeos (marrón A para vapores orgánicos, blanco P para niebla y polvo) según si usas pintura al agua, spray o epoxi."],
  ["cintas-proteccion-y-seguridad", "por-que-plastico-fino-resbala-suelo-fieltro-carton", "que poner en el suelo para pintar sin resbalar", "Por Qué Nunca Poner Plástico Fino en el Suelo al Pintar", "Peligro de resbalones y huellas de pintura húmeda frente a la seguridad del fieltro absorbente con base impermeable o cartón ondulado."],
  ["cintas-proteccion-y-seguridad", "como-encintar-marcos-enchufes-rodapies-rapido", "como encintar habitacion para pintar rapido", "Cómo Encintar Marcos, Enchufes y Rodapiés en la Mitad de Tiempo", "Por qué desmontar los embellecedores de enchufes en 3 minutos queda mejor que encintarlos y orden lógico de enmascarado."],
  ["cintas-proteccion-y-seguridad", "cuantos-dias-dejar-puesta-cinta-carrocero-sin-residuo", "cuantos dias puede estar puesta cinta carrocero", "Cuántos Días Puedes Dejar Puesta Cada Cinta de Pintor", "Tabla de resistencia UV y tiempo máximo de permanencia (24 h, 14 días, 60 días y 6 meses) antes de que el sol cristalice el adhesivo."],
  ["cintas-proteccion-y-seguridad", "como-quitar-pegamento-seco-cinta-carrocero-vieja", "como quitar pegamento seco cinta carrocero", "Cómo Quitar Adhesivo Seco de Cinta de Carrocero Vieja", "Métodos seguros según superficie (aluminio, PVC, cristal o madera barnizada) con secador, aceite cítrico o alcohol isopropílico sin rayar."],
  ["cintas-proteccion-y-seguridad", "cuanto-tiempo-ventilar-habitacion-recien-pintada-dormir", "cuanto esperar para dormir habitacion recien pintada", "Cuándo Se Puede Dormir en una Habitación Recién Pintada", "Tiempos recomendados de ventilación cruzada para pinturas acrílicas al agua, COV cero y esmaltes al disolvente (bebés, embarazadas y mascotas)."],
  ["cintas-proteccion-y-seguridad", "que-significan-etiquetas-cov-voc-certificacion-a-plus", "que es cov voc en pinturas etiqueta a+", "Qué Significan COV / VOC y Etiqueta A+ en Pinturas", "Límites legales en gramos por litro (g/L), impacto real en la calidad del aire interior y cómo leer la ficha de seguridad en Amazon."],
  ["cintas-proteccion-y-seguridad", "como-proteger-bisagras-manillas-gomas-ventanas-pintar", "como proteger bisagras manillas puertas al pintar", "Cómo Proteger Bisagras, Manillas y Gomas al Pintar Puertas", "Trucos rápidos con papel de aluminio moldeable, cinta washi o fina película de vaselina para evitar manchas rebeldes en herrajes."],
  ["cintas-proteccion-y-seguridad", "como-cubrir-lamparas-techo-muebles-grandes-sala", "como tapar muebles y lamparas para pintar", "Cómo Cubrir Lámparas, Ventiladores y Muebles Grandes", "Cómo agrupar muebles al centro de la estancia, bajar florones de lámparas y envolver sofás para trabajar cómodo alrededor."],
  ["cintas-proteccion-y-seguridad", "que-guantes-elegir-pintar-decapar-nitrilo-neopreno", "que guantes usar para pintar y disolventes", "Qué Guantes Elegir para Pintar y Usar Disolventes", "Nitrilo sin polvo para pinturas al agua frente a neopreno o butilo grueso resistente a acetona, aguarrás y decapantes químicos."],
  ["cintas-proteccion-y-seguridad", "como-quitar-manchas-pintura-seca-parquet-gres-ropa", "como quitar manchas pintura seca suelo ropa", "Cómo Quitar Manchas de Pintura Seca en Suelo, Cristal y Ropa", "Soluciones específicas para pintura plástica y esmalte en tarima de madera, gres porcelánico, ventanas y tapicería sin dañar el brillo."],
  ["cintas-proteccion-y-seguridad", "riesgo-combustion-espontanea-trapos-aceite-linaza-teca", "trapos aceite linaza combustion espontanea como tirar", "Trapos con Aceite de Linaza o Teca: Riesgo de Incendio", "Por qué los aceites secantes oxidan y generan calor si se amontonan en una bolsa, y cómo secarlos extendidos o sumergirlos en agua."],
  ["cintas-proteccion-y-seguridad", "como-proteger-cesped-plantas-pavimento-pintar-fachada", "como proteger plantas y suelo exterior al pintar", "Cómo Proteger Césped, Plantas y Suelo al Pintar Fachadas", "Uso de lonas transpirables en plantas (nunca plástico al sol) y bordes con peso contra el viento para evitar gotas en adoquines."],
  ["cintas-proteccion-y-seguridad", "como-hacer-lineas-dos-colores-geometricas-paredes", "como pintar lineas rectas dos colores pared", "Cómo Pintar Líneas Rectas y Formas Geométricas en Pared", "Trazado con nivel láser, elección de cinta washi, orden de colores claros a oscuros y sellado de borde para un resultado de revista."],
  ["cintas-proteccion-y-seguridad", "gafas-panoramicas-estancas-lijar-techos-pistola", "que gafas proteccion usar lijar techos pintar", "Gafas Estancas vs Abiertas al Lijar Techos y Usar Pistola", "Por qué las gafas abiertas dejan caer polvo fino de yeso y gotas al mirar hacia arriba, y tratamiento antivaho compatible con mascarilla."],
  ["cintas-proteccion-y-seguridad", "cuando-cambiar-filtros-carbon-activo-mascarilla-pintor", "cuando cambiar filtros mascarilla pintura", "Cuándo Cambiar los Cartuchos de tu Mascarilla de Pintor", "Regla de saturación olfativa, vida útil real en horas de uso y por qué guardarlos en bolsa hermética alarga su eficacia semanas."],

  // Cluster 8: medidores-escaleras-y-calculo (18)
  ["medidores-escaleras-y-calculo", "como-calcular-metros-cuadrados-paredes-techo-descontando-huecos", "como calcular metros cuadrados paredes para pintar", "Cómo Calcular m² de Paredes y Techo Descontando Huecos", "Fórmula maestra paso a paso con ejemplo real de habitación, descuento exacto de puertas/ventanas y cuándo NO descontar huecos pequeños."],
  ["medidores-escaleras-y-calculo", "cuantos-litros-pintura-piso-departamento-60-80-100-m2", "cuantos litros pintura piso 60 80 100 m2", "Cuántos Litros de Pintura Lleva un Piso de 60, 80 y 100 m²", "Tabla real de conversión de metros de planta a metros pintables de paredes y techos en viviendas estándar de España y Latinoamérica."],
  ["medidores-escaleras-y-calculo", "equivalencia-galones-cuartos-litros-cubetas-espana-latam", "cuantos litros tiene un galon cubeta pintura", "Equivalencia Litros, Galones y Cubetas (España y Latam)", "Guía definitiva para convertir botes de 4 L y 15 L a galones de 3,785 L, cuartos y cubetas de 19 L sin equivocarte al comprar."],
  ["medidores-escaleras-y-calculo", "cuantos-metros-rinde-1-litro-1-galon-segun-superficie", "cuantos metros rinde un litro galon pintura", "Cuántos m² Rinde 1 Litro y 1 Galón Según la Superficie", "Tabla realista de rendimiento por mano en pared lisa, pladur nuevo, yeso, gotelé, ladrillo visto, madera, metal y terrazas."],
  ["medidores-escaleras-y-calculo", "cuanta-pintura-mas-gasta-pistola-electrica-airless-vs-rodillo", "cuanta pintura gasta pistola vs rodillo", "Cuánta Pintura Más Gasta una Pistola o Airless vs Rodillo", "Cálculo exacto de merma por neblina y purga de manguera (+18% HVLP y +25% Airless) para no quedarte corto a mitad de reforma."],
  ["medidores-escaleras-y-calculo", "cuanta-pintura-absorbe-pared-gotele-estuco-rugoso", "cuanta pintura absorbe pared con gotele", "Cuánta Pintura Absorbe una Pared con Gotelé o Estuco", "Por qué el relieve aumenta el área real entre un 35% y un 50% y cómo ajustar tus botes o galones en la calculadora."],
  ["medidores-escaleras-y-calculo", "cuantos-litros-pasar-color-oscuro-a-blanco", "cuantas manos pintura pasar color oscuro a blanco", "Cuántos Litros Necesitas para Pasar de Color Oscuro a Blanco", "Por qué 4 manos de blanco directo salen más caras que dar 1 mano de imprimación gris perla + 2 manos de blanco cubriente."],
  ["medidores-escaleras-y-calculo", "presupuesto-pintar-casa-tu-mismo-vs-pintor-profesional", "cuanto cuesta pintar un piso tu mismo vs pintor", "Presupuesto Real: Pintar Tú Mismo vs Contratar Pintor", "Desglose completo de costes por m² en pintura, imprimación, protecciones, alquiler/compra de herramientas y horas de trabajo en España y Latam."],
  ["medidores-escaleras-y-calculo", "cuanta-pintura-necesito-puertas-madera-marcos-rodapies", "cuanta pintura necesito para pintar una puerta", "Cuánta Pintura Lleva Cada Puerta, Marco y Rodapié", "Cálculo exacto por hoja de puerta (dos caras + cantos + marco ≈ 4,2 m²) y metros lineales de zócalo para comprar el esmalte justo."],
  ["medidores-escaleras-y-calculo", "cuanta-pintura-imprimacion-fachada-exterior-100-200-m2", "cuanta pintura necesito para fachada exterior", "Cuánta Pintura e Imprimación Lleva una Fachada Exterior", "Fórmula para muros revocados, ladrillo o monocapa rugoso, cálculo de fijador al 20% y reserva para salientes y cornisas."],
  ["medidores-escaleras-y-calculo", "cuantos-rollos-cinta-carrocero-plastico-comprar-casa", "cuantos rollos cinta carrocero necesito", "Cuántos Rollos de Cinta y Cubretodo Comprar por Habitación", "Regla rápida por perímetro de rodapiés, marcos de puertas y ventanas (rollos de 45–50 m) para no quedarte sin cinta el domingo."],
  ["medidores-escaleras-y-calculo", "como-medir-humedad-residual-pared-porcentaje-pintar", "porcentaje humedad maximo pared para pintar", "Porcentaje Máximo de Humedad en Pared Antes de Pintar", "Umbrales seguros en yeso, mortero y madera medidos con higrómetro de agujas o pinless para garantizar adherencia sin ampollas."],
  ["medidores-escaleras-y-calculo", "como-usar-medidor-laser-modo-area-paredes-pintura", "como medir paredes con medidor laser pintar", "Cómo Usar el Modo Área de Paredes en un Medidor Láser", "Paso a paso para medir altura una sola vez, sumar todas las longitudes en 2 minutos y trasladar los m² exactos a tu presupuesto."],
  ["medidores-escaleras-y-calculo", "como-colocar-escalera-segura-huecos-techos-altos", "como colocar escalera segura para pintar", "Cómo Colocar una Escalera Segura para Pintar en Altura", "Regla de inclinación 4:1, bloqueo de separadores, uso de ganchos para cubeta y cómo evitar los 3 accidentes domésticos más frecuentes."],
  ["medidores-escaleras-y-calculo", "cuantos-litros-son-15-kilos-pintura-densidad-kg-l", "cuantos litros son 15 kilos de pintura", "Cuántos Litros Son 4 kg, 15 kg o 25 kg de Pintura (Densidad)", "Conversión exacta según la densidad media (1,35–1,65 kg/L) cuando el fabricante vende pintura plástica o fachadas en kilos y no en litros."],
  ["medidores-escaleras-y-calculo", "cuanto-dura-bote-pintura-abierto-como-saber-podrida", "cuanto dura pintura guardada como saber si sirve", "Cuánto Dura un Bote de Pintura Guardado y Cuándo Tirarlo", "Señales claras de pintura en buen estado (separación normal de agua) frente a pintura estropeada por bacterias, heladas o grumos irreversibles."],
  ["medidores-escaleras-y-calculo", "como-conservar-pintura-sobrante-sin-nata-reciclar", "como guardar pintura sobrante sin que se seque", "Cómo Conservar Pintura Sobrante Sin Nata y Dónde Reciclar", "Truco del tarro de cristal al ras, almacenamiento invertido sellado y gestión ecológica de restos en punto limpio sin contaminar desagües."],
  ["medidores-escaleras-y-calculo", "temperatura-humedad-ambiental-ideal-para-pintar", "temperatura ideal y humedad para pintar paredes", "Temperatura y Humedad Ambiental Ideales para Pintar", "Por qué pintar por debajo de 8 °C, por encima de 32 °C o con > 80% de humedad relativa arruina el curado de pinturas al agua y fachadas."],
];

// Sanity check source counts
if (TRANSACTIONAL_RAW.length !== 150) {
  throw new Error(`Expected 150 transactional items, got ${TRANSACTIONAL_RAW.length}`);
}
if (INFORMATIONAL_RAW.length !== 150) {
  throw new Error(`Expected 150 informational items, got ${INFORMATIONAL_RAW.length}`);
}

// Helper to add days to YYYY-MM-DD
function addDays(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Build normalized objects
const transItems = TRANSACTIONAL_RAW.map(([subtype, cluster, slug, kw, title, meta, models]) => {
  const requiresImage = Boolean(PHOTO_BRIEFS[slug]);
  return {
    type: "transactional",
    transactionalSubtype: subtype,
    cluster,
    slug,
    primaryKeyword: kw,
    secondaryKeywords: [
      `${kw} amazon`,
      `${kw} opiniones`,
      `comparativa ${kw}`,
      `guia ${cluster.replace(/-/g, " ")}`,
    ],
    searchIntentSummary: `Intención comercial (${subtype}) para ${kw} comparando modelos reales disponibles en Amazon España y USA/Latam.`,
    title,
    metaDescription: meta,
    amazonBrandsModels: models,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage,
    uniqueVisualBrief: requiresImage ? PHOTO_BRIEFS[slug] : null,
    seoStatus: "vault",
    releaseAt: "",
    status: "pending",
  };
});

const infoItems = INFORMATIONAL_RAW.map(([cluster, slug, kw, title, meta]) => ({
  type: "informational",
  transactionalSubtype: null,
  cluster,
  slug,
  primaryKeyword: kw,
  secondaryKeywords: [
    `${kw} paso a paso`,
    `${kw} guia practica`,
    `consejos ${cluster.replace(/-/g, " ")}`,
  ],
  searchIntentSummary: `Intención informativa/técnica para responder ${kw} con datos reales de obra y enlace contextual a producto Amazon.`,
  title,
  metaDescription: meta,
  amazonBrandsModels: [],
  targetWords: "900-1300",
  minWords: 850,
  requiresImage: false,
  uniqueVisualBrief: null,
  seoStatus: "vault",
  releaseAt: "",
  status: "pending",
}));

// ============================================================================
// DAY-1 SELECTION (60 items = 20% of 300: 32 transactional incl. ALL 20 photo + 28 informational)
// Target Day-1 per cluster: 7 or 8 items (total = 60: 4 clusters with 8, 4 clusters with 7)
// ============================================================================
const day1Set = new Set();

// 1) All 20 photo transactional items MUST be Day-1 indexed
for (const t of transItems) {
  if (t.requiresImage) {
    t.seoStatus = "indexed";
    t.releaseAt = LAUNCH_DATE;
    day1Set.add(t.slug);
  }
}

// 2) Add 12 more key Day-1 transactional items (prioritizing remaining top-ranking & flagship single-product across clusters with fewer photo items)
const day1TransTargetByCluster = {
  "pinturas-interior-y-exterior": 4, // already has 3 photo -> +1
  "humedades-imprimaciones-e-impermeabilizantes": 4, // already has 3 photo -> +1
  "esmaltes-madera-metal-y-muebles": 4, // already has 2 photo -> +2
  "pistolas-de-pintar-y-equipos-airless": 5, // already has 5 photo -> +0
  "rodillos-brochas-y-extensores": 4, // already has 2 photo -> +2
  "lijadoras-decapadores-y-preparacion": 4, // already has 2 photo -> +2
  "cintas-proteccion-y-seguridad": 4, // already has 2 photo -> +2
  "medidores-escaleras-y-calculo": 3, // already has 1 photo -> +2
}; // sum = 32 transactional Day-1

const clusterTransDay1Count = Object.fromEntries(CLUSTERS.map((c) => [c, 0]));
for (const t of transItems) {
  if (t.seoStatus === "indexed") clusterTransDay1Count[t.cluster]++;
}

for (const c of CLUSTERS) {
  const needed = day1TransTargetByCluster[c] - clusterTransDay1Count[c];
  if (needed <= 0) continue;
  const candidates = transItems
    .filter((t) => t.cluster === c && t.seoStatus !== "indexed")
    .sort((a, b) => {
      const rank = { "single-product": 0, "top-ranking": 1, "vs-comparison": 2, brand: 3, "product-type": 4 };
      return rank[a.transactionalSubtype] - rank[b.transactionalSubtype];
    });
  for (const cand of candidates.slice(0, needed)) {
    cand.seoStatus = "indexed";
    cand.releaseAt = LAUNCH_DATE;
    day1Set.add(cand.slug);
    clusterTransDay1Count[c]++;
  }
}

// 3) Add 28 Day-1 informational items so each cluster has 7 or 8 total Day-1 articles (total = 60)
const day1InfoTargetByCluster = {
  "pinturas-interior-y-exterior": 4, // 4+4=8
  "humedades-imprimaciones-e-impermeabilizantes": 4, // 4+4=8
  "esmaltes-madera-metal-y-muebles": 3, // 4+3=7
  "pistolas-de-pintar-y-equipos-airless": 3, // 5+3=8
  "rodillos-brochas-y-extensores": 3, // 4+3=7
  "lijadoras-decapadores-y-preparacion": 3, // 4+3=7
  "cintas-proteccion-y-seguridad": 3, // 4+3=7
  "medidores-escaleras-y-calculo": 5, // 3+5=8 (core calculation guides active Day 1!)
}; // sum = 28 informational Day-1 -> 32 + 28 = 60 total Day-1

for (const c of CLUSTERS) {
  const needed = day1InfoTargetByCluster[c];
  const candidates = infoItems.filter((i) => i.cluster === c);
  for (const cand of candidates.slice(0, needed)) {
    cand.seoStatus = "indexed";
    cand.releaseAt = LAUNCH_DATE;
    day1Set.add(cand.slug);
  }
}

// ============================================================================
// VAULT ROUND-ROBIN SCHEDULING (240 items -> 2/day over 120 consecutive days: 2026-12-19 .. 2027-04-17)
// Guarantees 0 same-cluster+type collisions and minimal cluster overlap per day!
// ============================================================================
const vaultTrans = transItems.filter((x) => x.seoStatus === "vault"); // 118
const vaultInfo = infoItems.filter((x) => x.seoStatus === "vault"); // 122

function roundRobinByCluster(items, clusterOrder) {
  const queues = new Map(clusterOrder.map((c) => [c, items.filter((it) => it.cluster === c)]));
  const out = [];
  let added = true;
  while (added) {
    added = false;
    for (const c of clusterOrder) {
      const q = queues.get(c);
      if (q && q.length > 0) {
        out.push(q.shift());
        added = true;
      }
    }
  }
  return out;
}

const orderedVaultTrans = roundRobinByCluster(vaultTrans, CLUSTERS);
// Offset informational cluster order by 4 so daily pairs (trans[d], info[d]) are ALWAYS in different clusters!
const offsetClusters = [...CLUSTERS.slice(4), ...CLUSTERS.slice(0, 4)];
const orderedVaultInfo = roundRobinByCluster(vaultInfo, offsetClusters);

// Pair 118 days with (1 trans + 1 info), and remaining 2 days with (2 info from different clusters)
const days = [];
for (let d = 0; d < 120; d++) {
  const dt = addDays(LAUNCH_DATE, d + 1);
  if (d < orderedVaultTrans.length) {
    days.push({ date: dt, items: [orderedVaultTrans[d], orderedVaultInfo[d]] });
  } else {
    const idx = orderedVaultTrans.length + (d - orderedVaultTrans.length) * 2;
    days.push({ date: dt, items: [orderedVaultInfo[idx], orderedVaultInfo[idx + 1]] });
  }
}

// Fix any accidental same-cluster daily collision by swapping with a nearby day
for (let i = 0; i < days.length; i++) {
  const pair = days[i].items;
  if (pair.length === 2 && pair[0].cluster === pair[1].cluster) {
    for (let j = i + 1; j < days.length; j++) {
      const other = days[j].items;
      if (other[1].cluster !== pair[0].cluster && pair[1].cluster !== other[0].cluster) {
        const tmp = pair[1];
        pair[1] = other[1];
        other[1] = tmp;
        break;
      }
    }
  }
}

for (const day of days) {
  for (const it of day.items) {
    it.releaseAt = day.date;
  }
}

// Order final plan:
// 1. All 20 Day-1 photo transactional items first (IDs 1..20)
// 2. Remaining 40 Day-1 indexed items (IDs 21..60)
// 3. All 240 vault items in exact chronological releaseAt order (IDs 61..300)
const day1Photos = transItems.filter((x) => x.requiresImage);
const day1OtherTrans = transItems.filter((x) => x.seoStatus === "indexed" && !x.requiresImage);
const day1Infos = infoItems.filter((x) => x.seoStatus === "indexed");
const allVaultOrdered = days.flatMap((d) => d.items);

const allItems = [...day1Photos, ...day1OtherTrans, ...day1Infos, ...allVaultOrdered];

// Assign IDs and chronological relatedClusterSlugs (strictly releaseAt <= own.releaseAt)
allItems.forEach((it, idx) => {
  it.id = idx + 1;
});

for (const it of allItems) {
  const eligibleSameCluster = allItems.filter(
    (cand) =>
      cand.slug !== it.slug &&
      cand.cluster === it.cluster &&
      cand.releaseAt <= it.releaseAt
  );
  // Prioritize complementary type + Day-1 pillars + recent published siblings
  const preferred = eligibleSameCluster.sort((a, b) => {
    const aComp = a.type !== it.type ? 0 : 1;
    const bComp = b.type !== it.type ? 0 : 1;
    if (aComp !== bComp) return aComp - bComp;
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.id - b.id;
  });

  const rels = preferred.slice(0, 4).map((x) => x.slug);
  // Ensure at least 3 links even if cluster had fewer (won't happen since >=7 Day-1 per cluster)
  if (rels.length < 3) {
    const fallback = allItems
      .filter((c) => c.slug !== it.slug && c.releaseAt <= it.releaseAt && !rels.includes(c.slug))
      .slice(0, 3 - rels.length)
      .map((x) => x.slug);
    rels.push(...fallback);
  }
  it.relatedClusterSlugs = rels;
}

// Write compact 1-line-per-object data/seo-plan.json
const outDir = path.join(process.cwd(), "data");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "seo-plan.json");
const lines = [
  "[",
  ...allItems.map((it, i) => `  ${JSON.stringify(it)}${i < allItems.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(outPath, lines.join("\n") + "\n", "utf8");

console.log(`Generated ${outPath} with ${allItems.length} items.`);
