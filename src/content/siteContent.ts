export type ProductSlug = "hand-sanitizer" | "paracetamol";

export interface ProductVariant {
  label: string;
  packSize?: string;
  note?: string;
  price?: string;
  carton?: string;
  category?: "retail" | "bulk";
  imageSrc?: string;
}

export interface ProductContent {
  slug: ProductSlug;
  name: string;
  shortDescription: string;
  heroSummary: string;
  detailedDescription?: string;
  keyHighlights: string[];
  usageOrIndication: string[];
  complianceNote: string;
  pricingMode: "public" | "enquiry";
  variants: ProductVariant[];
  image: string;
  tier?: "flagship" | "rd";
}

export interface SalesChannel {
  key: string;
  title: string;
  description: string;
  offerings: string[];
}

const createImageUrl = (
  prompt: string,
  imageSize: "square_hd" | "square" | "portrait_4_3" | "portrait_16_9" | "landscape_4_3" | "landscape_16_9",
) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`;

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  image: string;
}

export const siteMeta = {
  name: "Sanjivani Pharma",
  tagline: "Pure Protection, Every Drop.",
  logoImage: "/images/Sanjivani Logo.avif",
  groupLogoImage: "/images/SANJIVANI GROUP LOGO - JAN 2023.png",
  parent:
    "Manufactured by Sahkar Maharshi Shankarrao Kolhe Sahkari Sakhar Karkhana, Kopargaon.",
  description:
    "A professionally presented pharma manufacturing website focused on Sanjivani Hand Sanitizer, institutional trust, product clarity, and procurement enquiries.",
  location: "Kopargaon, Maharashtra, India",
  heroImage: "/images/products/sanitizer/All-products,.avif",
  homeHeroBanner: createImageUrl(
    "cinematic wide banner of premium pharmaceutical hand sanitizer bottles arranged artistically on warm cream surface, soft warm studio lighting, shallow depth of field, editorial quality editorial product photography, terracotta and sage accents, no text, no watermark, no logos",
    "landscape_16_9",
  ),
  plantImage: createImageUrl(
    "interior of a clean pharmaceutical research and development plant, stainless equipment, bright natural and studio light mix, realistic corporate website photography, India, no text, no watermark",
    "landscape_16_9",
  ),
  rdLabImage: createImageUrl(
    "pharmaceutical research laboratory with scientists in white coats, modern lab equipment, glassware, microscope, warm soft lighting, editorial documentary style, no text, no watermark",
    "landscape_16_9",
  ),
  founderImage: "/images/founder image.png",
  founderName: "Sahkar Maharshi Shankarrao Kolhe",
  founderTitle: "Founder, The Sanjivani (Takli) Sahakari Sakhar Karkhana",
};

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const trustSignals = [
  { label: "R&D Plant Inauguration", value: "Established manufacturing heritage" },
  { label: "Product Formulation", value: "Ethanol-based hygiene range" },
  { label: "Application Versatility", value: "Hand hygiene & surface disinfection" },
  { label: "Commercial Reach", value: "Retail, wholesale & institutional supply" },
];

export const trustPillars = [
  {
    key: "quality",
    title: "Pharma-Grade Quality",
    description:
      "Manufactured under strict GMP (Good Manufacturing Practices) standards.",
  },
  {
    key: "protection",
    title: "Effective Protection",
    description:
      "Formulated with WHO-recommended alcohol concentration for maximum germ defense.",
  },
  {
    key: "skin-friendly",
    title: "Skin-Friendly",
    description:
      "Enriched with moisturizers to prevent dryness and keep hands soft.",
  },
  {
    key: "trusted",
    title: "Trusted by Professionals",
    description:
      "Used in hospitals, clinics, and workplaces across industries.",
  },
];

export const salesChannels: SalesChannel[] = [
  {
    key: "retail",
    title: "Retail Supply",
    description:
      "Pharmacy-ready packs for direct consumer access across medical stores and retail outlets.",
    offerings: [
      "Hand sanitizer in multiple pack sizes",
      "Consumer-ready packaging with MRP",
      "Display cartons for pharmacy counters",
      "Regular replenishment & stock support",
    ],
  },
  {
    key: "wholesale",
    title: "Wholesale & Stockist",
    description:
      "Carton-level and pallet-level supply for distributors, stockists, and regional wholesale networks.",
    offerings: [
      "Bulk carton quantities per SKU",
      "Wholesale pricing structures",
      "Region-wise stockist allocation",
      "Consolidated dispatch & logistics",
    ],
  },
  {
    key: "institutional",
    title: "Institutional & Bulk",
    description:
      "Dedicated supply channels for hospitals, clinics, corporate campuses, hospitality, and government institutions.",
    offerings: [
      "50 litre & 100 litre bulk packs",
      "Custom procurement & tender support",
      "Institutional-grade documentation",
      "Scheduled delivery & reorder cycles",
    ],
  },
];

export const products: ProductContent[] = [
  {
    slug: "hand-sanitizer",
    name: "Sanjivani Hand Sanitizer",
    shortDescription: "Pure Protection, Every Drop. Pharma-grade hand sanitizer manufactured under strict GMP standards with WHO-recommended alcohol concentration.",
    heroSummary:
      "Pure Protection, Every Drop. Formulated with WHO-recommended alcohol concentration for maximum germ defense. Pharma-grade quality manufactured under strict GMP standards, enriched with moisturizers to keep hands soft — trusted by hospitals, clinics, and workplaces across industries.",
    detailedDescription:
      "Sanjivani Hand Sanitizer — Pure Protection, Every Drop. A specially formulated ethanol-based disinfectant manufactured under strict GMP (Good Manufacturing Practices) standards. Formulated with WHO-recommended alcohol concentration for maximum germ defense against bacteria, fungi, and viruses. Enriched with moisturizers to prevent dryness and keep hands soft. It is used without water by applying on the palm and rubbing across the back of the hands, drying instantly with a non-sticky feeling. It can also be used for disinfecting surfaces such as gym equipment, toilet seats, and other touch surfaces by applying on cotton or cloth and wiping the area. Trusted by professionals across hospitals, clinics, and workplaces. Manufactured by Sahkar Maharshi Shankarrao Kolhe Sahkari Sakhar Karkhana, Kopargaon, each batch undergoes rigorous quality checks before delivery to clients.",
    keyHighlights: [
      "Pharma-Grade Quality: Manufactured under strict GMP standards",
      "Effective Protection: WHO-recommended alcohol concentration for maximum germ defense",
      "Skin-Friendly: Enriched with moisturizers to prevent dryness and keep hands soft",
      "Trusted by Professionals: Used in hospitals, clinics, and workplaces across industries",
    ],
    usageOrIndication: [
      "Apply directly on the palm and rub across the back of the hands. No water is required.",
      "For disinfecting surfaces, apply on cotton or cloth and wipe the area to be disinfected.",
      "Suitable for facilities, commercial spaces, institutions, and day-to-day hygiene use.",
    ],
    complianceNote:
      "The sanitizer undergoes rigorous quality checks before delivery to clients. Any additional regulatory or certification claims should be published only after final approval.",
    pricingMode: "public",
    variants: [
      { label: "5 Litre", packSize: "5 litre", category: "retail", imageSrc: "/images/products/sanitizer/5-litre.avif" },
      { label: "1 Litre", packSize: "1 litre", category: "retail", imageSrc: "/images/products/sanitizer/1-litre.avif" },
      { label: "500 ml", packSize: "500 ml", carton: "1 box contains 48 units", category: "retail", imageSrc: "/images/products/sanitizer/500-ml.avif" },
      { label: "200 ml", packSize: "200 ml", carton: "1 box contains 36 units", category: "retail", imageSrc: "/images/products/sanitizer/200-ml.avif" },
      { label: "180 ml", packSize: "180 ml", carton: "1 box contains 48 units", category: "retail", imageSrc: "/images/products/sanitizer/180-ml.avif" },
      { label: "90 ml", packSize: "90 ml", carton: "1 box contains 100 units", category: "retail", imageSrc: "/images/products/sanitizer/90-ml.avif" },
      { label: "Bulk Packs", packSize: "50 litre and 100 litre", note: "Available for institutional and wholesale supply.", category: "bulk", imageSrc: "/images/products/sanitizer/50-litre.png" },
    ],
    image: "/images/products/sanitizer/All-products,.avif",
    tier: "flagship",
  },
  {
    slug: "paracetamol",
    name: "Paracetamol",
    shortDescription: "Under active R&D — a core pharma formulation being refined for launch readiness.",
    heroSummary:
      "Positioned in the research and development pipeline as part of the company's broader pharmaceutical portfolio, with final formulation and pack details being finalized for compliance-led public release.",
    keyHighlights: [
      "Core analgesic formulation in R&D pipeline",
      "Retail blister and institutional pack designs under review",
      "Compliance-aligned documentation in progress",
      "Targeted for professional and distributor networks",
    ],
    usageOrIndication: [
      "Formulation, strength, and dosage guidance to be published with final approved labelling.",
      "Pack configuration and supply channels will be confirmed prior to public launch.",
      "Enquiries welcome from distributor and institutional partners for pipeline planning.",
    ],
    complianceNote:
      "All therapeutic language, strength specifications, and regulatory references will be aligned with approved manufacturing documentation and license requirements prior to public product listing.",
    pricingMode: "enquiry",
    variants: [
      { label: "Retail Blister", packSize: "Pending finalization", note: "Consumer-ready format — size and count under final review." },
      { label: "Institutional Pack", packSize: "Pending finalization", note: "Hospital and distributor supply format in design review." },
    ],
    image: "/images/products/sanitizer/paracetamol.png",
    tier: "rd",
  },

];

export const certifications = [
  {
    title: "Rigorous Quality Check Process",
    reference: "Manufacturing quality statement",
    detail:
      "Sanjivani Hand Sanitizer undergoes rigorous quality checks before delivery to clients.",
  },
  {
    title: "Ethanol-Based Disinfectant Formulation",
    reference: "Public product formulation note",
    detail:
      "Public messaging can state that the sanitizer is specially formulated as an ethanol-based disinfectant effective against bacteria, fungi, and viruses.",
  },
  {
    title: "Additional License References",
    reference: "Add when approved",
    detail:
      "Reserve this section for future GMP, license, or certification references once they are approved for public disclosure.",
  },
];

export const timeline: TimelineItem[] = [
  {
    year: "1962",
    title: "Sanjivani Group Founded",
    description:
      "The Sanjivani Group was established with a cooperative vision to strengthen local livelihoods through self-reliant institutions on the banks of the Godavari in Kopargaon — blessed by the legacy of Shirdi Sai Baba's land.",
    image: "/images/timeline/1.png",
  },
  {
    year: "1970s",
    title: "Cooperative Movement Expansion",
    description:
      "Sahkar Maharshi Shankarrao Kolhe led the growth of the cooperative movement across sugar, education, and rural development initiatives — building the institutional foundation that today supports pharma manufacturing.",
    image: "/images/timeline/2.png",
  },
  {
    year: "2000s",
    title: "Pharma Division Foundation",
    description:
      "Groundwork for the pharmaceutical division was laid with regulatory planning, facility design, and institutional partnerships — laying the blueprint for a quality-led manufacturing wing of the cooperative.",
    image: "/images/timeline/3.png",
  },
  {
    year: "2021",
    title: "R&D Plant Inauguration",
    description:
      "The Pharma Division R&D Plant was inaugurated by Hon'ble Shri. Shekharji Gaikwad So, Commissioner of Sugar on 7th July 2021, marking the formal launch of pharma-grade manufacturing within the cooperative fold.",
    image: "/images/timeline/4.png",
  },
  {
    year: "Today",
    title: "Active Sanitizer Supply & Portfolio Growth",
    description:
      "Sanjivani Hand Sanitizer is supplied in multiple pack sizes, from 90 ml up to 100 litre bulk formats, with retail, wholesale, and institutional supply support growing across Maharashtra.",
    image: "/images/timeline/5.png",
  },
];

export const contactDetails = {
  locationName: "The Sanjivani (Takli) Sahakari Sakhar Karkhana Ltd, Kopargaon",
  address:
    "Sahkar Maharshi Shankarrao Kolhe Sahkari Sakhar Kharkana, At. Sahajanandnagar, Post. Shingnapur, Tal. Kopargaon, Dist. Ahmednagar, Pin 423603, India",
  phone: "8411002741",
  secondaryPhone: "8411003064",
  note:
    "For product enquiries and supply discussions, contact the office numbers below or write to the company email.",
  email: "contact@sanjivaniedge.com",
  mapUrl:
    "https://www.google.com/maps?q=The%20Sanjivani%20(Takli)%20Sahakari%20Sakhar%20Karkhana%20Ltd%2C%20Kopargaon&output=embed",
};
