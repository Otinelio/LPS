export type BrandCategory =
  | "Parfumerie"
  | "Horlogerie"
  | "Maroquinerie & Bagagerie"
  | "Bijoux"
  | "Beauté";

export interface Brand {
  name: string;
  slug: string;
  category: BrandCategory;
  tagline?: string;
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const make = (name: string, category: BrandCategory, tagline?: string): Brand => ({
  name,
  slug: slug(name),
  category,
  tagline,
});

export const brands: Brand[] = [
  make("Dior", "Parfumerie", "Maison française d'excellence"),
  make("Chanel", "Parfumerie", "L'élégance intemporelle"),
  make("Hermès", "Parfumerie", "Artisanat parisien"),
  make("Guerlain", "Parfumerie", "Parfumeur depuis 1828"),
  make("Givenchy", "Parfumerie", "Couture & parfum"),
  make("Lancôme", "Parfumerie", "Beauté française"),
  make("Kenzo", "Parfumerie", "Poésie florale"),
  make("Bvlgari", "Parfumerie", "Joaillerie italienne"),
  make("Lacoste", "Parfumerie"),
  make("Boss", "Parfumerie"),
  make("Cerruti 1881", "Parfumerie"),
  make("Burberry", "Parfumerie"),
  make("Versace", "Parfumerie"),
  make("Paco Rabanne", "Parfumerie"),
  make("Carolina Herrera", "Parfumerie"),
  make("Jean Paul Gaultier", "Parfumerie"),
  make("Dolce & Gabbana", "Parfumerie"),
  make("Yves Saint Laurent", "Parfumerie"),
  make("Armani", "Parfumerie"),
  make("Valentino", "Parfumerie"),
  make("Viktor & Rolf", "Parfumerie"),
  make("Cartier", "Horlogerie", "Joaillier des rois"),
  make("Mauboussin", "Horlogerie", "Joaillerie parisienne"),
  make("Tumi", "Maroquinerie & Bagagerie", "L'art du voyage"),
  make("Louis Vuitton", "Maroquinerie & Bagagerie"),
  make("Majorica", "Bijoux", "Perles d'exception"),
  make("Dior Beauty", "Beauté"),
  make("Chanel Beauty", "Beauté"),
];

export const getBrand = (s: string) => brands.find((b) => b.slug === s);
export const brandsByCategory = (cat: BrandCategory) =>
  brands.filter((b) => b.category === cat);
