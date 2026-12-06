import type { Language } from "@/lib/i18n";

export interface HeroSlide {
  id: string;
  subtitle: string;
  titleBold: string;
  titleLight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  image: string;
  href: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    subtitle: "Nature's Goodness, Our Priority",
    titleBold: "Organic Herbs &",
    titleLight: "Botanical Harvests",
    description:
      "Falcon Herbs cultivates, processes, and exports sun-dried Egyptian herbs, whole spices, and high-purity seeds to food and tea manufacturers worldwide.",
    ctaLabel: "Discover Products",
    ctaHref: "/products",
    image: "/images/categories/herbs.png",
  },
  {
    id: "slide-2",
    subtitle: "Certified Export Excellence",
    titleBold: "Aromatic Spices",
    titleLight: "& Optical-Sorted Seeds",
    description:
      "Backed by BRCGS, FSSC 22000, ISO 22000, FDA, and USDA Organic certifications with complete farm-to-container lot traceability.",
    ctaLabel: "View Certificates",
    ctaHref: "/certificates",
    image: "/images/categories/spices.png",
  },
  {
    id: "slide-3",
    subtitle: "Fayoum & Nile Delta Origins",
    titleBold: "Vibrant Flowers",
    titleLight: "& Pure Legumes",
    description:
      "From whole Aswan hibiscus and golden chamomile blossoms to calibrated sesame, nigella sativa, and fenugreek seeds—tailored to your exact mesh specs.",
    ctaLabel: "Request Export Quote",
    ctaHref: "/contact",
    image: "/images/categories/seeds.png",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How do you clean and sterilize herbs, spices, and seeds?",
    answer:
      "Every raw lot passes through multi-stage pre-cleaning, destoning, gravity separation, magnetic & rare-earth metal detection, and optical color sorting. Steam sterilization and custom cut/sifting are available on request to meet EU and US microbiological specifications.",
  },
  {
    id: "faq-2",
    question: "Are Falcon Herbs lots tested for pesticides, heavy metals, and PAHs?",
    answer:
      "Yes. All organic and conventional shipments are sampled per batch and verified at ISO 17025 accredited laboratories for pesticide residues, aflatoxins, pyrrolizidine alkaloids (PAs), heavy metals, and moisture prior to export release.",
  },
  {
    id: "faq-3",
    question: "What packaging formats and minimum export quantities do you offer?",
    answer:
      "We supply bulk multi-wall kraft bags, polypropylene bags, and poly-lined corrugated cartons (10 kg to 25 kg), as well as jumbo totes and private-label tea-bag-cut specifications for 20ft FCL, 40ft HC, and LCL air/sea orders.",
  },
];

