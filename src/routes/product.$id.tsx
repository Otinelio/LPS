import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Heart, MapPin, ChevronLeft } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getProduct, products, formatPrice } from "@/data/products";
import { useWishlist } from "@/store/wishlist";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const p = getProduct(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.brand} ${loaderData?.name} — LPV` },
      { name: "description", content: loaderData?.description ?? "" },
      { property: "og:title", content: `${loaderData?.brand} ${loaderData?.name}` },
      { property: "og:description", content: loaderData?.description ?? "" },
      { property: "og:image", content: loaderData?.image ?? "" },
      { property: "og:url", content: `/product/${loaderData?.id}` },
      { property: "og:type", content: "product" },
    ],
    links: [{ rel: "canonical", href: `/product/${loaderData?.id}` }],
  }),
  component: ProductDetailPage,
  notFoundComponent: () => (
    <div className="pt-40 text-center">
      <h1 className="font-display text-3xl text-ivory">Produit introuvable</h1>
      <Link to="/catalogue" className="btn-outline-gold mt-6">Voir le catalogue</Link>
    </div>
  ),
});

function ProductDetailPage() {
  const product = Route.useLoaderData();
  const wishlist = useWishlist();
  const liked = wishlist.has(product.id);
  const related = products
    .filter((p) => p.id !== product.id && (p.brand === product.brand || p.category === product.category))
    .slice(0, 4);

  const message = `Bonjour, je suis intéressé(e) par le produit : ${product.name} de ${product.brand}. Pourriez-vous me donner plus d'informations ?`;

  return (
    <PageTransition>
      <section className="pt-32 pb-20 bg-[#0A0A0A]">
        <div className="container-lpv">
          <Link to="/catalogue" className="inline-flex items-center gap-2 small-caps text-ivory/60 hover:text-gold mb-10 transition-colors">
            <ChevronLeft className="h-4 w-4" /> Catalogue
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="bg-charcoal aspect-[4/5] overflow-hidden group">
              <img
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
            </div>

            <div className="flex flex-col">
              <span className="small-caps text-gold">{product.brand}</span>
              <h1 className="editorial-heading text-4xl md:text-5xl text-ivory mt-3">
                {product.name}
              </h1>
              {product.variant && (
                <p className="font-sans text-ivory/60 mt-3 text-sm tracking-wide">{product.variant}</p>
              )}
              <div className="gold-divider w-24 my-8" />
              <p className="text-ivory/75 leading-relaxed">{product.description}</p>

              <div className="mt-10">
                <span className="font-display text-4xl gold-gradient-text">
                  {formatPrice(product.price)}
                </span>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <WhatsAppButton message={message}>
                  Se renseigner via WhatsApp
                </WhatsAppButton>
                <button
                  onClick={() => wishlist.toggle(product.id)}
                  className={`btn-outline-gold ${liked ? "!bg-gold !text-black" : ""}`}
                >
                  <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
                  {liked ? "Dans ma sélection" : "Ajouter à ma sélection"}
                </button>
              </div>

              <div className="mt-10 p-5 border border-[color:var(--gold)]/30 bg-charcoal/50 flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-ivory text-sm">Disponible en boutique</p>
                  <p className="text-ivory/60 text-xs mt-1">Assivito & Millenium — Lomé</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-20 bg-charcoal">
          <div className="container-lpv">
            <h2 className="editorial-heading text-3xl md:text-4xl text-ivory mb-10">
              Vous aimerez <span className="italic text-gold">aussi</span>
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
