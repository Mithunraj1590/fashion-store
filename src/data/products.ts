export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Structured Blazer",
    price: 295,
    description:
      "A sharply tailored blazer with clean lines and a modern silhouette for day-to-night wear.",
    image: "/images/blog1 (1).png",
    category: "Outerwear",
  },
  {
    id: "p2",
    name: "Draped Shirt",
    price: 180,
    description:
      "Lightweight draped shirt crafted for elegant movement and refined layering.",
    image: "/images/blog1 (2).png",
    category: "Tops",
  },
  {
    id: "p3",
    name: "Textured Trousers",
    price: 240,
    description:
      "Wide-leg trousers with subtle texture and fluid construction.",
    image: "/images/blog1 (3).png",
    category: "Bottoms",
  },
  {
    id: "p4",
    name: "Archive Coat",
    price: 420,
    description:
      "Longline archive-inspired coat with understated details and structured drape.",
    image: "/images/blog1 (4).png",
    category: "Outerwear",
  },
  {
    id: "p5",
    name: "Evening Knit",
    price: 210,
    description:
      "Soft evening knit with a close fit and minimalist neckline.",
    image: "/images/blog1 (5).png",
    category: "Knitwear",
  },
  {
    id: "p6",
    name: "Utility Skirt",
    price: 165,
    description:
      "A utility skirt balancing function and editorial form.",
    image: "/images/bg1.png",
    category: "Bottoms",
  },
];

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

