export interface MediaSlot {
  id: string;
  label: string;
  sublabel: string;
  aspectRatio: string;
  videoUrl: string | null;
  imageUrl: string | null;
}

export interface SpecialtyPill {
  id: string;
  title: string;
  iconName:
    | "Compass"
    | "Clapperboard"
    | "Sparkles"
    | "Users"
    | "PenTool"
    | "BarChart3";
  side: "left" | "right";
  shortNote: string;
}

export interface ReelDemoItem {
  id: string;
  code: string;
  title: string;
  category: string;
  metricBadge: string;
  durationLabel: string;
  summary: string;
  media: MediaSlot;
}

export interface ImpactMetricItem {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  cardTitle: string;
  cardDescription: string;
}

export interface TrajectoryItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  spanClass: string;
  highlight?: boolean;
}

export interface ToolItem {
  id: string;
  name: string;
  role: string;
  shortCode: string;
}

export interface PlanTier {
  id: string;
  name: string;
  badge: string;
  pricePlaceholder: string;
  cadence: string;
  description: string;
  featured?: boolean;
  deliverables: string[];
}

export type PlanCategoryKey = "gestion-integral" | "creacion-contenido";

export interface PlanCategoryData {
  key: PlanCategoryKey;
  label: string;
  subtitle: string;
  tiers: PlanTier[];
}

export const HERO_MEDIA_PLACEHOLDER: MediaSlot = {
  id: "hero-portal",
  label: "ESPACIO PARA VIDEO PORTAL",
  sublabel: "Clip vertical dispositivo / smartphone en mano (9:16)",
  aspectRatio: "9 / 14",
  videoUrl: null,
  imageUrl: null,
};

export const PORTRAIT_PLACEHOLDER: MediaSlot = {
  id: "about-portrait",
  label: "ESPACIO RETRATO RECORTADO",
  sublabel: "Fotografía editorial con fondo removido (PNG)",
  aspectRatio: "3 / 4",
  videoUrl: null,
  imageUrl: null,
};

export const SPECIALTY_PILLS: SpecialtyPill[] = [
  {
    id: "estrategia",
    title: "Estrategia de Contenido",
    iconName: "Compass",
    side: "left",
    shortNote:
      "Calendarios editoriales orientados a posicionamiento, retención y objetivos comerciales.",
  },
  {
    id: "reels",
    title: "Reels & TikTok",
    iconName: "Clapperboard",
    side: "left",
    shortNote:
      "Guionización, dirección visual y edición dinámica optimizada para retención en los primeros 3 segundos.",
  },
  {
    id: "branding",
    title: "Branding Visual",
    iconName: "Sparkles",
    side: "left",
    shortNote:
      "Coherencia estética del feed, paletas, tipografías y sistemas gráficos reconocibles.",
  },
  {
    id: "comunidad",
    title: "Gestión de Comunidad",
    iconName: "Users",
    side: "right",
    shortNote:
      "Construcción de conversación orgánica, cercanía con la audiencia y fidelización diaria.",
  },
  {
    id: "copywriting",
    title: "Copywriting",
    iconName: "PenTool",
    side: "right",
    shortNote:
      "Hooks magnéticos, storytelling de marca y llamados a la acción que convierten.",
  },
  {
    id: "analitica",
    title: "Analítica",
    iconName: "BarChart3",
    side: "right",
    shortNote:
      "Lectura mensual de métricas clave para iterar formatos y escalar el alcance orgánico.",
  },
];

