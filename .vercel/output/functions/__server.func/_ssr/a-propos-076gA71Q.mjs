import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.mjs";
import { d as Crown, m as Sparkles, H as Heart } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const values = [{
  icon: Crown,
  title: "Authenticité",
  text: "Chaque produit que nous distribuons est garanti officiel, sourcé directement auprès des maisons."
}, {
  icon: Sparkles,
  title: "Élégance",
  text: "Une expérience boutique pensée comme un écrin, à la hauteur des plus belles maisons mondiales."
}, {
  icon: Heart,
  title: "Service",
  text: "Une équipe passionnée, des conseils sur-mesure, une relation cliente d'exception."
}];
const timeline = [{
  year: "2021",
  title: "Ouverture Assivito",
  text: "Inauguration de la première boutique LPV au cœur de Lomé."
}, {
  year: "2023",
  title: "Expansion",
  text: "Plus de 100 marques de luxe distribuées en exclusivité."
}, {
  year: "2024",
  title: "Boutique Millenium",
  text: "Ouverture d'une seconde adresse pour rapprocher le luxe de notre clientèle."
}];
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-32 pb-24 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1556228724-4b6a18e7cf68?auto=format&fit=crop&w=2000&q=80", alt: "Intérieur boutique LPV", className: "w-full h-full object-cover opacity-30" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-[#0A0A0A]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative container-lpv max-w-3xl text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Notre maison" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "editorial-heading text-5xl md:text-7xl text-ivory mt-3", children: [
          "Une ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Histoire" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "de Luxe"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-divider w-24 mx-auto my-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/80 leading-relaxed text-lg", children: "Depuis 2021, La Parfumerie en Ville est la première adresse du luxe authentique à Lomé. Née de la vision du Groupe Ramco — acteur de référence du commerce au Togo depuis plusieurs décennies — notre boutique propose plus de 100 grandes marques mondiales certifiées authentiques." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Nos engagements" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "editorial-heading text-4xl md:text-5xl text-ivory mt-3", children: [
          "Trois ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Valeurs" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: values.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.6,
        delay: i * 0.1
      }, className: "bg-[#0A0A0A] border border-[color:var(--gold)]/20 p-10 hover:border-gold transition-colors text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(v.icon, { className: "h-9 w-9 text-gold mx-auto mb-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-ivory mb-3", children: v.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/65 text-sm leading-relaxed", children: v.text })
      ] }, v.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-[#0A0A0A]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "editorial-heading text-4xl text-ivory text-center mb-16", children: [
        "Notre ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: "parcours" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-12 relative before:content-[''] before:absolute before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-[color:var(--gold)]/30", children: timeline.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: -20
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.5,
        delay: i * 0.1
      }, className: "flex gap-8 pl-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 bg-gold rounded-full mt-2.5 relative z-10 ring-4 ring-[#0A0A0A]" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl text-gold", children: t.year }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-sans text-ivory mt-1 text-lg", children: t.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 mt-2 text-sm", children: t.text })
        ] })
      ] }, t.year)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv grid md:grid-cols-2 gap-16 items-center max-w-5xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Notre groupe" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "editorial-heading text-4xl text-ivory mt-3", children: [
          "Le Groupe ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Ramco" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/70 mt-6 leading-relaxed", children: "LPV est une filiale de Ramco S.A., groupe de référence du commerce de luxe au Togo, fondé par des entrepreneurs d'origine indienne et présent depuis plusieurs décennies dans le pays. Notre groupe puise sa force dans une connaissance fine du marché togolais et dans des partenariats privilégiés avec les grandes maisons mondiales." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/5] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80", alt: "Boutique LPV", className: "w-full h-full object-cover" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 bg-[#0A0A0A]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv text-center mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Égéries LPV" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "editorial-heading text-4xl md:text-5xl text-ivory mt-3", children: [
          "Nos ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Ambassadeurs" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-lpv grid md:grid-cols-2 gap-8 max-w-4xl", children: [{
        name: "Vanessa Johnson",
        role: "Égérie LPV"
      }, {
        name: "Julio Teko",
        role: "Égérie LPV"
      }].map((amb) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-charcoal border border-[color:var(--gold)]/20 p-10 text-center hover:border-gold transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-gradient-to-br from-[color:var(--gold)]/40 to-[color:var(--burgundy)]/40 mx-auto mb-6 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl text-ivory", children: amb.name.split(" ").map((w) => w[0]).join("") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-ivory", children: amb.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "small-caps text-gold mt-2", children: amb.role })
      ] }, amb.name)) })
    ] })
  ] });
}
export {
  AboutPage as component
};