const FAQ_LOCALES: Record<Language, FaqItem[]> = {
  en: FAQ_ITEMS,
  ar: [
    {
      id: "faq-1",
      question: "كيف تقومون بتنظيف وتعقيم الأعشاب والتوابل والبذور؟",
      answer:
        "تمر كل دفعة بمراحل التنظيف الأولي، إزالة الأحجار، فصل الجاذبية، الكشف المغناطيسي عن المعادن، والفرز اللوني الضوئي. يتوفر أيضاً التعقيم بالبخار والقطع المخصص وفق مواصفات الاتحاد الأوروبي و FDA.",
    },
    {
      id: "faq-2",
      question: "هل يتم فحص منتجات فالكون هيربس لمتبقيات المبيدات والمعادن الثقيلة؟",
      answer:
        "نعم، يتم سحب عينات من كل دفعة عضوية وتقليدية وفحصها في مختبرات معتمدة ISO 17025 لمتبقيات المبيدات والأفلاتوكسين والقلويدات البيروليزيدينية والمعادن الثقيلة قبل الشحن.",
    },
    {
      id: "faq-3",
      question: "ما هي خيارات التعبئة والحد الأدنى لكميات التصدير؟",
      answer:
        "نوفر أكياس كرافت متعددة الطبقات وأكياس PP وكراتين مبطنة (10 إلى 25 كجم)، بالإضافة إلى جامبو باج ومقاسات أكياس الشاي لشحنات الحاويات FCL و LCL.",
    },
  ],
  de: [
    {
      id: "faq-1",
      question: "Wie reinigen und sterilisieren Sie Kräuter, Gewürze und Saaten?",
      answer:
        "Jede Rohware durchläuft Vorreinigung, Entsteinung, Schwerkrafttrennung, Metalldetektion und optische Sortierung. Dampfsterilisation und maßgeschneiderter Schnitt erfolgen nach EU- und US-Normen.",
    },
    {
      id: "faq-2",
      question: "Werden Chargen auf Pestizide, Schwermetalle und PA geprüft?",
      answer:
        "Ja. Alle Bio- und konventionellen Lieferungen werden pro Charge durch ISO-17025-akkreditierte Labore auf Pestizide, Aflatoxine, Pyrrolizidinalkaloide, Schwermetalle und Feuchte geprüft.",
    },
    {
      id: "faq-3",
      question: "Welche Verpackungen und Mindestmengen bieten Sie an?",
      answer:
        "Wir liefern in mehrlagigen Kraftsäcken, PP-Säcken und Kartons (10–25 kg), Big Bags sowie Teebeutelschnitt-Formaten für 20ft/40ft FCL- und LCL-Aufträge.",
    },
  ],
  fr: [
    {
      id: "faq-1",
      question: "Comment nettoyez-vous et stérilisez-vous les herbes, épices et graines ?",
      answer:
        "Chaque lot passe par pré-nettoyage, épierrage, séparation densimétrique, détection métallique et tri optique couleur. La stérilisation vapeur et la coupe sur mesure sont disponibles selon les normes UE/FDA.",
    },
    {
      id: "faq-2",
      question: "Vos lots sont-ils testés pour pesticides, métaux lourds et AP ?",
      answer:
        "Oui. Tous nos lots bio et conventionnels sont analysés par des laboratoires accrédités ISO 17025 (pesticides, aflatoxines, alcaloïdes pyrrolizidiniques, métaux lourds et humidité).",
    },
    {
      id: "faq-3",
      question: "Quels formats d'emballage et quantités minimales proposez-vous ?",
      answer:
        "Sacs kraft multicouches, sacs PP, cartons doublés PE (10 à 25 kg), big bags et coupes infusettes (TBC) pour expéditions FCL 20'/40' et LCL.",
    },
  ],
  es: [
    {
      id: "faq-1",
      question: "¿Cómo limpian y esterilizan las hierbas, especias y semillas?",
      answer:
        "Cada lote pasa por prelimpieza, despedregado, separación por gravedad, detección de metales y selección óptica. Ofrecemos esterilización a vapor y cortes a medida según normas UE y FDA.",
    },
    {
      id: "faq-2",
      question: "¿Se analizan los lotes para pesticidas, metales pesados y PAs?",
      answer:
        "Sí. Todos los envíos orgánicos y convencionales se verifican por lote en laboratorios ISO 17025 para pesticidas, aflatoxinas, alcaloides pirrolizidínicos, metales pesados y humedad.",
    },
    {
      id: "faq-3",
      question: "¿Qué formatos de empaque y cantidades mínimas ofrecen?",
      answer:
        "Suministramos en sacos kraft multicapa, sacos PP y cajas con bolsa interior (10–25 kg), big bags y cortes para bolsitas de té en envíos FCL y LCL.",
    },
  ],
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "Falcon Herbs consistently delivers Egyptian chamomile and peppermint with remarkable color retention, intact flower heads, and full COA documentation that clears EU customs effortlessly.",
    author: "Henrik Lindqvist",
    role: "Head of Botanical Sourcing — Nordic Tea Blenders",
  },
  {
    id: "t-2",
    quote:
      "Their optical-sorted fennel, anise, and cumin seeds arrive at 99.5%+ purity with strong volatile oil profiles. Having BRCGS and USDA Organic under one roof simplifies our audits.",
    author: "Elena Rostova",
    role: "Procurement Director — EuroSpice Mills",
  },
  {
    id: "t-3",
    quote:
      "From pre-shipment lab samples to palletized container loading, Falcon Herbs treats every order with precision and responsive communication.",
    author: "David Morales",
    role: "Supply Chain VP — Americas Natural Ingredients",
  },
];