export const REEL_DEMOS: ReelDemoItem[] = [
  {
    id: "reel-01",
    code: "PROYECTO DEMO 01",
    title: "Lanzamiento & Storytelling",
    category: "Beauty / Lifestyle",
    metricBadge: "Demo +180K Views",
    durationLabel: "00:24",
    summary:
      "Estructura narrativa con gancho visual en los primeros 2 segundos, ritmo dinámico y cierre con CTA.",
    media: {
      id: "reel-media-01",
      label: "REEL DEMO 01",
      sublabel: "Formato vertical 9:16",
      aspectRatio: "9 / 16",
      videoUrl: null,
      imageUrl: null,
    },
  },
  {
    id: "reel-02",
    code: "PROYECTO DEMO 02",
    title: "Educación de Marca",
    category: "Moda & Retail",
    metricBadge: "Demo 6.4% ER",
    durationLabel: "00:31",
    summary:
      "Cápsula de valor diseñada para maximizar guardados y compartidos orgánicos en Instagram.",
    media: {
      id: "reel-media-02",
      label: "REEL DEMO 02",
      sublabel: "Formato vertical 9:16",
      aspectRatio: "9 / 16",
      videoUrl: null,
      imageUrl: null,
    },
  },
  {
    id: "reel-03",
    code: "PROYECTO DEMO 03",
    title: "Dinámica UGC & Tendencia",
    category: "Food & Hospitality",
    metricBadge: "Demo +95K Reach",
    durationLabel: "00:18",
    summary:
      "Adaptación de audio en tendencia alineada al tono editorial y paleta de la marca.",
    media: {
      id: "reel-media-03",
      label: "REEL DEMO 03",
      sublabel: "Formato vertical 9:16",
      aspectRatio: "9 / 16",
      videoUrl: null,
      imageUrl: null,
    },
  },
  {
    id: "reel-04",
    code: "PROYECTO DEMO 04",
    title: "Detrás de Escena Editorial",
    category: "Marca Personal",
    metricBadge: "Demo +420 Guardados",
    durationLabel: "00:28",
    summary:
      "Pieza de cercanía y autoridad que humaniza procesos creativos y fortalece comunidad.",
    media: {
      id: "reel-media-04",
      label: "REEL DEMO 04",
      sublabel: "Formato vertical 9:16",
      aspectRatio: "9 / 16",
      videoUrl: null,
      imageUrl: null,
    },
  },
];

export const IMPACT_METRICS: ImpactMetricItem[] = [
  {
    id: "metric-reach",
    value: 320,
    prefix: "+",
    suffix: "K",
    label: "Alcance Orgánico Demo",
    cardTitle: "Crecimiento en Descubrimiento",
    cardDescription:
      "Estructura de métricas de prueba para validar badges apilados y animación count-up al entrar en pantalla.",
  },
  {
    id: "metric-engagement",
    value: 6.8,
    suffix: "%",
    decimals: 1,
    label: "Engagement Promedio Demo",
    cardTitle: "Retención & Comunidad",
    cardDescription:
      "Espacio reservado para destacar tasa de interacción, guardados y respuestas activas en comunidad.",
  },
  {
    id: "metric-campaigns",
    value: 45,
    prefix: "+",
    suffix: "",
    label: "Campañas Ejecutadas Demo",
    cardTitle: "Consistencia Estratégica",
    cardDescription:
      "Bloque destinado a resumir marcas acompañadas, lanzamientos mensuales y cobertura de eventos.",
  },
];

export const TRAJECTORY_ITEMS: TrajectoryItem[] = [
  {
    id: "pillar-01",
    tag: "PILAR 01 • AUDITORÍA",
    title: "Diagnóstico & Voz de Marca",
    description:
      "Análisis de perfil, pilares narrativos y diferenciadores antes de publicar la primera pieza.",
    spanClass: "md:col-span-2",
    highlight: true,
  },
  {
    id: "pillar-02",
    tag: "PILAR 02 • PRODUCCIÓN",
    title: "Guión, Grabación & Ritmo",
    description:
      "Piezas verticales pensadas desde la intención del hook hasta el diseño sonoro y subtítulos.",
    spanClass: "md:col-span-1",
  },
  {
    id: "pillar-03",
    tag: "PILAR 03 • CURADURÍA",
    title: "Estética Cohesiva de Feed",
    description:
      "Dirección visual que equilibra carruseles editoriales, portadas de Reels y stories diarias.",
    spanClass: "md:col-span-1",
  },
  {
    id: "pillar-04",
    tag: "PILAR 04 • ESCALAMIENTO",
    title: "Reportes & Optimización",
    description:
      "Lectura quincenal y mensual de retención, alcance no-seguidores y conversión a mensaje.",
    spanClass: "md:col-span-2",
  },
];

export const ECOSYSTEM_TOOLS: ToolItem[] = [
  { id: "tool-meta", name: "Meta Business", role: "Programación & Ads", shortCode: "MB" },
  { id: "tool-capcut", name: "CapCut Pro", role: "Edición Vertical", shortCode: "CC" },
  { id: "tool-canva", name: "Canva & Figma", role: "Dirección Visual", shortCode: "CF" },
  { id: "tool-notion", name: "Notion", role: "Parrillas & Flujos", shortCode: "NT" },
  { id: "tool-metricool", name: "Metricool", role: "Analítica & KPI", shortCode: "MT" },
];

