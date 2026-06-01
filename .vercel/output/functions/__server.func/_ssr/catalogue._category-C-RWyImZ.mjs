import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.mjs";
import { P as ProductCard } from "./ProductCard-C5WrGlqq.mjs";
import { a as Route$1, h as productsByCategory, d as categories } from "./router-wVf6zFHf.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
function CategoryPage() {
  const cat = Route$1.useLoaderData();
  const list = productsByCategory(cat.name);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-32 pb-20 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: cat.image, alt: cat.name, className: "w-full h-full object-cover opacity-30" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-[#0A0A0A]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative container-lpv text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Catégorie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "editorial-heading text-5xl md:text-7xl text-ivory mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: cat.name }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/70 mt-4 max-w-xl mx-auto", children: cat.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 justify-center mt-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalogue", className: "px-4 py-2 text-xs small-caps border border-[color:var(--gold)]/30 text-ivory/70 hover:border-gold hover:text-gold transition-colors", children: "Tout le catalogue" }),
          categories.filter((c) => c.slug !== cat.slug).slice(0, 5).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalogue/$category", params: {
            category: c.slug
          }, className: "px-4 py-2 text-xs small-caps border border-[color:var(--gold)]/30 text-ivory/70 hover:border-gold hover:text-gold transition-colors", children: c.name }, c.slug))
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-[#0A0A0A] min-h-[40vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-lpv", children: list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 mb-6", children: "Bientôt disponible dans notre catalogue en ligne." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn-outline-gold", children: "Nous contacter" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: list.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) }) }) })
  ] });
}
export {
  CategoryPage as component
};
