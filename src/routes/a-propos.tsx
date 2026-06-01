import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, Crown, Heart } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À Propos — LPV | Notre Histoire" },
      { name: "description", content: "Depuis 2021, La Parfumerie en Ville est la première adresse du luxe authentique à Lomé, filiale du Groupe Ramco." },
      { property: "og:title", content: "À Propos — La Parfumerie en Ville" },
      { property: "og:url", content: "/a-propos" },
    ],
    links: [{ rel: "canonical", href: "/a-propos" }],
  }),
  component: AboutPage,
});

const values = [
  { icon: Crown, title: "Authenticité", text: "Chaque produit que nous distribuons est garanti officiel, sourcé directement auprès des maisons." },
  { icon: Sparkles, title: "Élégance", text: "Une expérience boutique pensée comme un écrin, à la hauteur des plus belles maisons mondiales." },
  { icon: Heart, title: "Service", text: "Une équipe passionnée, des conseils sur-mesure, une relation cliente d'exception." },
];

const timeline = [
  { year: "2021", title: "Ouverture Assivito", text: "Inauguration de la première boutique LPV au cœur de Lomé." },
  { year: "2023", title: "Expansion", text: "Plus de 100 marques de luxe distribuées en exclusivité." },
  { year: "2024", title: "Boutique Millenium", text: "Ouverture d'une seconde adresse pour rapprocher le luxe de notre clientèle." },
];

function AboutPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556228724-4b6a18e7cf68?auto=format&fit=crop&w=2000&q=80"
            alt="Intérieur boutique LPV"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-[#0A0A0A]" />
        </div>
        <div className="relative container-lpv max-w-3xl text-center">
          <span className="small-caps text-gold">Notre maison</span>
          <h1 className="editorial-heading text-5xl md:text-7xl text-ivory mt-3">
            Une <span className="italic">Histoire</span><br />de Luxe
          </h1>
          <div className="gold-divider w-24 mx-auto my-10" />
          <p className="text-ivory/80 leading-relaxed text-lg">
            Depuis 2021, La Parfumerie en Ville est la première adresse du luxe authentique à Lomé. Née de la vision du Groupe Ramco — acteur de référence du commerce au Togo depuis plusieurs décennies — notre boutique propose plus de 100 grandes marques mondiales certifiées authentiques.
          </p>
        </div>
      </section>

      <section className="py-20 bg-charcoal">
        <div className="container-lpv">
          <div className="text-center mb-16">
            <span className="small-caps text-gold">Nos engagements</span>
            <h2 className="editorial-heading text-4xl md:text-5xl text-ivory mt-3">
              Trois <span className="italic">Valeurs</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-[#0A0A0A] border border-[color:var(--gold)]/20 p-10 hover:border-gold transition-colors text-center"
              >
                <v.icon className="h-9 w-9 text-gold mx-auto mb-5" />
                <h3 className="font-display text-2xl text-ivory mb-3">{v.title}</h3>
                <p className="text-ivory/65 text-sm leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0A0A0A]">
        <div className="container-lpv max-w-3xl">
          <h2 className="editorial-heading text-4xl text-ivory text-center mb-16">
            Notre <span className="italic text-gold">parcours</span>
          </h2>
          <div className="space-y-12 relative before:content-[''] before:absolute before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-[color:var(--gold)]/30">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-8 pl-2"
              >
                <div className="relative">
                  <div className="w-3 h-3 bg-gold rounded-full mt-2.5 relative z-10 ring-4 ring-[#0A0A0A]" />
                </div>
                <div>
                  <div className="font-display text-3xl text-gold">{t.year}</div>
                  <h3 className="font-sans text-ivory mt-1 text-lg">{t.title}</h3>
                  <p className="text-ivory/60 mt-2 text-sm">{t.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal">
        <div className="container-lpv grid md:grid-cols-2 gap-16 items-center max-w-5xl">
          <div>
            <span className="small-caps text-gold">Notre groupe</span>
            <h2 className="editorial-heading text-4xl text-ivory mt-3">Le Groupe <span className="italic">Ramco</span></h2>
            <p className="text-ivory/70 mt-6 leading-relaxed">
              LPV est une filiale de Ramco S.A., groupe de référence du commerce de luxe au Togo,
              fondé par des entrepreneurs d'origine indienne et présent depuis plusieurs décennies
              dans le pays. Notre groupe puise sa force dans une connaissance fine du marché togolais
              et dans des partenariats privilégiés avec les grandes maisons mondiales.
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80"
              alt="Boutique LPV"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0A0A0A]">
        <div className="container-lpv text-center mb-16">
          <span className="small-caps text-gold">Égéries LPV</span>
          <h2 className="editorial-heading text-4xl md:text-5xl text-ivory mt-3">
            Nos <span className="italic">Ambassadeurs</span>
          </h2>
        </div>
        <div className="container-lpv grid md:grid-cols-2 gap-8 max-w-4xl">
          {[
            { name: "Vanessa Johnson", role: "Égérie LPV" },
            { name: "Julio Teko", role: "Égérie LPV" },
          ].map((amb) => (
            <div key={amb.name} className="bg-charcoal border border-[color:var(--gold)]/20 p-10 text-center hover:border-gold transition-colors">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[color:var(--gold)]/40 to-[color:var(--burgundy)]/40 mx-auto mb-6 flex items-center justify-center">
                <span className="font-display text-3xl text-ivory">
                  {amb.name.split(" ").map((w) => w[0]).join("")}
                </span>
              </div>
              <h3 className="font-display text-2xl text-ivory">{amb.name}</h3>
              <p className="small-caps text-gold mt-2">{amb.role}</p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
