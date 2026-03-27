export type Category = "women" | "men";
export type Tag = "new" | "sale" | "bestseller";

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: Category;
  price: number;
  originalPrice?: number;
  image: string;
  tags: Tag[];
  description: string;
  sizes: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Noir Silk Blouse",
    brand: "ARUMI",
    category: "women",
    price: 189,
    image: "/assets/generated/product-1.dim_600x700.jpg",
    tags: ["bestseller"],
    description:
      "Crafted from pure mulberry silk, this blouse drapes with effortless elegance. The noir hue lends a sophisticated edge to any ensemble, transitioning seamlessly from boardroom to evening soiree.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 2,
    name: "Ivory Cashmere Coat",
    brand: "ARUMI",
    category: "women",
    price: 420,
    originalPrice: 580,
    image: "/assets/generated/product-2.dim_600x700.jpg",
    tags: ["sale"],
    description:
      "Woven from the finest Grade-A cashmere, this ivory coat envelops you in unparalleled warmth and refinement. A timeless investment piece that only grows more beautiful with each season.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 3,
    name: "Velvet Wrap Dress",
    brand: "ARUMI",
    category: "women",
    price: 245,
    image: "/assets/generated/product-4.dim_600x700.jpg",
    tags: ["new"],
    description:
      "Deep velvet meets a figure-flattering wrap silhouette. This dress commands attention at every occasion, its rich texture catching the light in the most captivating way.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 4,
    name: "Tailored Linen Trousers",
    brand: "ARUMI",
    category: "women",
    price: 165,
    image: "/assets/generated/product-2.dim_600x700.jpg",
    tags: [],
    description:
      "Immaculately tailored from summer-weight linen, these trousers offer breathable luxury. The relaxed yet refined cut works beautifully styled with a tucked-in blouse or oversized knit.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 5,
    name: "Satin Evening Gown",
    brand: "ARUMI",
    category: "women",
    price: 390,
    image: "/assets/generated/product-4.dim_600x700.jpg",
    tags: [],
    description:
      "This floor-length satin gown is the embodiment of modern glamour. Its bias-cut silhouette skims the body beautifully, while the liquid drape of the fabric creates an unforgettable presence.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 6,
    name: "Classic White Shirt",
    brand: "ARUMI",
    category: "women",
    price: 110,
    image: "/assets/generated/product-1.dim_600x700.jpg",
    tags: [],
    description:
      "The foundation of any refined wardrobe. Cut from crisp Egyptian cotton with meticulous attention to proportion, this shirt elevates every outfit it's paired with.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 7,
    name: "Charcoal Wool Blazer",
    brand: "ARUMI",
    category: "men",
    price: 320,
    image: "/assets/generated/product-3.dim_600x700.jpg",
    tags: ["new"],
    description:
      "Structured in premium Italian wool with a subtle twill weave, this blazer brings sharp definition to any silhouette. Fully canvassed for a superior drape that improves with wear.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 8,
    name: "Navy Oxford Shirt",
    brand: "ARUMI",
    category: "men",
    price: 135,
    image: "/assets/generated/product-5.dim_600x700.jpg",
    tags: ["new"],
    description:
      "Woven from double-twisted Oxford cloth, this navy shirt offers remarkable depth of colour and texture. The slightly relaxed fit makes it equally polished tucked in or worn open.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 9,
    name: "Slim Fit Chinos",
    brand: "ARUMI",
    category: "men",
    price: 150,
    originalPrice: 195,
    image: "/assets/generated/product-5.dim_600x700.jpg",
    tags: ["sale"],
    description:
      "Cut in a contemporary slim silhouette from stretch-cotton chino fabric, these trousers move with you through the day while maintaining an impeccably tailored appearance.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 10,
    name: "Premium Trench Coat",
    brand: "ARUMI",
    category: "men",
    price: 480,
    image: "/assets/generated/product-3.dim_600x700.jpg",
    tags: ["bestseller"],
    description:
      "An icon reimagined. This double-breasted trench in water-resistant gabardine is the ultimate outerwear investment, equally commanding in the boardroom and on the city streets.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 11,
    name: "Merino Turtleneck",
    brand: "ARUMI",
    category: "men",
    price: 175,
    image: "/assets/generated/product-5.dim_600x700.jpg",
    tags: [],
    description:
      "Knitted from extra-fine Merino wool, this turtleneck provides supreme softness against the skin. The fitted ribbed construction delivers both warmth and a flattering, streamlined silhouette.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 12,
    name: "Tailored Dress Pants",
    brand: "ARUMI",
    category: "men",
    price: 210,
    image: "/assets/generated/product-3.dim_600x700.jpg",
    tags: [],
    description:
      "Precision-cut in a mid-weight Italian wool blend, these dress pants exemplify understated luxury. The subtle sheen of the fabric and knife-sharp crease speak volumes without saying a word.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  // New Products
  {
    id: 13,
    name: "Beige Trench Coat",
    brand: "ARUMI",
    category: "women",
    price: 395,
    image: "/assets/generated/product-6.dim_600x700.jpg",
    tags: ["new", "bestseller"],
    description:
      "A modern take on the heritage trench. Crafted in a warm beige twill with a belted waist and storm flap, this coat is the ultimate layering piece for transitional seasons.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 14,
    name: "Black Midi Skirt",
    brand: "ARUMI",
    category: "women",
    price: 155,
    image: "/assets/generated/product-8.dim_600x700.jpg",
    tags: ["new"],
    description:
      "Cut to a sophisticated midi length in smooth matte fabric, this skirt transitions effortlessly from day meetings to evening occasions. A true wardrobe essential.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 15,
    name: "Cream Knit Cardigan",
    brand: "ARUMI",
    category: "women",
    price: 195,
    originalPrice: 250,
    image: "/assets/generated/product-1.dim_600x700.jpg",
    tags: ["sale"],
    description:
      "Languid and luxurious, this oversized cardigan in cream bouclé knit wraps you in softness. Layer over a silk slip dress or wear alone — both equally chic.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 16,
    name: "Printed Maxi Dress",
    brand: "ARUMI",
    category: "women",
    price: 275,
    image: "/assets/generated/product-4.dim_600x700.jpg",
    tags: ["new"],
    description:
      "An abstract floral print flows across fluid crepe fabric in this sweeping maxi dress. Adjustable straps and a V-neckline lend versatility to this statement piece.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 17,
    name: "Structured Leather Belt",
    brand: "ARUMI",
    category: "women",
    price: 89,
    image: "/assets/generated/product-2.dim_600x700.jpg",
    tags: ["bestseller"],
    description:
      "Full-grain Italian leather, a gold-tone buckle, and impeccable stitching — this belt is the finishing touch that elevates any look from polished to perfected.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 18,
    name: "Camel Cashmere Sweater",
    brand: "ARUMI",
    category: "men",
    price: 230,
    image: "/assets/generated/product-7.dim_600x700.jpg",
    tags: ["new", "bestseller"],
    description:
      "Spun from two-ply Scottish cashmere in a warm camel tone, this crewneck sweater delivers unbeatable softness and natural warmth. A versatile staple for refined dressing.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 19,
    name: "Navy Slim Suit Jacket",
    brand: "ARUMI",
    category: "men",
    price: 440,
    image: "/assets/generated/product-9.dim_600x700.jpg",
    tags: ["new"],
    description:
      "A refined slim-fit jacket in deep navy wool twill. Half-canvas construction ensures a fluid drape, while patch pockets and subtle contrast lining add a modern edge.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 20,
    name: "Linen Summer Shirt",
    brand: "ARUMI",
    category: "men",
    price: 120,
    originalPrice: 160,
    image: "/assets/generated/product-5.dim_600x700.jpg",
    tags: ["sale"],
    description:
      "Stone-washed pure linen gives this relaxed shirt an effortlessly lived-in feel. The slightly boxy cut and chest pocket make it ideal for warm-weather dressing at its most elegant.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 21,
    name: "Ribbed Polo Shirt",
    brand: "ARUMI",
    category: "men",
    price: 98,
    image: "/assets/generated/product-3.dim_600x700.jpg",
    tags: ["new"],
    description:
      "Crafted from a cotton-modal blend with subtle ribbed texture, this polo bridges the gap between smart and casual with authority. The refined collar and clean lines say everything.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 22,
    name: "Leather Weekend Bag",
    brand: "ARUMI",
    category: "men",
    price: 360,
    image: "/assets/generated/product-7.dim_600x700.jpg",
    tags: ["bestseller"],
    description:
      "Hand-stitched from full-grain vegetable-tanned leather, this duffle ages beautifully with use. Spacious enough for a weekend away, refined enough to carry into any room.",
    sizes: ["One Size"],
  },
];

export function getProductsByCategory(category: Category) {
  return products.filter((p) => p.category === category);
}

export function getProductsByTag(tag: Tag) {
  return products.filter((p) => p.tags.includes(tag));
}
