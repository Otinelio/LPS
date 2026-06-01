import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.mjs";
import { P as ProductCard } from "./ProductCard-C5WrGlqq.mjs";
import { W as WhatsAppButton } from "./WhatsAppButton-BjQ7hqv7.mjs";
import { R as Route$2, u as useWishlist, p as products, e as formatPrice } from "./router-wVf6zFHf.mjs";
import { a as ChevronLeft, H as Heart, M as MapPin } from "../_libs/lucide-react.mjs";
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
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "./whatsapp-DA8hX_oS.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
function ProductDetailPage() {
  const product = Route$2.useLoaderData();
  const wishlist = useWishlist();
  const liked = wishlist.has(product.id);
  const related = products.filter((p) => p.id !== product.id && (p.brand === product.brand || p.category === product.category)).slice(0, 4);
  const message = `Bonjour, je suis intéressé(e) par le produit : ${product.name} de ${product.brand}. Pourriez-vous me donner plus d'informations ?`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "pt-32 pb-20 bg-[#0A0A0A]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/catalogue", className: "inline-flex items-center gap-2 small-caps text-ivory/60 hover:text-gold mb-10 transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
        " Catalogue"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 lg:gap-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-charcoal aspect-[4/5] overflow-hidden group", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: product.image, alt: `${product.brand} ${product.name}`, className: "w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: product.brand }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "editorial-heading text-4xl md:text-5xl text-ivory mt-3", children: product.name }),
          product.variant && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-ivory/60 mt-3 text-sm tracking-wide", children: product.variant }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-divider w-24 my-8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/75 leading-relaxed", children: product.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-4xl gold-gradient-text", children: formatPrice(product.price) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppButton, { message, children: "Se renseigner via WhatsApp" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => wishlist.toggle(product.id), className: `btn-outline-gold ${liked ? "!bg-gold !text-black" : ""}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: `h-4 w-4 ${liked ? "fill-current" : ""}` }),
              liked ? "Dans ma sélection" : "Ajouter à ma sélection"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 p-5 border border-[color:var(--gold)]/30 bg-charcoal/50 flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-5 w-5 text-gold shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory text-sm", children: "Disponible en boutique" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 text-xs mt-1", children: "Assivito & Millenium — Lomé" })
            ] })
          ] })
        ] })
      ] })
    ] }) }),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "editorial-heading text-3xl md:text-4xl text-ivory mb-10", children: [
        "Vous aimerez ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: "aussi" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: related.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) })
    ] }) })
  ] });
}
export {
  ProductDetailPage as component
};
