import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.mjs";
import { u as useWishlist, p as products, e as formatPrice } from "./router-wVf6zFHf.mjs";
import { w as waLink } from "./whatsapp-DA8hX_oS.mjs";
import { H as Heart, h as MessageCircle, X } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
function WishlistPage() {
  const wishlist = useWishlist();
  const items = products.filter((p) => wishlist.ids.includes(p.id));
  const sendAll = () => {
    if (items.length === 0) return;
    const lines = items.map((p, i) => `${i + 1}. ${p.brand} — ${p.name} (${formatPrice(p.price)})`).join("\n");
    const msg = `Bonjour LPV, voici ma sélection :
${lines}

Pourriez-vous m'aider à finaliser ma commande ?`;
    window.open(waLink(msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "pt-32 pb-12 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Mes envies" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "editorial-heading text-5xl md:text-7xl text-ivory mt-3", children: [
        "Ma ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Sélection" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-[#0A0A0A] min-h-[50vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-lpv", children: items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 mx-auto border border-[color:var(--gold)]/30 rounded-full flex items-center justify-center mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-8 w-8 text-gold" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-ivory mb-3", children: "Votre sélection est vide" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 mb-8 max-w-md mx-auto", children: "Parcourez notre catalogue et ajoutez vos coups de cœur pour les retrouver ici." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalogue", className: "btn-gold", children: "Explorer le catalogue" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row justify-between md:items-center mb-10 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-ivory/70", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold font-display text-2xl", children: items.length }),
          " ",
          items.length > 1 ? "produits sélectionnés" : "produit sélectionné"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => wishlist.clear(), className: "btn-outline-gold !py-2.5 !text-xs", children: "Tout retirer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: sendAll, className: "btn-gold !py-2.5 !text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
            " Envoyer via WhatsApp"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: items.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-charcoal flex gap-5 p-4 border border-[color:var(--gold)]/15 hover:border-gold transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: {
          id: p.id
        }, className: "w-32 h-40 shrink-0 overflow-hidden bg-black", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.image, alt: p.name, className: "w-full h-full object-cover" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold text-[10px]", children: p.brand }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: {
            id: p.id
          }, className: "font-display text-xl text-ivory hover:text-gold transition-colors mt-1", children: p.name }),
          p.variant && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-ivory/50 mt-1", children: p.variant }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold mt-auto", children: formatPrice(p.price) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => wishlist.remove(p.id), className: "self-start p-2 text-ivory/50 hover:text-gold transition-colors", "aria-label": "Retirer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }) })
      ] }, p.id)) })
    ] }) }) })
  ] });
}
export {
  WishlistPage as component
};
