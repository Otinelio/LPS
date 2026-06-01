import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { b as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, c as createFileRoute, l as lazyRouteComponent, d as useRouterState } from "../_libs/tanstack__react-router.mjs";
import { I as notFound } from "../_libs/tanstack__router-core.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as create, p as persist } from "../_libs/zustand.mjs";
import { H as Heart, X, g as Menu, I as Instagram, F as Facebook, M as MapPin, j as Phone, c as Clock, m as Sparkles, W as Watch, B as Briefcase, i as Palette, l as ShoppingBag, G as Glasses, o as Wine } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const appCss = "/assets/styles-DIediq2N.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const useWishlist = create()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => set((s) => ({
        ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id]
      })),
      remove: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
      has: (id) => get().ids.includes(id),
      clear: () => set({ ids: [] })
    }),
    { name: "lpv-wishlist" }
  )
);
const links = [
  { to: "/", label: "Accueil" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/univers", label: "Univers" },
  { to: "/a-propos", label: "À Propos" },
  { to: "/galerie", label: "Galerie" },
  { to: "/contact", label: "Contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const router2 = useRouterState();
  const wishlist = useWishlist();
  const isHome = router2.location.pathname === "/";
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => {
    setOpen(false);
  }, [router2.location.pathname]);
  const solid = scrolled || !isHome || open;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed top-0 inset-x-0 z-50 transition-all duration-500 ${solid ? "bg-[#0A0A0A] border-b border-[color:var(--gold)]/20" : "bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv flex items-center justify-between h-20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-baseline gap-3 group", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl tracking-tight text-gold leading-none", children: "LPV" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline small-caps text-ivory/70 group-hover:text-gold transition-colors", children: "La Parfumerie en Ville" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-9", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: l.to,
              className: "nav-link",
              activeOptions: { exact: l.to === "/" },
              children: l.label
            },
            l.to
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/wishlist",
                className: "relative p-2 text-ivory hover:text-gold transition-colors",
                "aria-label": "Wishlist",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-5 w-5" }),
                  wishlist.ids.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-0.5 -right-0.5 bg-gold text-black text-[10px] font-semibold rounded-full h-4 min-w-4 px-1 flex items-center justify-center", children: wishlist.ids.length })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "hidden md:inline-flex btn-outline-gold !py-2.5 !px-5 !text-xs", children: "Nous Contacter" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setOpen((v) => !v),
                className: "lg:hidden p-2 text-ivory hover:text-gold",
                "aria-label": "Menu",
                children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-6 w-6" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-6 w-6" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            exit: { opacity: 0, height: 0 },
            transition: { duration: 0.3, ease: "easeInOut" },
            className: "lg:hidden bg-[#0A0A0A] overflow-hidden border-t border-[color:var(--gold)]/15",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv flex flex-col py-6 gap-1", children: [
              links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: l.to,
                  className: "nav-link py-3 border-b border-[color:var(--gold)]/10",
                  activeOptions: { exact: l.to === "/" },
                  children: l.label
                },
                l.to
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn-gold mt-4", children: "Nous Contacter" })
            ] })
          }
        ) })
      ]
    }
  );
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-[#0A0A0A] border-t border-[color:var(--gold)]/30 mt-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-gold mb-3", children: "LPV" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/70 text-sm leading-relaxed max-w-xs", children: "La maison des produits authentiques et de luxe à Lomé." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://instagram.com/lpv_laparfumerieenville",
              target: "_blank",
              rel: "noreferrer",
              className: "p-2 border border-[color:var(--gold)]/30 hover:border-gold hover:text-gold text-ivory/70 transition-colors",
              "aria-label": "Instagram",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://facebook.com",
              target: "_blank",
              rel: "noreferrer",
              className: "p-2 border border-[color:var(--gold)]/30 hover:border-gold hover:text-gold text-ivory/70 transition-colors",
              "aria-label": "Facebook",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { className: "h-4 w-4" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "small-caps text-gold mb-5", children: "Navigation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-sm text-ivory/70", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalogue", className: "hover:text-gold transition-colors", children: "Catalogue" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/univers", className: "hover:text-gold transition-colors", children: "Univers des marques" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/a-propos", className: "hover:text-gold transition-colors", children: "À propos" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/galerie", className: "hover:text-gold transition-colors", children: "Galerie" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/wishlist", className: "hover:text-gold transition-colors", children: "Ma sélection" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "small-caps text-gold mb-5", children: "Boutiques" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-4 text-sm text-ivory/70", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-gold shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Immeuble Ramco, Avenue du 24 Janvier, Lomé" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4 text-gold shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Assivito : +228 91 91 07 07" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Millenium : +228 91 91 05 05" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-gold shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Lun–Sam 8h–20h" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Dim & Jours fériés 9h–13h" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "small-caps text-gold mb-5", children: "La Maison" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ivory/70 leading-relaxed", children: "La Parfumerie en Ville est une filiale du Groupe Ramco, acteur de référence du commerce de luxe au Togo depuis plusieurs décennies." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-[color:var(--gold)]/15", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-lpv py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-ivory/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "© 2025 La Parfumerie en Ville — Groupe Ramco" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small-caps", children: "Lomé — Togo" })
    ] }) })
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-8xl text-gold", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 font-display text-2xl text-ivory", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-ivory/60", children: "La page que vous recherchez n'existe pas ou a été déplacée." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "btn-gold", children: "Retour à l'accueil" }) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-ivory", children: "Une erreur est survenue" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-ivory/60", children: "Veuillez réessayer ou revenir à l'accueil." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "btn-gold",
          children: "Réessayer"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "btn-outline-gold", children: "Accueil" })
    ] })
  ] }) });
}
const Route$b = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0A0A0A" },
      { title: "LPV — La Parfumerie en Ville | Luxe & Parfums à Lomé" },
      {
        name: "description",
        content: "Première boutique de produits authentiques et de luxe au Togo. Dior, Chanel, Hermès, Guerlain et plus de 100 grandes marques à Lomé."
      },
      { property: "og:site_name", content: "La Parfumerie en Ville" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "LPV — La Parfumerie en Ville | Luxe & Parfums à Lomé" },
      { name: "twitter:title", content: "LPV — La Parfumerie en Ville | Luxe & Parfums à Lomé" },
      { name: "description", content: "LPV Elegance is a multi-page luxury e-commerce web application for a high-end perfume and lifestyle boutique." },
      { property: "og:description", content: "LPV Elegance is a multi-page luxury e-commerce web application for a high-end perfume and lifestyle boutique." },
      { name: "twitter:description", content: "LPV Elegance is a multi-page luxury e-commerce web application for a high-end perfume and lifestyle boutique." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0f9848e3-7c54-4452-9f49-bc1a0be4d303/id-preview-da160bfe--8fa98fb3-ce42-42d2-8d87-b7281ff92a83.lovable.app-1780148645016.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0f9848e3-7c54-4452-9f49-bc1a0be4d303/id-preview-da160bfe--8fa98fb3-ce42-42d2-8d87-b7281ff92a83.lovable.app-1780148645016.png" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Montserrat:wght@300;400;500;600;700&family=Lato:wght@300;400;700&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr-TG", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$b.useRouteContext();
  const router2 = useRouter();
  const isAdmin = router2.state.location.pathname.startsWith("/admin");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    !isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: isAdmin ? "" : "min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    !isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
const $$splitComponentImporter$a = () => import("./wishlist-hbe6pj-4.mjs");
const Route$a = createFileRoute("/wishlist")({
  head: () => ({
    meta: [{
      title: "Ma Sélection — LPV"
    }, {
      name: "description",
      content: "Votre sélection personnelle de produits LPV."
    }, {
      property: "og:url",
      content: "/wishlist"
    }],
    links: [{
      rel: "canonical",
      href: "/wishlist"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./univers-BynQ7iOT.mjs");
const Route$9 = createFileRoute("/univers")({
  head: () => ({
    meta: [{
      title: "Univers des Marques — LPV"
    }, {
      name: "description",
      content: "Plus de 100 grandes maisons mondiales authentiques distribuées à Lomé : Dior, Chanel, Hermès, Cartier, Tumi et bien d'autres."
    }, {
      property: "og:title",
      content: "Nos Maisons de Luxe — LPV"
    }, {
      property: "og:url",
      content: "/univers"
    }],
    links: [{
      rel: "canonical",
      href: "/univers"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./galerie-DtgdB55P.mjs");
const Route$8 = createFileRoute("/galerie")({
  head: () => ({
    meta: [{
      title: "Galerie — LPV"
    }, {
      name: "description",
      content: "Découvrez l'ambiance unique des boutiques La Parfumerie en Ville à Lomé."
    }, {
      property: "og:title",
      content: "Galerie — LPV"
    }, {
      property: "og:url",
      content: "/galerie"
    }],
    links: [{
      rel: "canonical",
      href: "/galerie"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./contact-CGZYO1CQ.mjs");
const Route$7 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — LPV | Boutiques à Lomé"
    }, {
      name: "description",
      content: "Contactez La Parfumerie en Ville. Boutiques Assivito et Millenium, ouvertes Lun-Sam 8h-20h."
    }, {
      property: "og:title",
      content: "Contact — La Parfumerie en Ville"
    }, {
      property: "og:url",
      content: "/contact"
    }],
    links: [{
      rel: "canonical",
      href: "/contact"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./admin-ByQbC2dH.mjs");
const Route$6 = createFileRoute("/admin")({
  head: () => ({
    meta: [{
      title: "Admin — LPV"
    }, {
      name: "robots",
      content: "noindex,nofollow"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./a-propos-076gA71Q.mjs");
const Route$5 = createFileRoute("/a-propos")({
  head: () => ({
    meta: [{
      title: "À Propos — LPV | Notre Histoire"
    }, {
      name: "description",
      content: "Depuis 2021, La Parfumerie en Ville est la première adresse du luxe authentique à Lomé, filiale du Groupe Ramco."
    }, {
      property: "og:title",
      content: "À Propos — La Parfumerie en Ville"
    }, {
      property: "og:url",
      content: "/a-propos"
    }],
    links: [{
      rel: "canonical",
      href: "/a-propos"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./index-BhtLlMsB.mjs");
const Route$4 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "LPV — La Parfumerie en Ville | Luxe à Lomé"
    }, {
      name: "description",
      content: "L'art du luxe au cœur de Lomé. Première boutique multi-marques de produits authentiques au Togo."
    }, {
      property: "og:title",
      content: "LPV — La Parfumerie en Ville"
    }, {
      property: "og:description",
      content: "Première boutique de luxe au Togo."
    }, {
      property: "og:url",
      content: "/"
    }],
    links: [{
      rel: "canonical",
      href: "/"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./catalogue.index-Wa3dLI-M.mjs");
const Route$3 = createFileRoute("/catalogue/")({
  head: () => ({
    meta: [{
      title: "Catalogue — LPV"
    }, {
      name: "description",
      content: "Découvrez notre catalogue complet : parfums, montres, bagagerie, beauté, spiritueux et plus."
    }, {
      property: "og:title",
      content: "Catalogue — La Parfumerie en Ville"
    }, {
      property: "og:url",
      content: "/catalogue"
    }],
    links: [{
      rel: "canonical",
      href: "/catalogue"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const products = [
  {
    id: "dior-sauvage-edp-100",
    name: "Sauvage Eau de Parfum",
    brand: "Dior",
    category: "Parfums",
    price: 62e3,
    variant: "100 ml — EDP",
    featured: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80",
    description: "Une fraîcheur radicale, un nom qui claque comme un coup de fouet. Sauvage est une composition libre et noble."
  },
  {
    id: "chanel-n5-edp-50",
    name: "N°5 Eau de Parfum",
    brand: "Chanel",
    category: "Parfums",
    price: 78500,
    variant: "50 ml — EDP",
    featured: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80",
    description: "L'icône absolue. Un bouquet floral aldéhydé légendaire, signature d'une féminité intemporelle."
  },
  {
    id: "hermes-terre-edt-100",
    name: "Terre d'Hermès",
    brand: "Hermès",
    category: "Parfums",
    price: 71e3,
    variant: "100 ml — EDT",
    featured: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80",
    description: "Un récit symbolique qui explore la relation de l'homme à la terre, entre minéral et végétal."
  },
  {
    id: "guerlain-mon-edp-50",
    name: "Mon Guerlain",
    brand: "Guerlain",
    category: "Parfums",
    price: 58e3,
    variant: "50 ml — EDP",
    inStock: true,
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=80",
    description: "Un hommage à la féminité moderne, lumineuse et sensuelle."
  },
  {
    id: "tumi-alpha-bravo",
    name: "Alpha Bravo Backpack",
    brand: "Tumi",
    category: "Bagagerie",
    price: 185e3,
    featured: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80",
    description: "L'excellence du voyage, fonctionnalité et raffinement signés Tumi."
  },
  {
    id: "lancome-vie-edp-75",
    name: "La Vie Est Belle",
    brand: "Lancôme",
    category: "Parfums",
    price: 67500,
    variant: "75 ml — EDP",
    featured: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=900&q=80",
    description: "Un manifeste de bonheur en fragrance, gourmand et floral."
  },
  {
    id: "boss-bottled-edp-100",
    name: "Boss Bottled",
    brand: "Boss",
    category: "Parfums",
    price: 54e3,
    variant: "100 ml — EDP",
    inStock: true,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=900&q=80",
    description: "L'élégance masculine moderne, boisée et raffinée."
  },
  {
    id: "cartier-declaration-edt-100",
    name: "Déclaration",
    brand: "Cartier",
    category: "Parfums",
    price: 89e3,
    variant: "100 ml — EDT",
    featured: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?auto=format&fit=crop&w=900&q=80",
    description: "Une déclaration d'amour signée Jean-Claude Ellena."
  },
  {
    id: "bvlgari-man-wood-edp-100",
    name: "Man Wood Essence",
    brand: "Bvlgari",
    category: "Parfums",
    price: 64500,
    variant: "100 ml — EDP",
    inStock: true,
    image: "https://images.unsplash.com/photo-1610461888750-10bfc601b874?auto=format&fit=crop&w=900&q=80",
    description: "Une essence boisée intense, racée et contemporaine."
  },
  {
    id: "givenchy-interdit-edp-50",
    name: "L'Interdit",
    brand: "Givenchy",
    category: "Parfums",
    price: 59e3,
    variant: "50 ml — EDP",
    inStock: true,
    image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=900&q=80",
    description: "L'audace florale d'un parfum culte, réinventé."
  },
  {
    id: "mauboussin-promise",
    name: "Promise Me",
    brand: "Mauboussin",
    category: "Parfums",
    price: 53e3,
    variant: "90 ml — EDP",
    inStock: true,
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=900&q=80",
    description: "Une promesse de tendresse, fruitée et florale."
  },
  {
    id: "kenzo-flower-edp-50",
    name: "Flower by Kenzo",
    brand: "Kenzo",
    category: "Parfums",
    price: 48e3,
    variant: "50 ml — EDP",
    inStock: true,
    image: "https://images.unsplash.com/photo-1599733589046-8a35aef4ff70?auto=format&fit=crop&w=900&q=80",
    description: "Un coquelicot poudré, signature poétique de la maison Kenzo."
  },
  {
    id: "rayban-aviator",
    name: "Aviator Classic",
    brand: "Ray-Ban",
    category: "Lunetterie",
    price: 95e3,
    featured: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80",
    description: "L'icône intemporelle de l'aviation, monture dorée légendaire."
  },
  {
    id: "moet-imperial-brut-75",
    name: "Impérial Brut",
    brand: "Moët & Chandon",
    category: "Spiritueux",
    price: 35e3,
    variant: "75 cl",
    inStock: true,
    image: "https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=900&q=80",
    description: "Le champagne emblématique de la maison Moët, festif et raffiné."
  },
  {
    id: "hennessy-vsop-70",
    name: "VSOP Privilège",
    brand: "Hennessy",
    category: "Spiritueux",
    price: 42e3,
    variant: "70 cl",
    inStock: true,
    image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=900&q=80",
    description: "Le cognac de référence, équilibre parfait de finesse et de caractère."
  }
];
const getProduct = (id) => products.find((p) => p.id === id);
const featuredProducts = () => products.filter((p) => p.featured);
const productsByCategory = (cat) => products.filter((p) => p.category.toLowerCase() === cat.toLowerCase());
const productsByBrand = (brand) => products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
const formatPrice = (price) => `${price.toLocaleString("fr-FR")} FCFA`;
const $$splitNotFoundComponentImporter$2 = () => import("./product._id-CJhH60jm.mjs");
const $$splitComponentImporter$2 = () => import("./product._id-DYJCdoPS.mjs");
const Route$2 = createFileRoute("/product/$id")({
  loader: ({
    params
  }) => {
    const p = getProduct(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({
    loaderData
  }) => ({
    meta: [{
      title: `${loaderData?.brand} ${loaderData?.name} — LPV`
    }, {
      name: "description",
      content: loaderData?.description ?? ""
    }, {
      property: "og:title",
      content: `${loaderData?.brand} ${loaderData?.name}`
    }, {
      property: "og:description",
      content: loaderData?.description ?? ""
    }, {
      property: "og:image",
      content: loaderData?.image ?? ""
    }, {
      property: "og:url",
      content: `/product/${loaderData?.id}`
    }, {
      property: "og:type",
      content: "product"
    }],
    links: [{
      rel: "canonical",
      href: `/product/${loaderData?.id}`
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$2, "notFoundComponent")
});
const categories = [
  {
    name: "Parfums",
    slug: "parfums",
    icon: Sparkles,
    description: "Les plus grandes maisons de parfumerie mondiale",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1600&q=80"
  },
  {
    name: "Montres",
    slug: "montres",
    icon: Watch,
    description: "Horlogerie d'exception et garde-temps de prestige",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1600&q=80"
  },
  {
    name: "Bagagerie",
    slug: "bagagerie",
    icon: Briefcase,
    description: "L'art du voyage signé par les meilleures maisons",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1600&q=80"
  },
  {
    name: "Beauté",
    slug: "beaute",
    icon: Palette,
    description: "Soins et maquillage des plus prestigieuses maisons",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=80"
  },
  {
    name: "Maroquinerie",
    slug: "maroquinerie",
    icon: ShoppingBag,
    description: "Sacs et accessoires en cuir d'exception",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80"
  },
  {
    name: "Lunetterie",
    slug: "lunetterie",
    icon: Glasses,
    description: "Lunettes solaires et de vue de créateurs",
    image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1600&q=80"
  },
  {
    name: "Spiritueux",
    slug: "spiritueux",
    icon: Wine,
    description: "Champagnes, cognacs et spiritueux d'exception",
    image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=1600&q=80"
  }
];
const getCategory = (slug2) => categories.find((c) => c.slug === slug2.toLowerCase());
const $$splitNotFoundComponentImporter$1 = () => import("./catalogue._category-OxrvHSWI.mjs");
const $$splitComponentImporter$1 = () => import("./catalogue._category-C-RWyImZ.mjs");
const Route$1 = createFileRoute("/catalogue/$category")({
  loader: ({
    params
  }) => {
    const cat = getCategory(params.category);
    if (!cat) throw notFound();
    return cat;
  },
  head: ({
    loaderData
  }) => ({
    meta: [{
      title: `${loaderData?.name ?? "Catégorie"} — LPV`
    }, {
      name: "description",
      content: loaderData?.description ?? ""
    }, {
      property: "og:title",
      content: `${loaderData?.name} — LPV`
    }, {
      property: "og:url",
      content: `/catalogue/${loaderData?.slug}`
    }],
    links: [{
      rel: "canonical",
      href: `/catalogue/${loaderData?.slug}`
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent")
});
const slug = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const make = (name, category, tagline) => ({
  name,
  slug: slug(name),
  category,
  tagline
});
const brands = [
  make("Dior", "Parfumerie", "Maison française d'excellence"),
  make("Chanel", "Parfumerie", "L'élégance intemporelle"),
  make("Hermès", "Parfumerie", "Artisanat parisien"),
  make("Guerlain", "Parfumerie", "Parfumeur depuis 1828"),
  make("Givenchy", "Parfumerie", "Couture & parfum"),
  make("Lancôme", "Parfumerie", "Beauté française"),
  make("Kenzo", "Parfumerie", "Poésie florale"),
  make("Bvlgari", "Parfumerie", "Joaillerie italienne"),
  make("Lacoste", "Parfumerie"),
  make("Boss", "Parfumerie"),
  make("Cerruti 1881", "Parfumerie"),
  make("Burberry", "Parfumerie"),
  make("Versace", "Parfumerie"),
  make("Paco Rabanne", "Parfumerie"),
  make("Carolina Herrera", "Parfumerie"),
  make("Jean Paul Gaultier", "Parfumerie"),
  make("Dolce & Gabbana", "Parfumerie"),
  make("Yves Saint Laurent", "Parfumerie"),
  make("Armani", "Parfumerie"),
  make("Valentino", "Parfumerie"),
  make("Viktor & Rolf", "Parfumerie"),
  make("Cartier", "Horlogerie", "Joaillier des rois"),
  make("Mauboussin", "Horlogerie", "Joaillerie parisienne"),
  make("Tumi", "Maroquinerie & Bagagerie", "L'art du voyage"),
  make("Louis Vuitton", "Maroquinerie & Bagagerie"),
  make("Majorica", "Bijoux", "Perles d'exception"),
  make("Dior Beauty", "Beauté"),
  make("Chanel Beauty", "Beauté")
];
const getBrand = (s) => brands.find((b) => b.slug === s);
const $$splitNotFoundComponentImporter = () => import("./brand._slug-CSvLyxW4.mjs");
const $$splitComponentImporter = () => import("./brand._slug-D5glLY3T.mjs");
const Route = createFileRoute("/brand/$slug")({
  loader: ({
    params
  }) => {
    const b = getBrand(params.slug);
    if (!b) throw notFound();
    return b;
  },
  head: ({
    loaderData
  }) => ({
    meta: [{
      title: `${loaderData?.name} — LPV`
    }, {
      name: "description",
      content: `Découvrez la maison ${loaderData?.name} chez La Parfumerie en Ville à Lomé.`
    }, {
      property: "og:title",
      content: `${loaderData?.name} — LPV`
    }, {
      property: "og:url",
      content: `/brand/${loaderData?.slug}`
    }],
    links: [{
      rel: "canonical",
      href: `/brand/${loaderData?.slug}`
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
const WishlistRoute = Route$a.update({
  id: "/wishlist",
  path: "/wishlist",
  getParentRoute: () => Route$b
});
const UniversRoute = Route$9.update({
  id: "/univers",
  path: "/univers",
  getParentRoute: () => Route$b
});
const GalerieRoute = Route$8.update({
  id: "/galerie",
  path: "/galerie",
  getParentRoute: () => Route$b
});
const ContactRoute = Route$7.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$b
});
const AdminRoute = Route$6.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$b
});
const AProposRoute = Route$5.update({
  id: "/a-propos",
  path: "/a-propos",
  getParentRoute: () => Route$b
});
const IndexRoute = Route$4.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$b
});
const CatalogueIndexRoute = Route$3.update({
  id: "/catalogue/",
  path: "/catalogue/",
  getParentRoute: () => Route$b
});
const ProductIdRoute = Route$2.update({
  id: "/product/$id",
  path: "/product/$id",
  getParentRoute: () => Route$b
});
const CatalogueCategoryRoute = Route$1.update({
  id: "/catalogue/$category",
  path: "/catalogue/$category",
  getParentRoute: () => Route$b
});
const BrandSlugRoute = Route.update({
  id: "/brand/$slug",
  path: "/brand/$slug",
  getParentRoute: () => Route$b
});
const rootRouteChildren = {
  IndexRoute,
  AProposRoute,
  AdminRoute,
  ContactRoute,
  GalerieRoute,
  UniversRoute,
  WishlistRoute,
  BrandSlugRoute,
  CatalogueCategoryRoute,
  ProductIdRoute,
  CatalogueIndexRoute
};
const routeTree = Route$b._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$2 as R,
  Route$1 as a,
  Route as b,
  brands as c,
  categories as d,
  formatPrice as e,
  featuredProducts as f,
  productsByBrand as g,
  productsByCategory as h,
  products as p,
  router as r,
  useWishlist as u
};
