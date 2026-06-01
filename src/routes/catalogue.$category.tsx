import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { ProductCard } from "@/components/ProductCard";
import { getCategory, categories } from "@/data/categories";
import { productsByCategory } from "@/data/products";

export const Route = createFileRoute("/catalogue/$category")({
  loader: ({ params }) => {
    const cat = getCategory(params.category);
    if (!cat) throw notFound();
    return cat;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Catégorie"} — LPV` },
      { name: "description", content: loaderData?.description ?? "" },
      { property: "og:title", content: `${loaderData?.name} — LPV` },
      { property: "og:url", content: `/catalogue/${loaderData?.slug}` },
    ],
    links: [{ rel: "canonical", href: `/catalogue/${loaderData?.slug}` }],
  }),
  component: CategoryPage,
  notFoundComponent: () => (
    <div className="pt-40 text-center">
      <h1 className="font-display text-3xl text-ivory">Catégorie introuvable</h1>
      <Link to="/catalogue" className="btn-outline-gold mt-6">Voir le catalogue</Link>
    </div>
  ),
});

function CategoryPage() {
  const cat = Route.useLoaderData();
  const list = productsByCategory(cat.name);

  return (
    <PageTransition>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={cat.image} alt={cat.name} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-[#0A0A0A]" />
        </div>
        <div className="relative container-lpv text-center">
          <span className="small-caps text-gold">Catégorie</span>
          <h1 className="editorial-heading text-5xl md:text-7xl text-ivory mt-3">
            <span className="italic">{cat.name}</span>
          </h1>
          <p className="text-ivory/70 mt-4 max-w-xl mx-auto">{cat.description}</p>
          <div className="flex flex-wrap gap-2 justify-center mt-8">
            <Link to="/catalogue" className="px-4 py-2 text-xs small-caps border border-[color:var(--gold)]/30 text-ivory/70 hover:border-gold hover:text-gold transition-colors">
              Tout le catalogue
            </Link>
            {categories.filter((c) => c.slug !== cat.slug).slice(0, 5).map((c) => (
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
        </div>
      </section>

      <section className="py-16 bg-[#0A0A0A] min-h-[40vh]">
        <div className="container-lpv">
          {list.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-ivory/60 mb-6">Bientôt disponible dans notre catalogue en ligne.</p>
              <Link to="/contact" className="btn-outline-gold">Nous contacter</Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {list.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
