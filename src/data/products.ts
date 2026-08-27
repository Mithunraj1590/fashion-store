export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  gallery?: string[];
  composition?: string;
  fit?: string;
  care?: string;
  details?: string[];
  designerNote?: string;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Structured Blazer",
    price: 295,
    description:
      "A sharply tailored blazer with clean architectural lines and an assertive silhouette designed for day-to-night transitions.",
    image: "/images/blog1 (1).png",
    gallery: [
      "/images/blog1 (1).png",
      "/images/shop-collage-1.jpg",
      "/images/about-designer.jpg",
    ],
    category: "Outerwear",
    composition: "100% Virgin Wool Crepe with Cupro lining",
    fit: "Structured shoulder silhouette, tailored regular fit.",
    care: "Specialist dry clean only. Cool iron on reverse.",
    details: [
      "Subtly padded architectural shoulders",
      "Concealed single-breasted horn button closure",
      "Dual interior jet pockets and archival satin piping",
      "Double back vent for effortless movement",
    ],
    designerNote:
      "This piece anchors our seasonal capsule—combining razor-sharp lines with quiet ease.",
  },
  {
    id: "p2",
    name: "Draped Shirt",
    price: 180,
    description:
      "Lightweight draped shirt crafted from fluid Italian modal-silk for graceful movement and layered editorial styling.",
    image: "/images/blog1 (2).png",
    gallery: [
      "/images/blog1 (2).png",
      "/images/shop-collage-2.jpg",
      "/images/upcoming-2.jpg",
    ],
    category: "Tops",
    composition: "70% Organic Silk, 30% Fine Modal",
    fit: "Fluid, relaxed drape. Model wears size M.",
    care: "Delicate dry clean or hand wash cold. Flat dry in shade.",
    details: [
      "Asymmetric gathered draped neckline",
      "Extended French cuffs with mother-of-pearl buttons",
      "Curved hemline tailored for tucking or loose drape",
      "Ultralight weight with soft luminous luster",
    ],
    designerNote:
      "Designed to catch light and motion, creating subtle shadows as you walk through the city.",
  },
  {
    id: "p3",
    name: "Textured Trousers",
    price: 240,
    description:
      "Wide-leg trousers crafted from woven textured wool with deep front pleats and a commanding, fluid construction.",
    image: "/images/blog1 (3).png",
    gallery: [
      "/images/blog1 (3).png",
      "/images/shop-collage-3.jpg",
      "/images/upcoming-3.jpg",
    ],
    category: "Bottoms",
    composition: "90% Textured Worsted Wool, 10% Linen Blend",
    fit: "High-rise waist, wide fluid leg silhouette.",
    care: "Dry clean only. Steam refresh recommended.",
    details: [
      "Deep double front pleats for fluid volume",
      "Adjustable waistband side tabs with brushed silver buckles",
      "Two slanted side pockets and rear welt pockets",
      "Full drop break at the ankle",
    ],
    designerNote:
      "A testament to understated proportions—striking when paired with sharp tailoring.",
  },
  {
    id: "p4",
    name: "Archive Coat",
    price: 420,
    description:
      "Longline archive-inspired overcoat with double-face heavy wool, understated minimalist lapels, and protective storm flap.",
    image: "/images/blog1 (4).png",
    gallery: [
      "/images/blog1 (4).png",
      "/images/shop-collage-4.jpg",
      "/images/lookbook-2.jpg",
    ],
    category: "Outerwear",
    composition: "100% Double-Faced Cashmere & Melton Wool",
    fit: "Oversized cocoon silhouette designed for heavy layering.",
    care: "Professional luxury garment care only.",
    details: [
      "Full floor-skimming longline cut",
      "Concealed placket with heavy-duty snap fastenings",
      "Deep storm-guard collar with throat latch",
      "Generous patch pockets lined in thermal brushed cotton",
    ],
    designerNote:
      "Our warmest statement piece, built for cold evening walks and timeless endurance.",
  },
  {
    id: "p5",
    name: "Evening Knit",
    price: 210,
    description:
      "Fine-gauge evening knit sweater with a sculpted minimalist neckline and elongated ribbed sleeves.",
    image: "/images/blog1 (5).png",
    gallery: [
      "/images/blog1 (5).png",
      "/images/shop-collage-5.jpg",
      "/images/upcoming-5.jpg",
    ],
    category: "Knitwear",
    composition: "80% Fine Merino, 20% Mulberry Silk",
    fit: "Sculpted slim fit with natural stretch.",
    care: "Hand wash cold with wool detergent. Reshape while damp.",
    details: [
      "Seamless 18-gauge Italian circular knit",
      "Ribbed mock collar with clean edge finish",
      "Thumbhole cuff extensions for refined layering",
      "Zero pilling finish technology",
    ],
    designerNote:
      "Second-skin luxury engineered for crisp evening weather.",
  },
  {
    id: "p6",
    name: "Utility Skirt",
    price: 165,
    description:
      "Modern utility skirt balancing architectural utility pockets with an editorial A-line midi drape.",
    image: "/images/bg1.png",
    gallery: [
      "/images/bg1.png",
      "/images/shop-collage-6.jpg",
      "/images/lookbook-3.jpg",
    ],
    category: "Bottoms",
    composition: "100% Compact Technical Cotton Twill",
    fit: "Mid-rise, A-line structured drape.",
    care: "Machine wash cold delicate. Hang dry.",
    details: [
      "Cargo-inspired modular pleated patch pockets",
      "Removable matte webbing belt with industrial buckle",
      "Deep front walking split for mobility",
      "Reinforced topstitch detailing",
    ],
    designerNote:
      "Industrial codes refined for an elevated metropolitan wardrobe.",
  },
];

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}