export const SERVICE_PLANS: Record<PlanCategoryKey, PlanCategoryData> = {
  "gestion-integral": {
    key: "gestion-integral",
    label: "Gestión Integral",
    subtitle: "Dirección estratégica, parrilla, publicación y comunidad.",
    tiers: [
      {
        id: "gi-esencial",
        name: "Plan Esencial",
        badge: "NIVEL 01 • DEMO",
        pricePlaceholder: "$XXX / mes",
        cadence: "Presencia consistente",
        description:
          "Estructura base para marcas que necesitan orden editorial y visibilidad semanal.",
        deliverables: [
          "Auditoría inicial y calendario mensual",
          "12 publicaciones estratégicas (Reels + Carruseles)",
          "Copywriting y optimización de perfil",
          "Reporte mensual de métricas clave",
        ],
      },
      {
        id: "gi-crecimiento",
        name: "Plan Crecimiento",
        badge: "RECOMENDADO • DEMO",
        pricePlaceholder: "$XXX / mes",
        cadence: "Escalamiento orgánico",
        description:
          "Gestión integral orientada a alcance, interacción diaria y posicionamiento sostenido.",
        featured: true,
        deliverables: [
          "Estrategia multiformato + 2 plataformas",
          "16 a 20 piezas mensuales (Reels, Carruseles, Stories)",
          "Gestión activa de comunidad y respuestas",
          "Reunión estratégica quincenal + KPI dashboard",
        ],
      },
      {
        id: "gi-premium",
        name: "Plan Signature",
        badge: "NIVEL 03 • DEMO",
        pricePlaceholder: "$XXX / mes",
        cadence: "Acompañamiento 360°",
        description:
          "Dirección creativa completa, lanzamientos y cobertura integral de marca.",
        deliverables: [
          "Gestión diaria full-funnel y comunidad VIP",
          "24+ piezas mensuales con dirección de rodaje",
          "Guiones de campaña y cobertura de eventos",
          "Analítica avanzada e iteración semanal",
        ],
      },
    ],
  },
  "creacion-contenido": {
    key: "creacion-contenido",
    label: "Creación de Contenido",
    subtitle: "Packs de Reels, fotografía social y piezas listas para publicar.",
    tiers: [
      {
        id: "cc-starter",
        name: "Pack Reels Capsule",
        badge: "PACK 01 • DEMO",
        pricePlaceholder: "$XXX / pack",
        cadence: "Entrega por lote",
        description:
          "Paquete enfocado en video vertical ágil para alimentar tus canales sin gestión diaria.",
        deliverables: [
          "6 Reels editados en formato 9:16",
          "Guionización de hooks y estructura visual",
          "Portadas alineadas a tu identidad",
          "Entrega en carpeta lista para publicar",
        ],
      },
      {
        id: "cc-studio",
        name: "Content Studio Kit",
        badge: "MÁS SOLICITADO • DEMO",
        pricePlaceholder: "$XXX / pack",
        cadence: "Producción mensual",
        description:
          "Combinación balanceada de video vertical, carruseles de valor y banco visual.",
        featured: true,
        deliverables: [
          "10 Reels dinámicos con subtítulos editoriales",
          "4 Carruseles de diseño estratégico",
          "Banco de 15 fotos/stills para stories",
          "Copys sugeridos por pieza",
        ],
      },
      {
        id: "cc-lanzamiento",
        name: "Kit Lanzamiento",
        badge: "PACK 03 • DEMO",
        pricePlaceholder: "$XXX / campaña",
        cadence: "Campaña puntual",
        description:
          "Sprint creativo diseñado para presentar productos, servicios o colecciones nuevas.",
        deliverables: [
          "Concepto creativo y narrativa de campaña",
          "12 piezas audiovisuales (teasers + reveal)",
          "Secuencia de stories de expectativa y venta",
          "1 ronda de ajustes prioritarios",
        ],
      },
    ],
  },
};

export const FOOTER_SOCIALS = [
  { label: "Instagram", href: "#contacto", handle: "@fiorellagiannotto" },
  { label: "TikTok", href: "#contacto", handle: "@fiorella.cm" },
  { label: "LinkedIn", href: "#contacto", handle: "Fiorella Giannotto" },
];
