import type { Language } from "@/lib/i18n";
import type { BlogPost } from "../types/blog.types";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "egyptian-chamomile-harvest-quality-guide",
    title:
      "Egyptian Chamomile Harvest: Achieving Whole-Head Integrity & High Bisabolol Yield",
    excerpt:
      "Inside Falcon Herbs' gentle shade-drying and optical-sorting workflow in Fayoum that protects delicate chamomile flower heads for international herbal tea blenders.",
    day: "18",
    monthYear: "May, 26",
    author: "Dr. Karim Mansour",
    commentsCount: 24,
    category: "Dried Flowers",
    image: "/images/products/chamomile.png",
    featured: true,
  },
  {
    slug: "essential-oil-preservation-in-dried-herbs",
    title: "Preserving Essential Oils in Sun-Dried Basil, Mint & Marjoram",
    excerpt:
      "How controlled moisture thresholds and steam-sterilization curves keep volatile aromas intact from harvest to destination port.",
    day: "09",
    monthYear: "Apr, 26",
    author: "Nourhan El-Sayed",
    commentsCount: 16,
    category: "Processing",
    image: "/images/products/basil.png",
  },
  {
    slug: "optical-sorting-for-export-seeds",
    title: "Why 99.5% Purity Optical Sorting Matters for Anise, Fennel & Cumin",
    excerpt:
      "Meeting BRCGS and FDA import tolerances through multi-stage gravity separation, metal detection, and color sorting.",
    day: "27",
    monthYear: "Mar, 26",
    author: "Quality Assurance Team",
    commentsCount: 12,
    category: "Food Safety",
    image: "/images/products/anise.png",
  },
];

const BLOG_TRANSLATIONS: Record<
  string,
  Partial<Record<Language, { title: string; excerpt: string; category: string }>>
> = {
  "egyptian-chamomile-harvest-quality-guide": {
    ar: {
      title: "حصاد البابونج المصري: الحفاظ على سلامة الرأس الكامل وأعلى نسبة بيسابولول",
      excerpt:
        "داخل خطوط التجفيف في الظل والفرز الضوئي بمزارع الفيوم لحماية أزهار البابونج الحساسة لصناع شاي الأعشاب عالمياً.",
      category: "الزهور المجففة",
    },
    de: {
      title: "Ägyptische Kamillenernte: Ganze Blütenköpfe & hoher Bisabolol-Gehalt",
      excerpt:
        "Einblick in schonende Schattentrocknung und optische Sortierung in Fayoum für internationale Kräuterteehersteller.",
      category: "Trockenblumen",
    },
    fr: {
      title: "Récolte de Camomille Égyptienne : Têtes Entières & Rendement en Bisabolol",
      excerpt:
        "Au cœur du séchage à l'ombre et du tri optique au Fayoum pour préserver les fleurs destinées aux maisons de thé.",
      category: "Fleurs Séchées",
    },
    es: {
      title: "Cosecha de Manzanilla Egipcia: Integridad Floral y Alto Bisabolol",
      excerpt:
        "Dentro del secado suave a la sombra y selección óptica en Fayoum para proteger las cabezas florales enteras.",
      category: "Flores Secas",
    },
  },
  "essential-oil-preservation-in-dried-herbs": {
    ar: {
      title: "الحفاظ على الزيوت العطرية في الريحان والنعناع والبردقوش المجفف بالشمس",
      excerpt:
        "كيف تحافظ مستويات الرطوبة الدقيقة ومنحنيات التعقيم بالبخار على الروائح الطيارة من الحصاد إلى ميناء الوصول.",
      category: "المعالجة",
    },
    de: {
      title: "Erhalt ätherischer Öle bei sonnengetrocknetem Basilikum, Minze & Majoran",
      excerpt:
        "Wie präzise Restfeuchte und Dampfsterilisation flüchtige Aromen von der Ernte bis zum Zielhafen bewahren.",
      category: "Verarbeitung",
    },
    fr: {
      title: "Préserver les Huiles Essentielles du Basilic, Menthe & Marjolaine",
      excerpt:
        "Comment le contrôle d'humidité et la stérilisation vapeur conservent les arômes volatils jusqu'au port.",
      category: "Traitement",
    },
    es: {
      title: "Preservación de Aceites Esenciales en Albahaca, Menta y Mejorana",
      excerpt:
        "Cómo los umbrales de humedad y esterilización a vapor protegen los aromas volátiles hasta el puerto de destino.",
      category: "Procesamiento",
    },
  },
  "optical-sorting-for-export-seeds": {
    ar: {
      title: "أهمية الفرز الضوئي بنسبة نقاء 99.5% لبذور اليانسون والشمر والكمون",
      excerpt:
        "تلبية اشتراطات BRCGS و FDA عبر الفصل بالجاذبية وكشف المعادن والفرز اللوني الضوئي متعدد المراحل.",
      category: "سلامة الغذاء",
    },
    de: {
      title: "Warum optische 99,5%-Sortierung für Anis, Fenchel & Kreuzkümmel zählt",
      excerpt:
        "Erfüllung strenger BRCGS- und FDA-Toleranzen durch Schwerkraftabscheidung, Metalldetektion und Farbsortierung.",
      category: "Lebensmittelsicherheit",
    },
    fr: {
      title: "Pourquoi le Tri Optique à 99,5% Compte pour l'Anis, Fenouil & Cumin",
      excerpt:
        "Respecter les seuils BRCGS et FDA grâce au tri gravimétrique, détection métallique et tri couleur.",
      category: "Sécurité Alimentaire",
    },
    es: {
      title: "Por qué la Selección Óptica al 99,5% Importa en Anís, Hinojo y Comino",
      excerpt:
        "Cumpliendo tolerancias BRCGS y FDA mediante separación por gravedad, detección de metales y selección óptica.",
      category: "Seguridad Alimentaria",
    },
  },
};

export function getLocalizedBlogPosts(lang: Language): BlogPost[] {
  return BLOG_POSTS.map((post) => {
    const tr = BLOG_TRANSLATIONS[post.slug]?.[lang];
    return tr
      ? {
          ...post,
          title: tr.title,
          excerpt: tr.excerpt,
          category: tr.category,
        }
      : post;
  });
}
