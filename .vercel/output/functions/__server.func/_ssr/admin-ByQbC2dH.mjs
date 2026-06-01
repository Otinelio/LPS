import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { p as products, e as formatPrice } from "./router-wVf6zFHf.mjs";
import { L as Lock, f as LogOut, P as Package, n as Star, T as Tag, e as FileText } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const PIN = "9999";
const STORAGE_KEY = "lpv-admin-products";
function AdminPage() {
  const [authed, setAuthed] = reactExports.useState(false);
  const [pin, setPin] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (sessionStorage.getItem("lpv-admin-ok") === "1") setAuthed(true);
  }, []);
  const submit = (e) => {
    e.preventDefault();
    if (pin === PIN) {
      sessionStorage.setItem("lpv-admin-ok", "1");
      setAuthed(true);
    } else setError("Code PIN incorrect");
  };
  if (!authed) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-[#0A0A0A] p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "bg-charcoal border border-[color:var(--gold)]/20 p-10 w-full max-w-md text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-9 w-9 text-gold mx-auto mb-6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-ivory", children: "Espace Admin" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 text-sm mt-2", children: "PIN: 1221 (démo)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", value: pin, onChange: (e) => {
        setPin(e.target.value);
        setError("");
      }, placeholder: "Code PIN", className: "w-full bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-center text-lg tracking-[0.5em] mt-8", autoFocus: true }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-red-400 text-sm mt-3", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn-gold w-full mt-6", children: "Entrer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "block text-ivory/50 text-xs mt-6 hover:text-gold", children: "Retour au site" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDashboard, { onLogout: () => {
    sessionStorage.removeItem("lpv-admin-ok");
    setAuthed(false);
  } });
}
function AdminDashboard({
  onLogout
}) {
  const [tab, setTab] = reactExports.useState("products");
  const [productList, setProductList] = reactExports.useState(() => {
    if (typeof window === "undefined") return products;
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : products;
  });
  reactExports.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productList));
  }, [productList]);
  const blank = {
    id: "",
    name: "",
    brand: "",
    category: "Parfums",
    price: 0,
    image: "",
    description: "",
    inStock: true
  };
  const [draft, setDraft] = reactExports.useState(blank);
  const save = (e) => {
    e.preventDefault();
    if (!draft.id || !draft.name) return;
    setProductList((list) => {
      const exists = list.find((p) => p.id === draft.id);
      return exists ? list.map((p) => p.id === draft.id ? draft : p) : [...list, draft];
    });
    setDraft(blank);
  };
  const tabs = [{
    id: "products",
    label: "Produits",
    icon: Package
  }, {
    id: "featured",
    label: "Mise en avant",
    icon: Star
  }, {
    id: "promos",
    label: "Promotions",
    icon: Tag
  }, {
    id: "content",
    label: "Contenu",
    icon: FileText
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#0A0A0A] text-ivory", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b border-[color:var(--gold)]/20 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv flex items-center justify-between h-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl text-gold", children: "LPV" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps text-ivory/60", children: "Admin" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "small-caps text-xs text-ivory/60 hover:text-gold", children: "Voir le site" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onLogout, className: "small-caps text-xs text-ivory/60 hover:text-gold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-3 w-3" }),
          " Quitter"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv py-10 grid lg:grid-cols-[220px_1fr] gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "space-y-1", children: tabs.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab(t.id), className: `w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors border-l-2 ${tab === t.id ? "border-gold text-gold bg-charcoal" : "border-transparent text-ivory/60 hover:text-gold"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: "h-4 w-4" }),
        " ",
        t.label
      ] }, t.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
        tab === "products" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: save, className: "bg-charcoal border border-[color:var(--gold)]/20 p-6 grid md:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-ivory md:col-span-2", children: "Ajouter / Modifier un produit" }),
            [["id", "Identifiant"], ["name", "Nom"], ["brand", "Marque"], ["image", "URL image"], ["variant", "Variante"]].map(([k, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: label, value: draft[k] ?? "", onChange: (e) => setDraft({
              ...draft,
              [k]: e.target.value
            }), className: "bg-black border border-[color:var(--gold)]/30 text-ivory px-3 py-2 text-sm focus:border-gold outline-none" }, k)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: draft.category, onChange: (e) => setDraft({
              ...draft,
              category: e.target.value
            }), className: "bg-black border border-[color:var(--gold)]/30 text-ivory px-3 py-2 text-sm focus:border-gold outline-none", children: ["Parfums", "Montres", "Bagagerie", "Beauté", "Maroquinerie", "Lunetterie", "Spiritueux"].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", placeholder: "Prix FCFA", value: draft.price || "", onChange: (e) => setDraft({
              ...draft,
              price: Number(e.target.value)
            }), className: "bg-black border border-[color:var(--gold)]/30 text-ivory px-3 py-2 text-sm focus:border-gold outline-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { placeholder: "Description", value: draft.description, onChange: (e) => setDraft({
              ...draft,
              description: e.target.value
            }), className: "md:col-span-2 bg-black border border-[color:var(--gold)]/30 text-ivory px-3 py-2 text-sm focus:border-gold outline-none resize-none", rows: 3 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-3 text-sm text-ivory/70", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: draft.inStock ?? true, onChange: (e) => setDraft({
                ...draft,
                inStock: e.target.checked
              }) }),
              "En stock"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 md:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn-gold !py-2.5 !text-xs", children: "Enregistrer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDraft(blank), className: "btn-outline-gold !py-2.5 !text-xs", children: "Réinitialiser" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl text-ivory mb-4", children: [
              "Catalogue (",
              productList.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto border border-[color:var(--gold)]/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-charcoal text-gold small-caps text-[10px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Produit" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Marque" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Catégorie" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right p-3", children: "Prix" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Stock" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: productList.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-[color:var(--gold)]/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-ivory", children: p.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-ivory/70", children: p.brand }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-ivory/70", children: p.category }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right text-gold", children: formatPrice(p.price) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-center text-xs", children: p.inStock !== false ? "Oui" : "Non" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "p-3 text-right flex gap-2 justify-end", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setDraft(p), className: "text-xs text-gold hover:underline", children: "Éditer" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setProductList((l) => l.filter((x) => x.id !== p.id)), className: "text-xs text-red-400 hover:underline", children: "Suppr." })
                ] })
              ] }, p.id)) })
            ] }) })
          ] })
        ] }),
        tab === "featured" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-ivory mb-6", children: "Mise en avant page d'accueil" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-3", children: productList.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-4 bg-charcoal border border-[color:var(--gold)]/15 p-4 hover:border-gold transition-colors cursor-pointer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: !!p.featured, onChange: (e) => setProductList((l) => l.map((x) => x.id === p.id ? {
              ...x,
              featured: e.target.checked
            } : x)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-ivory text-sm", children: [
              p.brand,
              " — ",
              p.name
            ] })
          ] }, p.id)) })
        ] }),
        tab === "promos" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-ivory mb-3", children: "Promotions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 text-sm", children: "Module de promotion à venir. Les remises seront affichées via badges sur les fiches produit." })
        ] }),
        tab === "content" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-ivory mb-3", children: "Contenu éditorial" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 text-sm", children: "Édition des textes d'accueil et À propos disponible prochainement." })
        ] })
      ] })
    ] })
  ] });
}
export {
  AdminPage as component
};
