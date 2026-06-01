import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { brands, type BrandCategory } from "@/data/brands";

const filters: ("Toutes" | BrandCategory)[] = [
  "Toutes",
  "Parfumerie",
  "Horlogerie",
  "Maroquinerie & Bagagerie",
  "Bijoux",
  "Beauté",
];

export const Route = createFileRoute("/univers")({
  head: () => ({
    meta: [
      { title: "Univers des Marques — LPV" },
      { name: "description", content: "Plus de 100 grandes maisons mondiales authentiques distribuées à Lomé : Dior, Chanel, Hermès, Cartier, Tumi et bien d'autres." },
      { property: "og:title", content: "Nos Maisons de Luxe — LPV" },
      { property: "og:url", content: "/univers" },
    ],
    links: [{ rel: "canonical", href: "/univers" }],
  }),
  component: UniversPage,
});

function UniversPage() {
  const [active, setActive] = useState<(typeof filters)[number]>("Toutes");
  const list = active === "Toutes" ? brands : brands.filter((b) => b.category === active);

  return (
    <PageTransition>
      <section className="pt-32 pb-16 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20 text-center">
        <div className="container-lpv">
          <span className="small-caps text-gold">L'univers LPV</span>
          <h1 className="editorial-heading text-5xl md:text-7xl text-ivory mt-3">
            Nos Maisons <span className="italic">de Luxe</span>
          </h1>
          <p className="text-ivory/70 mt-6 max-w-2xl mx-auto leading-relaxed">
            La Parfumerie en Ville distribue exclusivement les produits authentiques de
            plus de cent grandes maisons mondiales.
          </p>
        </div>
      </section>

      <section className="py-12 bg-charcoal border-b border-[color:var(--gold)]/15 sticky top-20 z-30">
        <div className="container-lpv flex flex-wrap gap-2 justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 text-xs small-caps border transition-colors ${
                active === f
                  ? "border-gold text-gold"
                  : "border-[color:var(--gold)]/30 text-ivory/70 hover:border-gold hover:text-gold"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0A]">
        <div className="container-lpv">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {list.map((b, i) => (
              <motion.div
                key={b.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 12) * 0.04 }}
              >
                <Link
                  to="/brand/$slug"
                  params={{ slug: b.slug }}
                  className="block p-8 bg-charcoal border border-transparent hover:border-gold transition-all duration-500 group h-full"
                >
                  <span className="small-caps text-gold/70 text-[10px]">{b.category}</span>
                  <h3 className="font-display text-3xl text-ivory mt-3 group-hover:text-gold transition-colors">
                    {b.name}
                  </h3>
                  {b.tagline && (
                    <p className="text-xs text-ivory/50 mt-2 italic">{b.tagline}</p>
                  )}
                  <div className="mt-6 small-caps text-[10px] text-gold border-b border-gold inline-block pb-0.5">
                    Voir les produits
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
