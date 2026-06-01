import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.mjs";
import { P as ProductCard } from "./ProductCard-C5WrGlqq.mjs";
import { p as products, d as categories } from "./router-wVf6zFHf.mjs";
import { S as Search } from "../_libs/lucide-react.mjs";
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
function CataloguePage() {
  const [search, setSearch] = reactExports.useState("");
  const [sort, setSort] = reactExports.useState("new");
  const filtered = reactExports.useMemo(() => {
    let list = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
    if (sort === "asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [search, sort]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "pt-32 pb-12 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Notre collection" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "editorial-heading text-5xl md:text-6xl text-ivory mt-3", children: [
        "Notre ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Catalogue" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 mt-4 max-w-xl mx-auto", children: "Une sélection rigoureuse de produits authentiques signés par les plus grandes maisons." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 bg-charcoal sticky top-20 z-30 border-b border-[color:var(--gold)]/15", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalogue", className: "px-4 py-2 text-xs small-caps border border-gold text-gold", children: "Tout" }),
        categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalogue/$category", params: {
          category: c.slug
        }, className: "px-4 py-2 text-xs small-caps border border-[color:var(--gold)]/30 text-ivory/70 hover:border-gold hover:text-gold transition-colors", children: c.name }, c.slug))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ivory/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "Rechercher une marque ou un produit", value: search, onChange: (e) => setSearch(e.target.value), className: "w-full bg-black border border-[color:var(--gold)]/30 text-ivory pl-11 pr-4 py-3 focus:border-gold outline-none text-sm" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: sort, onChange: (e) => setSort(e.target.value), className: "bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-sm small-caps", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "new", children: "Nouveautés" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "asc", children: "Prix croissant" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "desc", children: "Prix décroissant" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-[#0A0A0A] min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-lpv", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-ivory/60 py-24", children: "Aucun produit ne correspond à votre recherche." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) }) }) })
  ] });
}
export {
  CataloguePage as component
};
