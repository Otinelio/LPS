import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.js";
import { c as brands } from "./router-wVf6zFHf.js";
import "@tanstack/react-query";
import "lucide-react";
import "zustand";
import "zustand/middleware";
const filters = ["Toutes", "Parfumerie", "Horlogerie", "Maroquinerie & Bagagerie", "Bijoux", "Beauté"];
function UniversPage() {
  const [active, setActive] = useState("Toutes");
  const list = active === "Toutes" ? brands : brands.filter((b) => b.category === active);
  return /* @__PURE__ */ jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsx("section", { className: "pt-32 pb-16 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20 text-center", children: /* @__PURE__ */ jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsx("span", { className: "small-caps text-gold", children: "L'univers LPV" }),
      /* @__PURE__ */ jsxs("h1", { className: "editorial-heading text-5xl md:text-7xl text-ivory mt-3", children: [
        "Nos Maisons ",
        /* @__PURE__ */ jsx("span", { className: "italic", children: "de Luxe" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-ivory/70 mt-6 max-w-2xl mx-auto leading-relaxed", children: "La Parfumerie en Ville distribue exclusivement les produits authentiques de plus de cent grandes maisons mondiales." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-12 bg-charcoal border-b border-[color:var(--gold)]/15 sticky top-20 z-30", children: /* @__PURE__ */ jsx("div", { className: "container-lpv flex flex-wrap gap-2 justify-center", children: filters.map((f) => /* @__PURE__ */ jsx("button", { onClick: () => setActive(f), className: `px-4 py-2 text-xs small-caps border transition-colors ${active === f ? "border-gold text-gold" : "border-[color:var(--gold)]/30 text-ivory/70 hover:border-gold hover:text-gold"}`, children: f }, f)) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-20 bg-[#0A0A0A]", children: /* @__PURE__ */ jsx("div", { className: "container-lpv", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: list.map((b, i) => /* @__PURE__ */ jsx(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      duration: 0.4,
      delay: i % 12 * 0.04
    }, children: /* @__PURE__ */ jsxs(Link, { to: "/brand/$slug", params: {
      slug: b.slug
    }, className: "block p-8 bg-charcoal border border-transparent hover:border-gold transition-all duration-500 group h-full", children: [
      /* @__PURE__ */ jsx("span", { className: "small-caps text-gold/70 text-[10px]", children: b.category }),
      /* @__PURE__ */ jsx("h3", { className: "font-display text-3xl text-ivory mt-3 group-hover:text-gold transition-colors", children: b.name }),
      b.tagline && /* @__PURE__ */ jsx("p", { className: "text-xs text-ivory/50 mt-2 italic", children: b.tagline }),
      /* @__PURE__ */ jsx("div", { className: "mt-6 small-caps text-[10px] text-gold border-b border-gold inline-block pb-0.5", children: "Voir les produits" })
    ] }) }, b.slug)) }) }) })
  ] });
}
export {
  UniversPage as component
};
