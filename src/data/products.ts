export type Category =
  | "Parfums"
  | "Montres"
  | "Bagagerie"
  | "Beauté"
  | "Maroquinerie"
  | "Lunetterie"
  | "Spiritueux";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number; // FCFA
  image: string;
  description: string;
  variant?: string;
  featured?: boolean;
  inStock?: boolean;
}

export const products: Product[] = [
  {
    id: "dior-sauvage-edp-100",
    name: "Sauvage Eau de Parfum",
    brand: "Dior",
    category: "Parfums",
    price: 62000,
    variant: "100 ml — EDP",
    featured: true,
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80",
    description:
      "Une fraîcheur radicale, un nom qui claque comme un coup de fouet. Sauvage est une composition libre et noble.",
  },
  {
    id: "chanel-n5-edp-50",
    name: "N°5 Eau de Parfum",
    brand: "Chanel",
    category: "Parfums",
    price: 78500,
    variant: "50 ml — EDP",
    featured: true,
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80",
    description:
      "L'icône absolue. Un bouquet floral aldéhydé légendaire, signature d'une féminité intemporelle.",
  },
  {
    id: "hermes-terre-edt-100",
    name: "Terre d'Hermès",
    brand: "Hermès",
    category: "Parfums",
    price: 71000,
    variant: "100 ml — EDT",
    featured: true,
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80",
    description:
      "Un récit symbolique qui explore la relation de l'homme à la terre, entre minéral et végétal.",
  },
  {
    id: "guerlain-mon-edp-50",
    name: "Mon Guerlain",
    brand: "Guerlain",
    category: "Parfums",
    price: 58000,
    variant: "50 ml — EDP",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=80",
    description: "Un hommage à la féminité moderne, lumineuse et sensuelle.",
  },
  {
    id: "tumi-alpha-bravo",
    name: "Alpha Bravo Backpack",
    brand: "Tumi",
    category: "Bagagerie",
    price: 185000,
    featured: true,
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80",
    description: "L'excellence du voyage, fonctionnalité et raffinement signés Tumi.",
  },
  {
    id: "lancome-vie-edp-75",
    name: "La Vie Est Belle",
    brand: "Lancôme",
    category: "Parfums",
    price: 67500,
    variant: "75 ml — EDP",
    featured: true,
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=900&q=80",
    description: "Un manifeste de bonheur en fragrance, gourmand et floral.",
  },
  {
    id: "boss-bottled-edp-100",
    name: "Boss Bottled",
    brand: "Boss",
    category: "Parfums",
    price: 54000,
    variant: "100 ml — EDP",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=900&q=80",
    description: "L'élégance masculine moderne, boisée et raffinée.",
  },
  {
    id: "cartier-declaration-edt-100",
    name: "Déclaration",
    brand: "Cartier",
    category: "Parfums",
    price: 89000,
    variant: "100 ml — EDT",
    featured: true,
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?auto=format&fit=crop&w=900&q=80",
    description: "Une déclaration d'amour signée Jean-Claude Ellena.",
  },
  {
    id: "bvlgari-man-wood-edp-100",
    name: "Man Wood Essence",
    brand: "Bvlgari",
    category: "Parfums",
    price: 64500,
    variant: "100 ml — EDP",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1610461888750-10bfc601b874?auto=format&fit=crop&w=900&q=80",
    description: "Une essence boisée intense, racée et contemporaine.",
  },
  {
    id: "givenchy-interdit-edp-50",
    name: "L'Interdit",
    brand: "Givenchy",
    category: "Parfums",
    price: 59000,
    variant: "50 ml — EDP",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=900&q=80",
    description: "L'audace florale d'un parfum culte, réinventé.",
  },
  {
    id: "mauboussin-promise",
    name: "Promise Me",
    brand: "Mauboussin",
    category: "Parfums",
    price: 53000,
    variant: "90 ml — EDP",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=900&q=80",
    description: "Une promesse de tendresse, fruitée et florale.",
  },
  {
    id: "kenzo-flower-edp-50",
    name: "Flower by Kenzo",
    brand: "Kenzo",
    category: "Parfums",
    price: 48000,
    variant: "50 ml — EDP",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1599733589046-8a35aef4ff70?auto=format&fit=crop&w=900&q=80",
    description: "Un coquelicot poudré, signature poétique de la maison Kenzo.",
  },
  {
    id: "rayban-aviator",
    name: "Aviator Classic",
    brand: "Ray-Ban",
    category: "Lunetterie",
    price: 95000,
    featured: true,
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80",
    description: "L'icône intemporelle de l'aviation, monture dorée légendaire.",
  },
  {
    id: "moet-imperial-brut-75",
    name: "Impérial Brut",
    brand: "Moët & Chandon",
    category: "Spiritueux",
    price: 35000,
    variant: "75 cl",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=900&q=80",
    description: "Le champagne emblématique de la maison Moët, festif et raffiné.",
  },
  {
    id: "hennessy-vsop-70",
    name: "VSOP Privilège",
    brand: "Hennessy",
    category: "Spiritueux",
    price: 42000,
    variant: "70 cl",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=900&q=80",
    description: "Le cognac de référence, équilibre parfait de finesse et de caractère.",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const featuredProducts = () => products.filter((p) => p.featured);
export const productsByCategory = (cat: string) =>
  products.filter((p) => p.category.toLowerCase() === cat.toLowerCase());
export const productsByBrand = (brand: string) =>
  products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());

export const formatPrice = (price: number) =>
  `${price.toLocaleString("fr-FR")} FCFA`;
