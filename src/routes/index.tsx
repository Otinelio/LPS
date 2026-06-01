import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChevronDown, Shield, Award, Star } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { BrandRibbon } from "@/components/BrandRibbon";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { GoldParticles } from "@/components/GoldParticles";
import { categories } from "@/data/categories";
import { featuredProducts, products } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LPV — La Parfumerie en Ville | Luxe à Lomé" },
      {
        name: "description",
        content:
          "L'art du luxe au cœur de Lomé. Première boutique multi-marques de produits authentiques au Togo.",
      },
      { property: "og:title", content: "LPV — La Parfumerie en Ville" },
      { property: "og:description", content: "Première boutique de luxe au Togo." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  const featured = featuredProducts().length ? featuredProducts() : products.slice(0, 8);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
        </div>
        <div className="hero-shimmer" />
        <GoldParticles count={22} />

        <div className="relative z-10 container-lpv text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="small-caps text-gold mb-6 inline-block">
              Lomé — depuis 2021
            </span>
            <h1 className="editorial-heading text-5xl md:text-7xl lg:text-8xl text-ivory mb-8 max-w-5xl mx-auto">
              L'Art du Luxe,
              <br />
              <span className="italic gold-gradient-text">Au Cœur de Lomé</span>
            </h1>
            <p className="font-sans font-light text-ivory/75 text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
              Première boutique de produits authentiques et de luxe au Togo. Plus de
              cent maisons d'exception, une adresse unique.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/catalogue" className="btn-gold">Découvrir le Catalogue</Link>
              <Link to="/univers" className="btn-outline-gold">Nos Marques</Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/70 animate-pulse">
          <span className="small-caps text-[10px]">Découvrir</span>
          <ChevronDown className="h-4 w-4" />
        </div>
      </section>

      <BrandRibbon />

      {/* Categories */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="container-lpv">
          <div className="text-center mb-16">
            <span className="small-caps text-gold">Nos univers</span>
            <h2 className="editorial-heading text-4xl md:text-5xl text-ivory mt-3">
              Sept Mondes, <span className="italic">Une Seule Maison</span>
            </h2>
            <div className="gold-divider w-32 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  <Link
                    to="/catalogue/$category"
                    params={{ category: cat.slug }}
                    className="block group relative overflow-hidden aspect-[4/5] bg-charcoal border border-transparent hover:border-gold transition-all duration-500"
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <div className="relative h-full flex flex-col justify-end p-6">
                      <Icon className="h-7 w-7 text-gold mb-4" />
                      <h3 className="font-display text-2xl text-ivory">{cat.name}</h3>
                      <p className="text-xs text-ivory/60 mt-1 line-clamp-2">{cat.description}</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="py-24 bg-charcoal">
        <div className="container-lpv">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="small-caps text-gold">Sélection de la semaine</span>
              <h2 className="editorial-heading text-4xl md:text-5xl text-ivory mt-3">
                Pièces d'<span className="italic">Exception</span>
              </h2>
            </div>
            <Link to="/catalogue" className="small-caps text-gold border-b border-gold pb-1 hover:opacity-70 transition-opacity">
              Voir tout
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="container-lpv">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "100+ Marques Authentiques", text: "Les plus grandes maisons mondiales sous un seul toit." },
              { icon: Award, title: "Produits Officiels Certifiés", text: "Distribution exclusive, traçabilité garantie." },
              { icon: Star, title: "Service Personnalisé", text: "Conseils experts en boutique et par WhatsApp." },
            ].map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border border-[color:var(--gold)]/20 p-10 text-center hover:border-gold transition-colors"
              >
                <p.icon className="h-9 w-9 text-gold mx-auto mb-5" />
                <h3 className="font-display text-2xl text-ivory mb-3">{p.title}</h3>
                <p className="text-sm text-ivory/60 leading-relaxed">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-20 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 hero-shimmer" />
        <div className="container-lpv relative text-center">
          <h2 className="editorial-heading text-3xl md:text-5xl text-ivory mb-4">
            Besoin d'un <span className="italic text-gold">conseil personnalisé</span> ?
          </h2>
          <p className="text-ivory/65 mb-8 max-w-xl mx-auto">
            Notre équipe est disponible Lun–Sam 8h–20h pour vous accompagner dans le choix
            de vos produits d'exception.
          </p>
          <WhatsAppButton
            message="Bonjour La Parfumerie en Ville, je souhaite obtenir un conseil produit."
          />
        </div>
      </section>
    </PageTransition>
  );
}
