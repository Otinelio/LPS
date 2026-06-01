import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.js";
import { P as ProductCard } from "./ProductCard-C5WrGlqq.js";
import { W as WhatsAppButton } from "./WhatsAppButton-BjQ7hqv7.js";
import { b as Route, g as productsByBrand } from "./router-wVf6zFHf.js";
import "framer-motion";
import "@tanstack/react-router";
import "lucide-react";
import "./whatsapp-DA8hX_oS.js";
import "@tanstack/react-query";
import "react";
import "zustand";
import "zustand/middleware";
function BrandPage() {
  const brand = Route.useLoaderData();
  const list = productsByBrand(brand.name);
  return /* @__PURE__ */ jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxs("section", { className: "pt-40 pb-20 bg-charcoal border-b border-[color:var(--gold)]/20 text-center relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "hero-shimmer" }),
      /* @__PURE__ */ jsxs("div", { className: "container-lpv relative", children: [
        /* @__PURE__ */ jsx("span", { className: "small-caps text-gold", children: brand.category }),
        /* @__PURE__ */ jsx("h1", { className: "editorial-heading text-6xl md:text-8xl text-ivory mt-4", children: /* @__PURE__ */ jsx("span", { className: "italic", children: brand.name }) }),
        brand.tagline && /* @__PURE__ */ jsx("p", { className: "text-ivory/70 mt-4 max-w-xl mx-auto", children: brand.tagline })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-16 bg-[#0A0A0A] min-h-[40vh]", children: /* @__PURE__ */ jsx("div", { className: "container-lpv", children: list.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "text-center py-20", children: [
      /* @__PURE__ */ jsxs("p", { className: "text-ivory/60 mb-2", children: [
        "Notre sélection ",
        brand.name,
        " est disponible en boutique."
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-ivory/50 mb-8 text-sm", children: "Contactez-nous pour découvrir les références en stock." }),
      /* @__PURE__ */ jsx(WhatsAppButton, { message: `Bonjour, je souhaite découvrir la sélection ${brand.name} disponible chez LPV.` })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("h2", { className: "font-display text-2xl text-ivory mb-8", children: [
        "Sélection ",
        /* @__PURE__ */ jsx("span", { className: "text-gold", children: brand.name })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: list.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) })
    ] }) }) })
  ] });
}
export {
  BrandPage as component
};
