import {
  Sparkles,
  Watch,
  Briefcase,
  Palette,
  ShoppingBag,
  Glasses,
  Wine,
  type LucideIcon,
} from "lucide-react";

export interface CategoryDef {
  name: string;
  slug: string;
  icon: LucideIcon;
  description: string;
  image: string;
}

export const categories: CategoryDef[] = [
  {
    name: "Parfums",
    slug: "parfums",
    icon: Sparkles,
    description: "Les plus grandes maisons de parfumerie mondiale",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Montres",
    slug: "montres",
    icon: Watch,
    description: "Horlogerie d'exception et garde-temps de prestige",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Bagagerie",
    slug: "bagagerie",
    icon: Briefcase,
    description: "L'art du voyage signé par les meilleures maisons",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Beauté",
    slug: "beaute",
    icon: Palette,
    description: "Soins et maquillage des plus prestigieuses maisons",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Maroquinerie",
    slug: "maroquinerie",
    icon: ShoppingBag,
    description: "Sacs et accessoires en cuir d'exception",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Lunetterie",
    slug: "lunetterie",
    icon: Glasses,
    description: "Lunettes solaires et de vue de créateurs",
    image:
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Spiritueux",
    slug: "spiritueux",
    icon: Wine,
    description: "Champagnes, cognacs et spiritueux d'exception",
    image:
      "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=1600&q=80",
  },
];

export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug.toLowerCase());
