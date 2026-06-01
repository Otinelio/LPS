import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.mjs";
import { P as ProductCard } from "./ProductCard-C5WrGlqq.mjs";
import { W as WhatsAppButton } from "./WhatsAppButton-BjQ7hqv7.mjs";
import { f as featuredProducts, p as products, d as categories } from "./router-wVf6zFHf.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { C as ChevronDown, k as Shield, A as Award, n as Star } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "./whatsapp-DA8hX_oS.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const brandLogos = [
  "Dior",
  "Chanel",
  "Hermès",
  "Guerlain",
  "Givenchy",
  "Lancôme",
  "Cartier",
  "Bvlgari",
  "Kenzo",
  "Boss",
  "Lacoste",
  "Mauboussin",
  "Tumi",
  "Cerruti 1881",
  "Majorica",
  "Louis Vuitton",
  "Burberry"
];
function BrandRibbon() {
  const loop = [...brandLogos, ...brandLogos];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#0A0A0A] border-y border-[color:var(--gold)]/20 py-8 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex marquee whitespace-nowrap", children: loop.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "font-display text-2xl md:text-3xl text-ivory/60 mx-10 tracking-wide",
      children: b
    },
    `${b}-${i}`
  )) }) });
}
function GoldParticles({ count = 18 }) {
  const particles = reactExports.useMemo(
    () => Array.from({ length: count }).map(() => ({
      left: Math.random() * 100,
      size: 1 + Math.random() * 3,
      duration: 12 + Math.random() * 18,
      delay: Math.random() * 15,
      opacity: 0.3 + Math.random() * 0.4
    })),
    [count]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: particles.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "gold-particle",
      style: {
        left: `${p.left}%`,
        width: `${p.size}px`,
        height: `${p.size}px`,
        opacity: p.opacity,
        animationDuration: `${p.duration}s`,
        animationDelay: `${p.delay}s`
      }
    },
    i
  )) });
}
function HomePage() {
  const featured = featuredProducts().length ? featuredProducts() : products.slice(0, 8);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=2000&q=80", alt: "", className: "w-full h-full object-cover opacity-25" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hero-shimmer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GoldParticles, { count: 22 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 container-lpv text-center py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1]
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold mb-6 inline-block", children: "Lomé — depuis 2021" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "editorial-heading text-5xl md:text-7xl lg:text-8xl text-ivory mb-8 max-w-5xl mx-auto", children: [
          "L'Art du Luxe,",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic gold-gradient-text", children: "Au Cœur de Lomé" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans font-light text-ivory/75 text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed", children: "Première boutique de produits authentiques et de luxe au Togo. Plus de cent maisons d'exception, une adresse unique." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalogue", className: "btn-gold", children: "Découvrir le Catalogue" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/univers", className: "btn-outline-gold", children: "Nos Marques" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/70 animate-pulse", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-[10px]", children: "Découvrir" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BrandRibbon, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-[#0A0A0A]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Nos univers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "editorial-heading text-4xl md:text-5xl text-ivory mt-3", children: [
          "Sept Mondes, ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Une Seule Maison" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-divider w-32 mx-auto mt-6" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: categories.map((cat, i) => {
        const Icon = cat.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          margin: "-50px"
        }, transition: {
          duration: 0.5,
          delay: i * 0.05
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/catalogue/$category", params: {
          category: cat.slug
        }, className: "block group relative overflow-hidden aspect-[4/5] bg-charcoal border border-transparent hover:border-gold transition-all duration-500", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: cat.image, alt: cat.name, loading: "lazy", className: "absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full flex flex-col justify-end p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-7 w-7 text-gold mb-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-ivory", children: cat.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-ivory/60 mt-1 line-clamp-2", children: cat.description })
          ] })
        ] }) }, cat.slug);
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Sélection de la semaine" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "editorial-heading text-4xl md:text-5xl text-ivory mt-3", children: [
            "Pièces d'",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Exception" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalogue", className: "small-caps text-gold border-b border-gold pb-1 hover:opacity-70 transition-opacity", children: "Voir tout" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: featured.slice(0, 8).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-[#0A0A0A]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-lpv", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: [{
      icon: Shield,
      title: "100+ Marques Authentiques",
      text: "Les plus grandes maisons mondiales sous un seul toit."
    }, {
      icon: Award,
      title: "Produits Officiels Certifiés",
      text: "Distribution exclusive, traçabilité garantie."
    }, {
      icon: Star,
      title: "Service Personnalisé",
      text: "Conseils experts en boutique et par WhatsApp."
    }].map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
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
    }, className: "border border-[color:var(--gold)]/20 p-10 text-center hover:border-gold transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(p.icon, { className: "h-9 w-9 text-gold mx-auto mb-5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-ivory mb-3", children: p.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ivory/60 leading-relaxed", children: p.text })
    ] }, p.title)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-20 bg-charcoal relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 hero-shimmer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv relative text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "editorial-heading text-3xl md:text-5xl text-ivory mb-4", children: [
          "Besoin d'un ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: "conseil personnalisé" }),
          " ?"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/65 mb-8 max-w-xl mx-auto", children: "Notre équipe est disponible Lun–Sam 8h–20h pour vous accompagner dans le choix de vos produits d'exception." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppButton, { message: "Bonjour La Parfumerie en Ville, je souhaite obtenir un conseil produit." })
      ] })
    ] })
  ] });
}
export {
  HomePage as component
};
