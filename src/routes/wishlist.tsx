import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, X, MessageCircle } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { useWishlist } from "@/store/wishlist";
import { products, formatPrice } from "@/data/products";
import { waLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Ma Sélection — LPV" },
      { name: "description", content: "Votre sélection personnelle de produits LPV." },
      { property: "og:url", content: "/wishlist" },
    ],
    links: [{ rel: "canonical", href: "/wishlist" }],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const wishlist = useWishlist();
  const items = products.filter((p) => wishlist.ids.includes(p.id));

  const sendAll = () => {
    if (items.length === 0) return;
    const lines = items
      .map((p, i) => `${i + 1}. ${p.brand} — ${p.name} (${formatPrice(p.price)})`)
      .join("\n");
    const msg = `Bonjour LPV, voici ma sélection :\n${lines}\n\nPourriez-vous m'aider à finaliser ma commande ?`;
    window.open(waLink(msg), "_blank");
  };

  return (
    <PageTransition>
      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20 text-center">
        <div className="container-lpv">
          <span className="small-caps text-gold">Mes envies</span>
          <h1 className="editorial-heading text-5xl md:text-7xl text-ivory mt-3">
            Ma <span className="italic">Sélection</span>
          </h1>
        </div>
      </section>

      <section className="py-16 bg-[#0A0A0A] min-h-[50vh]">
        <div className="container-lpv">
          {items.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-20 h-20 mx-auto border border-[color:var(--gold)]/30 rounded-full flex items-center justify-center mb-8">
                <Heart className="h-8 w-8 text-gold" />
              </div>
              <h2 className="font-display text-3xl text-ivory mb-3">Votre sélection est vide</h2>
              <p className="text-ivory/60 mb-8 max-w-md mx-auto">
                Parcourez notre catalogue et ajoutez vos coups de cœur pour les retrouver ici.
              </p>
              <Link to="/catalogue" className="btn-gold">Explorer le catalogue</Link>
            </div>
          ) : (
            <>
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-10 gap-4">
                <p className="text-ivory/70">
                  <span className="text-gold font-display text-2xl">{items.length}</span> {items.length > 1 ? "produits sélectionnés" : "produit sélectionné"}
                </p>
                <div className="flex gap-3">
                  <button onClick={() => wishlist.clear()} className="btn-outline-gold !py-2.5 !text-xs">Tout retirer</button>
                  <button onClick={sendAll} className="btn-gold !py-2.5 !text-xs">
                    <MessageCircle className="h-4 w-4" /> Envoyer via WhatsApp
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((p) => (
                  <div key={p.id} className="bg-charcoal flex gap-5 p-4 border border-[color:var(--gold)]/15 hover:border-gold transition-colors">
                    <Link to="/product/$id" params={{ id: p.id }} className="w-32 h-40 shrink-0 overflow-hidden bg-black">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1 flex flex-col py-2">
                      <span className="small-caps text-gold text-[10px]">{p.brand}</span>
                      <Link to="/product/$id" params={{ id: p.id }} className="font-display text-xl text-ivory hover:text-gold transition-colors mt-1">
                        {p.name}
                      </Link>
                      {p.variant && <span className="text-xs text-ivory/50 mt-1">{p.variant}</span>}
                      <span className="text-gold mt-auto">{formatPrice(p.price)}</span>
                    </div>
                    <button
                      onClick={() => wishlist.remove(p.id)}
                      className="self-start p-2 text-ivory/50 hover:text-gold transition-colors"
                      aria-label="Retirer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
