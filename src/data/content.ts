export interface MediaSlot {
  id: string;
  label: string;
  sublabel: string;
  aspectRatio: string;
  videoUrl: string | null;
  imageUrl: string | null;
}

export interface ManifestoSegment {
  text: string;
  accent?: boolean;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export interface RadialPillItem {
  id: string;
  label: string;
  side: "left" | "right";
}

export interface RichTextSegment {
  text: string;
  bold?: boolean;
}

export type ObjectiveIconKind =
  | "identity"
  | "capture"
  | "loyalty"
  | "production"
  | "growth";

export interface StrategicObjective {
  id: string;
  title: string;
  description: string;
  iconKind: ObjectiveIconKind;
}

export interface RealizedVideoItem {
  id: string;
  reelCode: string;
  src: string;
  marca: string;
  rubro: string;
}

export interface FormationItem {
  id: string;
  periodTag: string;
  title: string;
  institution: string;
  description: string;
}

export interface WebSolutionItem {
  id: string;
  title: string;
  description: string;
  iconName: "Globe" | "Rocket" | "LayoutGrid" | "Briefcase" | "Code2";
}

export interface AdditionalServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: "Film" | "Scissors" | "Camera";
}

export type PlanCategoryKey =
  | "enfoque-audiovisual"
  | "planes-integrales"
  | "plan-distancia";

export interface PlanDeliverable {
  boldPrefix?: string;
  text: string;
}

export interface PlanTier {
  id: string;
  name: string;
  whatsappPlanName: string;
  targetAudience?: string;
  deliverableBadge: string;
  recommendedLabel?: string;
  featured?: boolean;
  layout?: "vertical" | "horizontal";
  subtitleTag?: string;
  deliverables: PlanDeliverable[];
}

export interface PlanCategoryData {
  key: PlanCategoryKey;
  label: string;
  description: string;
  gridClass: string;
  tiers: PlanTier[];
}

export interface ServiceConditionItem {
  id: string;
  number: string;
  title: string;
  detail: string;
}

export const CONTACT_INFO = {
  whatsappNumber: "584143543800",
  whatsappDisplay: "0414-3543800",
  whatsappDefaultUrl:
    "https://wa.me/584143543800?text=Hola%20Fiorella,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20mi%20marca",
  email: "Fiorellagiannotto01@gmail.com",
  emailHref: "mailto:Fiorellagiannotto01@gmail.com",
  instagramHandle: "@fiorellagiannotto",
  instagramUrl:
    "https://www.instagram.com/fiorellagiannotto?gwpx=YWZxZXB5bWhxNWd0",
};