const TESTIMONIAL_LOCALES: Record<Language, TestimonialItem[]> = {
  en: TESTIMONIALS,
  ar: [
    {
      id: "t-1",
      quote:
        "تورّد فالكون هيربس البابونج والنعناع الفلفلي المصري بثبات لون استثنائي وسلامة كاملة للأزهار مع شهادات COA تسهل الإفراج الجمركي الأوروبي.",
      author: "Henrik Lindqvist",
      role: "رئيس التوريد النباتي — Nordic Tea Blenders",
    },
    {
      id: "t-2",
      quote:
        "تصل بذور الشمر واليانسون والكمون المفروزة ضوئياً بنسبة نقاء تتجاوز 99.5% وتركيز عالٍ من الزيوت الطيارة، مع اعتماد BRCGS و USDA Organic.",
      author: "Elena Rostova",
      role: "مديرة المشتريات — EuroSpice Mills",
    },
    {
      id: "t-3",
      quote:
        "من عينات المختبر قبل الشحن وحتى تحميل الحاويات على الطبليات، تتعامل فالكون هيربس مع كل شحنة بدقة وتواصل سريع.",
      author: "David Morales",
      role: "نائب رئيس سلاسل الإمداد — Americas Natural Ingredients",
    },
  ],
  de: [
    {
      id: "t-1",
      quote:
        "Falcon Herbs liefert konstant ägyptische Kamille und Pfefferminze mit hervorragender Farbstabilität, ganzen Blütenköpfen und lückenlosen COA-Dokumenten.",
      author: "Henrik Lindqvist",
      role: "Leiter Botanische Beschaffung — Nordic Tea Blenders",
    },
    {
      id: "t-2",
      quote:
        "Optisch sortierter Fenchel, Anis und Kreuzkümmel erreichen über 99,5 % Reinheit bei starkem Ölgehalt – BRCGS und USDA Organic aus einer Hand.",
      author: "Elena Rostova",
      role: "Einkaufsleiterin — EuroSpice Mills",
    },
    {
      id: "t-3",
      quote:
        "Von Vorabmustern bis zur palettierten Containerbeladung arbeitet Falcon Herbs präzise und zuverlässig.",
      author: "David Morales",
      role: "VP Supply Chain — Americas Natural Ingredients",
    },
  ],
  fr: [
    {
      id: "t-1",
      quote:
        "Falcon Herbs fournit régulièrement camomille et menthe poivrée d'Égypte avec une tenue de couleur remarquable, des fleurs intactes et des COA complets.",
      author: "Henrik Lindqvist",
      role: "Directeur Sourcing Botanique — Nordic Tea Blenders",
    },
    {
      id: "t-2",
      quote:
        "Leurs graines de fenouil, anis et cumin triées optiquement atteignent plus de 99,5% de pureté sous certifications BRCGS et USDA Organic.",
      author: "Elena Rostova",
      role: "Directrice Achats — EuroSpice Mills",
    },
    {
      id: "t-3",
      quote:
        "Des échantillons laboratoire au chargement palettisé des conteneurs, Falcon Herbs gère chaque commande avec rigueur.",
      author: "David Morales",
      role: "VP Supply Chain — Americas Natural Ingredients",
    },
  ],
  es: [
    {
      id: "t-1",
      quote:
        "Falcon Herbs entrega manzanilla y menta egipcias con excelente retención de color, flores intactas y certificados COA listos para aduanas europeas.",
      author: "Henrik Lindqvist",
      role: "Director de Compras Botánicas — Nordic Tea Blenders",
    },
    {
      id: "t-2",
      quote:
        "Sus semillas de hinojo, anís y comino seleccionadas ópticamente llegan al 99,5%+ de pureza bajo BRCGS y USDA Organic.",
      author: "Elena Rostova",
      role: "Directora de Compras — EuroSpice Mills",
    },
    {
      id: "t-3",
      quote:
        "Desde muestras previas de laboratorio hasta carga paletizada en contenedor, Falcon Herbs trabaja con total precisión.",
      author: "David Morales",
      role: "VP de Cadena de Suministro — Americas Natural Ingredients",
    },
  ],
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    category: "Dried Flowers",
    title: "Crimson Hibiscus Calyces",
    image: "/images/products/hibiscus.png",
    href: "/products/hibiscus",
  },
  {
    id: "g-2",
    category: "Seeds",
    title: "Golden Sesame Seeds",
    image: "/images/products/golden_sesame.png",
    href: "/products/golden_sesame",
  },
  {
    id: "g-3",
    category: "Herbs",
    title: "Egyptian Marjoram Leaves",
    image: "/images/products/marjoram.png",
    href: "/products/marjoram",
  },
  {
    id: "g-4",
    category: "Spices",
    title: "Whole & Ground Cumin",
    image: "/images/products/cumin.png",
    href: "/products/cumin",
  },
  {
    id: "g-5",
    category: "Dried Flowers",
    title: "Golden Calendula Petals",
    image: "/images/products/calendula.png",
    href: "/products/calendula",
  },
  {
    id: "g-6",
    category: "Botanicals",
    title: "Shade-Dried Moringa",
    image: "/images/products/moringa.png",
    href: "/products/moringa",
  },
];

