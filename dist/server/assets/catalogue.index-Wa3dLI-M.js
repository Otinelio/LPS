import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.js";
import { P as ProductCard } from "./ProductCard-C5WrGlqq.js";
import { p as products, d as categories } from "./router-wVf6zFHf.js";
import "framer-motion";
import "@tanstack/react-query";
import "zustand";
import "zustand/middleware";
function CataloguePage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("new");
  const filtered = useMemo(() => {
    let list = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
    if (sort === "asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [search, sort]);
  return /* @__PURE__ */ jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsx("section", { className: "pt-32 pb-12 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20", children: /* @__PURE__ */ jsxs("div", { className: "container-lpv text-center", children: [
      /* @__PURE__ */ jsx("span", { className: "small-caps text-gold", children: "Notre collection" }),
      /* @__PURE__ */ jsxs("h1", { className: "editorial-heading text-5xl md:text-6xl text-ivory mt-3", children: [
        "Notre ",
        /* @__PURE__ */ jsx("span", { className: "italic", children: "Catalogue" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-ivory/60 mt-4 max-w-xl mx-auto", children: "Une sélection rigoureuse de produits authentiques signés par les plus grandes maisons." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-10 bg-charcoal sticky top-20 z-30 border-b border-[color:var(--gold)]/15", children: /* @__PURE__ */ jsxs("div", { className: "container-lpv space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2 justify-center", children: [
        /* @__PURE__ */ jsx(Link, { to: "/catalogue", className: "px-4 py-2 text-xs small-caps border border-gold text-gold", children: "Tout" }),
        categories.map((c) => /* @__PURE__ */ jsx(Link, { to: "/catalogue/$category", params: {
          category: c.slug
        }, className: "px-4 py-2 text-xs small-caps border border-[color:var(--gold)]/30 text-ivory/70 hover:border-gold hover:text-gold transition-colors", children: c.name }, c.slug))
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row gap-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ivory/40" }),
          /* @__PURE__ */ jsx("input", { placeholder: "Rechercher une marque ou un produit", value: search, onChange: (e) => setSearch(e.target.value), className: "w-full bg-black border border-[color:var(--gold)]/30 text-ivory pl-11 pr-4 py-3 focus:border-gold outline-none text-sm" })
        ] }),
        /* @__PURE__ */ jsxs("select", { value: sort, onChange: (e) => setSort(e.target.value), className: "bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-sm small-caps", children: [
          /* @__PURE__ */ jsx("option", { value: "new", children: "Nouveautés" }),
          /* @__PURE__ */ jsx("option", { value: "asc", children: "Prix croissant" }),
          /* @__PURE__ */ jsx("option", { value: "desc", children: "Prix décroissant" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-16 bg-[#0A0A0A] min-h-[60vh]", children: /* @__PURE__ */ jsx("div", { className: "container-lpv", children: filtered.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-center text-ivory/60 py-24", children: "Aucun produit ne correspond à votre recherche." }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: filtered.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) }) }) })
  ] });
}
export {
  CataloguePage as component
};
