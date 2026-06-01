import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getBrand } from "@/data/brands";
import { productsByBrand } from "@/data/products";

export const Route = createFileRoute("/brand/$slug")({
  loader: ({ params }) => {
    const b = getBrand(params.slug);
    if (!b) throw notFound();
    return b;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name} — LPV` },
      { name: "description", content: `Découvrez la maison ${loaderData?.name} chez La Parfumerie en Ville à Lomé.` },
      { property: "og:title", content: `${loaderData?.name} — LPV` },
      { property: "og:url", content: `/brand/${loaderData?.slug}` },
    ],
    links: [{ rel: "canonical", href: `/brand/${loaderData?.slug}` }],
  }),
  component: BrandPage,
  notFoundComponent: () => (
    <div className="pt-40 text-center">
      <h1 className="font-display text-3xl text-ivory">Marque introuvable</h1>
      <Link to="/univers" className="btn-outline-gold mt-6">Voir nos marques</Link>
    </div>
  ),
});

function BrandPage() {
  const brand = Route.useLoaderData();
  const list = productsByBrand(brand.name);

  return (
    <PageTransition>
      <section className="pt-40 pb-20 bg-charcoal border-b border-[color:var(--gold)]/20 text-center relative overflow-hidden">
        <div className="hero-shimmer" />
        <div className="container-lpv relative">
          <span className="small-caps text-gold">{brand.category}</span>
          <h1 className="editorial-heading text-6xl md:text-8xl text-ivory mt-4">
            <span className="italic">{brand.name}</span>
          </h1>
          {brand.tagline && (
            <p className="text-ivory/70 mt-4 max-w-xl mx-auto">{brand.tagline}</p>
          )}
        </div>
      </section>

      <section className="py-16 bg-[#0A0A0A] min-h-[40vh]">
        <div className="container-lpv">
          {list.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-ivory/60 mb-2">Notre sélection {brand.name} est disponible en boutique.</p>
              <p className="text-ivory/50 mb-8 text-sm">Contactez-nous pour découvrir les références en stock.</p>
              <WhatsAppButton
                message={`Bonjour, je souhaite découvrir la sélection ${brand.name} disponible chez LPV.`}
              />
            </div>
          ) : (
            <>
              <h2 className="font-display text-2xl text-ivory mb-8">
                Sélection <span className="text-gold">{brand.name}</span>
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {list.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
