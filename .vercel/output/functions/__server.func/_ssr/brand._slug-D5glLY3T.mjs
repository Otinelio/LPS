import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.mjs";
import { P as ProductCard } from "./ProductCard-C5WrGlqq.mjs";
import { W as WhatsAppButton } from "./WhatsAppButton-BjQ7hqv7.mjs";
import { b as Route, g as productsByBrand } from "./router-wVf6zFHf.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/tanstack__react-router.mjs";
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
import "../_libs/lucide-react.mjs";
import "./whatsapp-DA8hX_oS.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
function BrandPage() {
  const brand = Route.useLoaderData();
  const list = productsByBrand(brand.name);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pt-40 pb-20 bg-charcoal border-b border-[color:var(--gold)]/20 text-center relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hero-shimmer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: brand.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "editorial-heading text-6xl md:text-8xl text-ivory mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: brand.name }) }),
        brand.tagline && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/70 mt-4 max-w-xl mx-auto", children: brand.tagline })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-[#0A0A0A] min-h-[40vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-lpv", children: list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-ivory/60 mb-2", children: [
        "Notre sélection ",
        brand.name,
        " est disponible en boutique."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/50 mb-8 text-sm", children: "Contactez-nous pour découvrir les références en stock." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppButton, { message: `Bonjour, je souhaite découvrir la sélection ${brand.name} disponible chez LPV.` })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl text-ivory mb-8", children: [
        "Sélection ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: brand.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: list.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) })
    ] }) }) })
  ] });
}
export {
  BrandPage as component
};