export function buildPlanWhatsAppUrl(planName: string): string {
  const message = `Hola Fiorella, quiero información sobre el ${planName}`;
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

/**
 * Foto principal del Hero (Capa 3): PNG/WebP recortado sin fondo.
 * Fuente de verdad dentro del repo. El script `scripts/sync-assets.mjs`
 * (se ejecuta antes de `dev` y `build`) la copia a `public/` para servirla.
 * Si se deja vacía o el archivo no existe, el Hero muestra una silueta placeholder.
 */
export const HERO_PORTRAIT_SRC =
  "src/assets/photos_fiorella/WhatsApp_Image_2026-12-09_at_5.43.02_9f8126e2.png_98533eed.png";

/** Convierte `src/assets/<carpeta>/<archivo>` en su URL pública `/<carpeta>/<archivo>`. */
function toPublicAssetUrl(srcPath: string): string | null {
  const clean = srcPath.trim().replace(/\\/g, "/");
  if (!clean) return null;
  return "/" + clean.replace(/^\.?\/?src\/assets\//, "");
}

export const HERO_PORTRAIT_URL = toPublicAssetUrl(HERO_PORTRAIT_SRC);

/** Dimensiones intrínsecas de la foto (para el ratio del contenedor). */
export const HERO_PORTRAIT_SIZE = { width: 1752, height: 2336 };

/**
 * Calibración de la pantalla del smartphone sobre la foto (en % del contenedor
 * de la imagen). Medido sobre la nueva foto_hero.png (768x1024):
 * centro ≈ 22.4% / 38.0%, inclinación ≈ 10.7° horaria.
 */
export const HERO_PHONE_SCREEN = {
  top: "29.5%",
  left: "16.9%",
  width: "11.0%",
  height: "17.0%",
  rotate: "10.7deg",
  radius: "16% / 8.5%",
};

/**
 * Fotografía editorial de la sección Sobre Mí.
 * Si se deja vacía o el archivo no existe, AboutSection muestra un placeholder
 * estilizado en #1F051B con etiqueta "RETRATO EDITORIAL".
 */
export const ABOUT_PORTRAIT_SRC =
  "src/assets/photos_fiorella/WhatsApp_Image_2026-12-09_at_5.43.02_7ee482b8.png";

export const ABOUT_PORTRAIT_URL = toPublicAssetUrl(ABOUT_PORTRAIT_SRC);

export const ABOUT_PORTRAIT_SIZE = { width: 1663, height: 2495 };

/**
 * Fotografía central recortada (sin fondo) para la sección Mi Enfoque.
 * Si se deja vacía o el archivo no existe, FocusSection muestra una silueta
 * estilizada con etiqueta "FOTO CENTRAL ENFOQUE".
 */
export const FOCUS_PORTRAIT_SRC =
  "src/assets/photos_fiorella/WhatsApp_Image_2026-12-09_at_5.43.04_ded4b1bf.png";

export const FOCUS_PORTRAIT_URL = toPublicAssetUrl(FOCUS_PORTRAIT_SRC);

export const FOCUS_PORTRAIT_SIZE = { width: 1663, height: 2495 };

export const HERO_CONTENT = {
  backgroundLines: ["COMMUNITY", "MANAGER"] as const,
  signature: "Fiorella Giannotto",
  badge: "Community Manager • Comunicación Social",
  quote:
    "Detrás de cada marca hay horas de esfuerzo, sueños construidos con paciencia y una historia que merece ser contada con verdad.",
  scrollHint: "Desliza",
};

export const ABOUT_CONTENT = {
  eyebrow: "SOBRE MÍ",
  manifestoSegments: [
    { text: "Dedico mi trabajo a lo que me apasiona:" },
    { text: "darle voz a las marcas,", accent: true },
    { text: "construir una presencia digital con" },
    { text: "identidad", accent: true },
    { text: "y proyectar la" },
    { text: "verdadera esencia", accent: true },
    { text: "que realmente quieren transmitir, alineada con sus objetivos." },
  ] satisfies ManifestoSegment[],
  bioLeadPrefix: "Soy ",
  bioLeadName: "Fiorella Giannotto",
  bioLeadSuffix:
    ", estudiante de Comunicación Social y Community Manager. Acompaño a las marcas a ocupar el lugar que les corresponde en el mundo digital con criterio, sensibilidad y cercanía.",
  bioSecond:
    "Trabajo cada etapa del contenido —estrategia, planificación, grabación y edición— con dedicación y criterio, buscando que lo que se muestre en pantalla refleje la verdadera esencia de su marca, conecte de forma real con su audiencia y ayude a alcanzar los objetivos de su proyecto.",
  processSteps: [
    {
      id: "estrategia",
      title: "ESTRATEGIA",
      description:
        "Definición de rumbo, tono de comunicación y objetivos claros para cada marca.",
    },
    {
      id: "planificacion",
      title: "PLANIFICACIÓN",
      description:
        "Estructura ordenada y calendario mensual pensado para conectar con intención.",
    },
    {
      id: "grabacion",
      title: "GRABACIÓN",
      description:
        "Dirección y captura audiovisual cuidando cada detalle visual y la esencia del proyecto.",
    },
    {
      id: "edicion",
      title: "EDICIÓN",
      description:
        "Montaje dinámico y narrativa adaptada para retener atención y proyectar identidad.",
    },
  ] satisfies ProcessStep[],
};

export const FOCUS_CONTENT = {
  displayBase: "MI ENFOQUE",
  scriptOverlay: "Estratégico",
  radialPills: [
    { id: "rp-estrategia", label: "Estrategia Digital", side: "left" },
    { id: "rp-planificacion", label: "Planificación Mensual", side: "left" },
    { id: "rp-reels", label: "Reels & TikTok", side: "left" },
    { id: "rp-storytelling", label: "Storytelling & Guiones", side: "left" },
    { id: "rp-identidad", label: "Identidad de Marca", side: "right" },
    { id: "rp-comunidad", label: "Gestión de Comunidad", side: "right" },
    { id: "rp-grabacion", label: "Grabación & Edición", side: "right" },
    { id: "rp-ads", label: "Campañas con Ads", side: "right" },
  ] satisfies RadialPillItem[],
  mission: {
    pill: "MISIÓN",
    watermark: "MISIÓN",
    segments: [
      { text: "Darle " },
      { text: "voz, estrategia y corazón", bold: true },
      {
        text: " a cada marca a través de una gestión de redes sociales cercana, creativa y planificada. Transformar la ",
      },
      { text: "esencia de cada negocio", bold: true },
      {
        text: " en contenido visual y narrativo que conecte genuinamente con su audiencia, fortalezca su presencia digital e impulse su ",
      },
      { text: "crecimiento constante.", bold: true },
    ] satisfies RichTextSegment[],
  },
  vision: {
    pill: "VISIÓN",
    watermark: "VISIÓN",
    segments: [
      { text: "Consolidarme como una " },
      { text: "marca referente", bold: true },
      {
        text: " en gestión de redes sociales y creación de contenido estratégico, reconocida por convertir la identidad de emprendedores y empresas en ",
      },
      { text: "comunidades sólidas, auténticas y rentables,", bold: true },
      {
        text: " marcando la diferencia por la calidad creativa, la calidez humana y los ",
      },
      { text: "resultados medibles.", bold: true },
    ] satisfies RichTextSegment[],
  },
  objectivesHeader: {
    displayBase: "MIS OBJETIVOS",
    scriptOverlay: "Estratégicos",
  },
  objectives: [
    {
      id: "obj-identidad",
      title: "Identidad Coherente",
      description:
        "Proyectar una identidad visual y verbal coherente, elegante y profesional en todas las redes sociales que transmita confianza, cercanía y creatividad.",
      iconKind: "identity",
    },
    {
      id: "obj-captacion",
      title: "Captación Estratégica",
      description:
        "Atraer y captar nuevos clientes demostrando el valor de la planificación estratégica y el contenido auténtico frente a la improvisación digital.",
      iconKind: "capture",
    },
    {
      id: "obj-fidelizacion",
      title: "Fidelización de Marcas",
      description:
        "Fidelizar a las marcas actuales construyendo relaciones sólidas a largo plazo basadas en la constancia, el orden y resultados medibles.",
      iconKind: "loyalty",
    },
    {
      id: "obj-produccion",
      title: "Producción de Alto Impacto",
      description:
        "Garantizar piezas visuales y narrativas de alto impacto (especialmente en formatos dinámicos como Reels y Stories) mediante procesos claros de planificación, grabación y redacción.",
      iconKind: "production",
    },
    {
      id: "obj-crecimiento",
      title: "Crecimiento y Rentabilidad",
      description:
        "Combinar estrategias de crecimiento orgánico con campañas de publicidad paga para maximizar el alcance y la rentabilidad de cada negocio gestionado.",
      iconKind: "growth",
    },
  ] satisfies StrategicObjective[],
};

export const VIDEOS_SECTION_CONTENT = {
  displayBase: "VIDEOS",
  scriptOverlay: "Realizados",
  intro:
    "Detrás de cada producción hay un criterio pensado para respetar la personalidad y el tono de cada negocio. En esta muestra encontrará una variedad de videos grabados y editados para distintas marcas, donde podrá observar el manejo visual, la narrativa y el estilo de edición adaptado a la identidad de cada proyecto.",
};

export const VIDEOS_REALIZADOS: RealizedVideoItem[] = [
  {
    id: "reel-01",
    reelCode: "REEL 01",
    src: "/video_fiorella/aldion.mp4",
    marca: "",
    rubro: "",
  },
  {
    id: "reel-02",
    reelCode: "REEL 02",
    src: "/video_fiorella/chinese.mp4",
    marca: "",
    rubro: "",
  },
  {
    id: "reel-03",
    reelCode: "REEL 03",
    src: "/video_fiorella/cinthia.mp4",
    marca: "",
    rubro: "",
  },
  {
    id: "reel-04",
    reelCode: "REEL 04",
    src: "/video_fiorella/cinthia2.mp4",
    marca: "",
    rubro: "",
  },
  {
    id: "reel-05",
    reelCode: "REEL 05",
    src: "/video_fiorella/elizabeth.mp4",
    marca: "",
    rubro: "",
  },
];

/**
 * Fotografía vertical de Fiorella con su diplomado para la sección Mi Formación.
 * Si se deja vacía o el archivo no existe, muestra el placeholder #EFE0ED
 * con etiqueta "RETRATO CON DIPLOMA".
 */
export const EDUCATION_PORTRAIT_SRC =
  "src/assets/photos_fiorella/WhatsApp_Image_2026-12-09_at_5.43.04_9356b772.png";

export const EDUCATION_PORTRAIT_URL = toPublicAssetUrl(EDUCATION_PORTRAIT_SRC);

export const EDUCATION_PORTRAIT_SIZE = { width: 1663, height: 2495 };

export const FORMATION_CONTENT = {
  displayBase: "MI FORMACIÓN",
  scriptOverlay: "Académica",
  intro:
    "La comunicación digital evoluciona cada día, y respaldar a las marcas con seriedad requiere de preparación continua y formación. Esta es la base académica y práctica con la que acompaño cada proyecto:",
  portraitBadge: "FORMACIÓN CONTINUA",
  marqueeSubtitle: "FORMACIÓN COMPLEMENTARIA Y HABILIDADES ESCÉNICAS",
  complementarySkills: [
    "Publicidad con Ads",
    "Locución",
    "Oratoria",
    "Actuación",
    "Modelaje",
    "Fotografía",
    "Edición de videos con CapCut",
    "Narrativa Audiovisual",
  ],
};

export const FORMATION_ITEMS: FormationItem[] = [
  {
    id: "form-usm",
    periodTag: "6.º SEMESTRE EN CURSO",
    title: "Licenciatura en Comunicación Social",
    institution: "Universidad Santa María (USM)",
    description:
      "En proceso del 6.º semestre (más de la mitad de la carrera aprobada), consolidando las bases teóricas y prácticas en comunicación digital, gestión de comunidades, narrativa y producción creativa.",
  },
  {
    id: "form-egci",
    periodTag: "ESPECIALIZACIÓN",
    title: "Diplomado en Community Manager",
    institution: "EGCI (Escuela de Gerencia Internacional)",
    description:
      "Especialización en comunicación digital, gestión de comunidades y marketing de contenidos.",
  },
  {
    id: "form-usica",
    periodTag: "CERTIFICACIÓN",
    title: "MasterClass de Creación de Contenido",
    institution: "USICA",
    description:
      "Formación en estrategias digitales, producción creativa y edición de video.",
  },
];

export const SOLUTIONS_CONTENT = {
  displayBase: "SOLUCIONES",
  scriptOverlay: "Integrales",
  subtitle:
    "Más allá de la gestión diaria en redes, cuento con soluciones complementarias diseñadas para proyectar y escalar tu negocio en el entorno digital.",
  webColumn: {
    pill: "ALIANZA ESTRATÉGICA WEB",
    title: "Creación de Páginas Webs",
    description:
      "Para ofrecer una solución digital integral más allá de las redes sociales, cuento dentro de mi equipo con un especialista aliado dedicado exclusivamente al desarrollo web. Aunque no ejecuto la programación de forma directa, trabajamos en conjunto para asegurar que su sitio mantenga la misma coherencia visual, estética y estratégica de su marca, desarrollando espacios a la medida según lo que su proyecto necesite:",
    items: [
      {
        id: "web-corporativa",
        title: "Páginas web corporativas e informativas",
        description:
          "Sitios completos para presentar su marca, servicios y esencia.",
        iconName: "Globe",
      },
      {
        id: "web-landing",
        title: "Landing pages (páginas de aterrizaje)",
        description:
          "Diseñadas estratégicamente para campañas, lanzamientos o captación de clientes.",
        iconName: "Rocket",
      },
      {
        id: "web-catalogo",
        title: "Catálogos web",
        description:
          "Espacios organizados y atractivos para exhibir sus productos o servicios de forma práctica.",
        iconName: "LayoutGrid",
      },
      {
        id: "web-portafolio",
        title: "Portafolios web",
        description:
          "Vitrinas digitales pensadas para profesionales y creativos que desean mostrar su trayectoria y proyectos.",
        iconName: "Briefcase",
      },
      {
        id: "web-medida",
        title: "Desarrollo web a la medida",
        description:
          "Soluciones digitales personalizadas según los objetivos de su negocio.",
        iconName: "Code2",
      },
    ] satisfies WebSolutionItem[],
  },
  additionalColumn: {
    pill: "A LA MEDIDA",
    title: "Servicios Adicionales",
    items: [
      {
        id: "add-video-individual",
        title: "Grabación y edición de videos individuales",
        description:
          "Creación de una pieza audiovisual única y personalizada, ajustada a los detalles y duración del proyecto.",
        iconName: "Film",
      },
      {
        id: "add-edicion-material",
        title: "Edición de videos con su propio material",
        description:
          "Si ya cuenta con grabaciones, envía el material y realizo el montaje y edición profesional.",
        iconName: "Scissors",
      },
      {
        id: "add-grabacion-sitio",
        title: "Contenido con imagen o grabación en el lugar",
        description:
          "Posibilidad de incluir presencia en cámara o registrar el espacio y la experiencia de la marca directamente en sitio.",
        iconName: "Camera",
      },
    ] satisfies AdditionalServiceItem[],
    ctaLabel: "Consultar disponibilidad y cotizar",
    ctaHref:
      "https://wa.me/584143543800?text=Hola%20Fiorella,%20me%20interesa%20consultar%20sobre%20tus%20servicios%20adicionales%20o%20desarrollo%20web",
  },
};

export const PLANS_SECTION_CONTENT = {
  displayBase: "MIS PLANES",
  scriptOverlay: "Estratégicos",
  intro:
    "Gestiono redes sociales de forma ordenada y pensada para conectar. Ofrezco planificación de contenido, estrategia de contenido, grabación y edición de video, además de diseño y desarrollo web, adaptándome a las necesidades de cada marca para crecer y proyectarse en el entorno digital.",
  ctaLabel: "Consultar cupos y cotizar",
  transparencyNotes: {
    availabilityTitle: "Disponibilidad y Cupos Limitados",
    availabilityText:
      "Para garantizar una atención dedicada y cuidar la calidad de cada proyecto, trabajo con un número limitado de cupos por plan. Le invito a consultar la disponibilidad actual antes de iniciar.",
    adsTitle: "Sobre la Gestión de Publicidad Paga",
    adsText:
      "La inversión destinada a pauta publicitaria corre por cuenta de cada cliente. Yo me encargo de estructurar, configurar y gestionar cada campaña estratégica según los objetivos que busque alcanzar (alcance, mensajes, tráfico o ventas), asesorándole sobre el presupuesto recomendado para optimizar el rendimiento; el monto final a invertir siempre lo define cada cliente según sus metas y capacidad.",
  },
};

export const SERVICE_PLANS: Record<PlanCategoryKey, PlanCategoryData> = {
  "enfoque-audiovisual": {
    key: "enfoque-audiovisual",
    label: "Enfoque Audiovisual",
    description:
      "Pensados para marcas que buscan posicionarse, conectar y generar mayor interacción a través del dinamismo y el alcance del video corto.",
    gridClass: "lg:grid-cols-3",
    tiers: [
      {
        id: "plan-essential",
        name: "Plan Essential",
        whatsappPlanName: "Plan Essential",
        deliverableBadge: "4 VIDEOS / MES",
        targetAudience:
          "Emprendimientos o negocios que desean iniciar su posicionamiento digital.",
        deliverables: [
          { text: "Estrategia inicial para redes sociales" },
          { text: "Planificación mensual de contenido" },
          { text: "Optimización de perfil" },
          { text: "Gestión básica de la comunidad" },
          { text: "Gestión de publicidad paga opcional según objetivos" },
          {
            boldPrefix: "4 videos al mes",
            text: " (1 video semanal, con pautas de grabación 2 veces al mes, cada 2 semanas)",
          },
        ],
      },
      {
        id: "plan-strategic",
        name: "Plan Strategic",
        whatsappPlanName: "Plan Strategic",
        deliverableBadge: "6 VIDEOS / MES",
        recommendedLabel: "RECOMENDADO",
        featured: true,
        targetAudience:
          "Marcas en crecimiento que requieren mayor frecuencia y variedad en sus publicaciones mensuales.",
        deliverables: [
          { text: "Estrategia inicial para redes sociales" },
          { text: "Planificación mensual de contenido" },
          { text: "Optimización de perfil" },
          { text: "Gestión básica de la comunidad" },
          { text: "Gestión de publicidad paga opcional según objetivos" },
          {
            boldPrefix: "6 videos al mes",
            text: " (1 video en las primeras 2 semanas y 2 videos semanales en las 2 semanas restantes, con pautas de grabación 3 veces al mes)",
          },
        ],
      },
      {
        id: "plan-advance",
        name: "Plan Advance",
        whatsappPlanName: "Plan Advance",
        deliverableBadge: "8 VIDEOS / MES",
        targetAudience:
          "Marcas consolidadas que buscan un alto volumen de contenido mensual.",
        deliverables: [
          { text: "Estrategia inicial para redes sociales" },
          { text: "Planificación mensual de contenido" },
          { text: "Optimización de perfil" },
          { text: "Gestión básica de la comunidad" },
          { text: "Gestión de publicidad paga opcional según objetivos" },
          {
            boldPrefix: "8 videos al mes",
            text: " (2 videos semanales, con pautas de grabación 4 veces al mes, semanales)",
          },
        ],
      },
    ],
  },
  "planes-integrales": {
    key: "planes-integrales",
    label: "Planes Integrales",
    description:
      "Ideales para negocios que requieren una presencia completa en redes, combinando el impacto del video con carruseles, posts e historias.",
    gridClass: "lg:grid-cols-2 max-w-5xl mx-auto",
    tiers: [
      {
        id: "plan-arranque-digital",
        name: "Arranque Digital",
        whatsappPlanName: "Plan Arranque Digital",
        deliverableBadge: "4 VIDEOS + 2 POSTS + 3 HISTORIAS",
        targetAudience:
          "Emprendimientos que están comenzando y buscan estructurar su presencia digital.",
        deliverables: [
          { text: "Estrategia inicial para redes sociales" },
          { text: "Planificación mensual de contenido" },
          { text: "Optimización de perfil" },
          { text: "Gestión básica de la comunidad" },
          { text: "Gestión de publicidad paga opcional según objetivos" },
          { boldPrefix: "4 videos al mes", text: "" },
          {
            boldPrefix: "2 carruseles o posts",
            text: " (educativo, emocional o informativo)",
          },
          { boldPrefix: "3 historias al mes", text: "" },
        ],
      },
      {
        id: "plan-crecimiento-estrategico",
        name: "Crecimiento Estratégico",
        whatsappPlanName: "Plan Crecimiento Estratégico",
        deliverableBadge: "6 VIDEOS + 3 POSTS + 5 HISTORIAS",
        recommendedLabel: "RECOMENDADO",
        featured: true,
        targetAudience:
          "Proyectos que ya cuentan con presencia y desean fortalecer su vínculo con la audiencia.",
        deliverables: [
          { text: "Planificación y pautas de grabación quincenales" },
          { text: "Gestión básica de comunidad (interacción y respuestas)" },
          { boldPrefix: "Reporte mensual de desempeño y métricas", text: "" },
          { text: "Gestión de publicidad paga opcional según objetivos" },
          { boldPrefix: "6 videos al mes", text: "" },
          { boldPrefix: "3 carruseles o posts", text: "" },
          { boldPrefix: "5 historias al mes", text: "" },
        ],
      },
    ],
  },
  "plan-distancia": {
    key: "plan-distancia",
    label: "Conexión Sin Fronteras",
    description:
      "Una modalidad diseñada para trabajar a distancia sin importar su ubicación, o para quienes prefieren grabar su propio material con dirección profesional.",
    gridClass: "max-w-5xl mx-auto",
    tiers: [
      {
        id: "plan-conexion-sin-fronteras",
        name: "Conexión Sin Fronteras",
        whatsappPlanName: "Plan a Distancia (Conexión Sin Fronteras)",
        subtitleTag: "Plan a Distancia",
        deliverableBadge: "MODALIDAD 100% REMOTA",
        featured: true,
        layout: "horizontal",
        deliverables: [
          { text: "Planificación de la estrategia de contenido" },
          { text: "Redacción y envío de la guionización de los videos" },
          {
            text: "Orientación sobre cómo grabar para obtener un resultado óptimo",
          },
          { text: "Edición del material audiovisual" },
          { text: "Gestión de las redes sociales y publicación" },
        ],
      },
    ],
  },
};

export const CONDITIONS_CONTENT = {
  displayBase: "LINEAMIENTOS",
  scriptOverlay: "Del Servicio",
  intro:
    "Para garantizar una relación laboral transparente, fluida y de beneficio mutuo, las condiciones generales de trabajo son las siguientes:",
};

export const SERVICE_CONDITIONS: ServiceConditionItem[] = [
  {
    id: "cond-01",
    number: "01",
    title: "Primera reunión sin costo",
    detail:
      "Se ofrece una reunión inicial de orientación gratuita (presencial u online) para conocer su marca y definir el plan ideal.",
  },
  {
    id: "cond-02",
    number: "02",
    title: "Pago del anticipo",
    detail:
      "Se requiere el pago de un anticipo del 50 % tras la reunión inicial para comenzar con la planificación, estrategia y pautas de contenido.",
  },
  {
    id: "cond-03",
    number: "03",
    title: "Fechas y métodos de pago",
    detail:
      "Los pagos se realizan los días 15 y 30 de cada mes (o en las fechas acordadas previamente según el flujo de caja del cliente); los métodos disponibles se coordinan al formalizar el inicio.",
  },
  {
    id: "cond-04",
    number: "04",
    title: "Moneda y tasa de cambio",
    detail:
      "Las cotizaciones se rigen bajo la tasa oficial del Euro del Banco Central de Venezuela (BCV), y se aceptan pagos en divisas en efectivo previo acuerdo.",
  },
  {
    id: "cond-05",
    number: "05",
    title: "Cancelación o pausa",
    detail:
      "Si desea cancelar o pausar el servicio, debe notificarse formalmente con al menos 15 días de anticipación.",
  },
  {
    id: "cond-06",
    number: "06",
    title: "Ubicación y traslados",
    detail:
      "El valor del servicio puede variar si la marca se encuentra en zonas muy alejadas de la ciudad, considerando la logística de traslado y tiempo.",
  },
  {
    id: "cond-07",
    number: "07",
    title: "Aprobación y calendario",
    detail:
      "Se trabaja estrictamente bajo el contenido aprobado en la planificación mensual; cualquier modificación o situación imprevista se ajusta por mutuo acuerdo entre ambas partes.",
  },
];

/** Logotipo / Isotipo sin fondo para el cierre del Footer. */
export const FOOTER_LOGO_SRC = "src/assets/brand/Fiorella Giannotto (2).png";
export const FOOTER_LOGO_URL = toPublicAssetUrl(FOOTER_LOGO_SRC);
export const FOOTER_LOGO_SIZE = { width: 1200, height: 320 };

/** Favicon oficial del sitio web (isotipo FG). */
export const FAVICON_SRC = "src/assets/brand/Fiorella Giannotto (3).png";
export const FAVICON_URL = encodeURI(
  toPublicAssetUrl(FAVICON_SRC) ?? "/brand/Fiorella Giannotto (3).png"
);

export const FOOTER_CONTENT = {
  displayBase: "CONECTEMOS",
  scriptOverlay: "Hoy",
  intro:
    "¿Listo para darle voz, orden e identidad visual a tu marca? Elige tu canal preferido y conversemos sobre tu proyecto.",
  channels: {
    whatsapp: {
      label: "WHATSAPP DIRECTO",
      subtitle: "Respuesta rápida y consulta de cupos disponibles",
      actionLabel: "Iniciar chat",
    },
    instagram: {
      label: "INSTAGRAM",
      subtitle: "Contenido, detrás de cámaras y proyectos activos",
      actionLabel: "Ver perfil",
    },
    gmail: {
      label: "CORREO GMAIL",
      subtitle: "Propuestas formales, cotizaciones y alianzas",
      actionLabel: "Enviar correo",
      copyLabel: "Copiar",
      copiedLabel: "¡Copiado!",
    },
  },
  closingQuote:
    "Transmito la esencia auténtica de cada marca, porque lo que se comparte con el corazón se recuerda siempre.",
  quickLinks: [
    { label: "Sobre Mí", target: "#sobre-mi" },
    { label: "Mi Enfoque", target: "#enfoque" },
    { label: "Videos", target: "#videos" },
    { label: "Formación", target: "#formacion" },
    { label: "Soluciones", target: "#servicios-web" },
    { label: "Planes", target: "#planes" },
    { label: "Lineamientos", target: "#condiciones" },
  ],
  backToTopLabel: "Volver arriba",
  copyrightName: "Fiorella Giannotto",
};
