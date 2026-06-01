import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import { X, a as ChevronLeft, b as ChevronRight } from "../_libs/lucide-react.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const photos = ["https://images.unsplash.com/photo-1556228724-4b6a18e7cf68?auto=format&fit=crop&w=1400&q=80", "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1400&q=80", "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80", "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1400&q=80", "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1400&q=80", "https://images.unsplash.com/photo-1610461888750-10bfc601b874?auto=format&fit=crop&w=1400&q=80", "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1400&q=80", "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1400&q=80", "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1400&q=80", "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1400&q=80"];
const events = [{
  date: "Juillet 2021",
  title: "Gala d'ouverture",
  text: "Inauguration de la boutique Assivito en présence de personnalités togolaises."
}, {
  date: "Mars 2024",
  title: "Journée de la Femme",
  text: "Offres exclusives et coffrets sur-mesure pour célébrer les femmes du Togo."
}, {
  date: "Décembre 2024",
  title: "Fêtes de fin d'année",
  text: "Édition limitée de coffrets cadeaux signés par les plus grandes maisons."
}];
function GalleryPage() {
  const [index, setIndex] = reactExports.useState(null);
  const close = () => setIndex(null);
  const prev = () => setIndex((i) => i === null ? 0 : (i - 1 + photos.length) % photos.length);
  const next = () => setIndex((i) => i === null ? 0 : (i + 1) % photos.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "pt-32 pb-12 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Notre univers" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "editorial-heading text-5xl md:text-7xl text-ivory mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Galerie" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/65 mt-4 max-w-xl mx-auto", children: "Une plongée visuelle dans l'ambiance feutrée de nos boutiques et de nos événements." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-[#0A0A0A]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-lpv columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4", children: photos.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setIndex(i), className: "block w-full overflow-hidden bg-charcoal group break-inside-avoid", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: `Boutique LPV ${i + 1}`, loading: "lazy", className: "w-full h-auto group-hover:scale-105 transition-transform duration-700 grayscale-[20%] hover:grayscale-0" }) }, i)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: "Nos moments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "editorial-heading text-4xl text-ivory mt-3", children: [
          "Événements ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "marquants" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: events.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0A0A0A] border border-[color:var(--gold)]/20 p-8 hover:border-gold transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-gold", children: e.date }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-ivory mt-3", children: e.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 text-sm mt-3 leading-relaxed", children: e.text })
      ] }, e.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: index !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, exit: {
      opacity: 0
    }, className: "fixed inset-0 bg-black/95 z-[60] flex items-center justify-center p-4", onClick: close, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        close();
      }, className: "absolute top-6 right-6 text-ivory hover:text-gold p-2", "aria-label": "Fermer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        prev();
      }, className: "absolute left-4 md:left-10 text-ivory hover:text-gold p-3 border border-[color:var(--gold)]/30 hover:border-gold", "aria-label": "Précédent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { initial: {
        opacity: 0,
        scale: 0.95
      }, animate: {
        opacity: 1,
        scale: 1
      }, src: photos[index], alt: "", className: "max-h-[85vh] max-w-[85vw] object-contain", onClick: (e) => e.stopPropagation() }, index),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        next();
      }, className: "absolute right-4 md:right-10 text-ivory hover:text-gold p-3 border border-[color:var(--gold)]/30 hover:border-gold", "aria-label": "Suivant", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-6 w-6" }) })
    ] }) })
  ] });
}
export {
  GalleryPage as component
};