const GALLERY_TEXT_LOCALES: Record<
  Language,
  { category: string; title: string }[]
> = {
  en: GALLERY_ITEMS.map(({ category, title }) => ({ category, title })),
  ar: [
    { category: "زهور مجففة", title: "كركديه أسواني قرمزي" },
    { category: "بذور", title: "بذور السمسم الذهبي" },
    { category: "أعشاب", title: "أوراق البردقوش المصري" },
    { category: "توابل", title: "كمون كامل ومطحون" },
    { category: "زهور مجففة", title: "بتلات الكالينديولا الذهبية" },
    { category: "نباتات طبية", title: "مورينجا مجففة بالظل" },
  ],
  de: [
    { category: "Trockenblumen", title: "Tiefroter Assuan-Hibiskus" },
    { category: "Saaten", title: "Goldene Sesamsaat" },
    { category: "Kräuter", title: "Ägyptischer Majoran" },
    { category: "Gewürze", title: "Ganzer & gemahlener Kreuzkümmel" },
    { category: "Trockenblumen", title: "Goldene Calendula-Blüten" },
    { category: "Botanicals", title: "Schattengetrocknete Moringa" },
  ],
  fr: [
    { category: "Fleurs Séchées", title: "Calices d'Hibiscus Pourpre" },
    { category: "Graines", title: "Graines de Sésame Doré" },
    { category: "Herbes", title: "Feuilles de Marjolaine d'Égypte" },
    { category: "Épices", title: "Cumin Entier & Moulu" },
    { category: "Fleurs Séchées", title: "Pétales de Calendula Dorés" },
    { category: "Plantes", title: "Moringa Séchée à l'Ombre" },
  ],
  es: [
    { category: "Flores Secas", title: "Cálices de Hibisco Carmesí" },
    { category: "Semillas", title: "Semillas de Sésamo Dorado" },
    { category: "Hierbas", title: "Hojas de Mejorana Egipcia" },
    { category: "Especias", title: "Comino Entero y Molido" },
    { category: "Flores Secas", title: "Pétalos de Caléndula Dorados" },
    { category: "Botánicos", title: "Moringa Secada a la Sombra" },
  ],
};

export const ACHIEVEMENTS = [
  { value: "51+", label: "Herbs, Spices & Seed Varieties" },
  { value: "99.5%", label: "Optical-Sorted Purity Standard" },
  { value: "45+", label: "Global Export Destinations" },
];

const ACHIEVEMENTS_LOCALES: Record<Language, { value: string; label: string }[]> = {
  en: ACHIEVEMENTS,
  ar: [
    { value: "51+", label: "صنفاً من الأعشاب والتوابل والبذور" },
    { value: "99.5%", label: "معيار نقاء الفرز الضوئي" },
    { value: "45+", label: "وجهة تصدير عالمية" },
  ],
  de: [
    { value: "51+", label: "Kräuter-, Gewürz- & Saatensorten" },
    { value: "99,5%", label: "Optische Sortierreinheit" },
    { value: "45+", label: "Globale Exportmärkte" },
  ],
  fr: [
    { value: "51+", label: "Variétés d'Herbes, Épices & Graines" },
    { value: "99,5%", label: "Standard de Pureté Optique" },
    { value: "45+", label: "Destinations Export Mondiales" },
  ],
  es: [
    { value: "51+", label: "Variedades de Hierbas, Especias y Semillas" },
    { value: "99,5%", label: "Estándar de Pureza Óptica" },
    { value: "45+", label: "Destinos Globales de Exportación" },
  ],
};

export function getLocalizedFaqs(lang: Language): FaqItem[] {
  return FAQ_LOCALES[lang] ?? FAQ_ITEMS;
}

export function getLocalizedTestimonials(lang: Language): TestimonialItem[] {
  return TESTIMONIAL_LOCALES[lang] ?? TESTIMONIALS;
}

export function getLocalizedGalleryItems(lang: Language): GalleryItem[] {
  const labels = GALLERY_TEXT_LOCALES[lang] ?? GALLERY_TEXT_LOCALES.en;
  return GALLERY_ITEMS.map((item, idx) => ({
    ...item,
    category: labels[idx]?.category ?? item.category,
    title: labels[idx]?.title ?? item.title,
  }));
}

export function getLocalizedAchievements(lang: Language) {
  return ACHIEVEMENTS_LOCALES[lang] ?? ACHIEVEMENTS;
}
