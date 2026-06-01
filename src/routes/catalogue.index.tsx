import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

export const Route = createFileRoute("/catalogue/")({
  head: () => ({
    meta: [
      { title: "Catalogue — LPV" },
      { name: "description", content: "Découvrez notre catalogue complet : parfums, montres, bagagerie, beauté, spiritueux et plus." },
      { property: "og:title", content: "Catalogue — La Parfumerie en Ville" },
      { property: "og:url", content: "/catalogue" },
    ],
    links: [{ rel: "canonical", href: "/catalogue" }],
  }),
  component: CataloguePage,
});

function CataloguePage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"new" | "asc" | "desc">("new");

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase()),
    );
    if (sort === "asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [search, sort]);

  return (
    <PageTransition>
      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20">
        <div className="container-lpv text-center">
          <span className="small-caps text-gold">Notre collection</span>
          <h1 className="editorial-heading text-5xl md:text-6xl text-ivory mt-3">
            Notre <span className="italic">Catalogue</span>
          </h1>
          <p className="text-ivory/60 mt-4 max-w-xl mx-auto">
            Une sélection rigoureuse de produits authentiques signés par les plus grandes maisons.
          </p>
        </div>
      </section>

      <section className="py-10 bg-charcoal sticky top-20 z-30 border-b border-[color:var(--gold)]/15">
        <div className="container-lpv space-y-6">
          <div className="flex flex-wrap gap-2 justify-center">
            <Link
              to="/catalogue"
              className="px-4 py-2 text-xs small-caps border border-gold text-gold"
            >
              Tout
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/catalogue/$category"
                params={{ category: c.slug }}
                className="px-4 py-2 text-xs small-caps border border-[color:var(--gold)]/30 text-ivory/70 hover:border-gold hover:text-gold transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ivory/40" />
              <input
                placeholder="Rechercher une marque ou un produit"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-black border border-[color:var(--gold)]/30 text-ivory pl-11 pr-4 py-3 focus:border-gold outline-none text-sm"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-sm small-caps"
            >
              <option value="new">Nouveautés</option>
              <option value="asc">Prix croissant</option>
              <option value="desc">Prix décroissant</option>
            </select>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0A0A0A] min-h-[60vh]">
        <div className="container-lpv">
          {filtered.length === 0 ? (
            <p className="text-center text-ivory/60 py-24">Aucun produit ne correspond à votre recherche.</p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
