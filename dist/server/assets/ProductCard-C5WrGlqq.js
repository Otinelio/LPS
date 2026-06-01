import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { u as useWishlist, e as formatPrice } from "./router-wVf6zFHf.js";
function ProductCard({ product }) {
  const wishlist = useWishlist();
  const liked = wishlist.has(product.id);
  return /* @__PURE__ */ jsxs("div", { className: "product-card bg-charcoal group relative", children: [
    /* @__PURE__ */ jsxs(
      Link,
      {
        to: "/product/$id",
        params: { id: product.id },
        className: "block aspect-[4/5] overflow-hidden bg-black relative",
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: product.image,
              alt: `${product.brand} ${product.name}`,
              loading: "lazy",
              className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            }
          ),
          product.inStock === false && /* @__PURE__ */ jsx("span", { className: "absolute top-3 left-3 bg-charcoal/90 text-ivory/80 italic text-xs px-3 py-1 border border-[color:var(--gold)]/30", children: "Sold out" })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: (e) => {
          e.preventDefault();
          wishlist.toggle(product.id);
        },
        "aria-label": "Ajouter à la sélection",
        className: `absolute top-3 right-3 p-2 bg-black/60 backdrop-blur-sm border transition-all ${liked ? "border-gold text-gold" : "border-[color:var(--gold)]/30 text-ivory/80 hover:text-gold hover:border-gold"}`,
        children: /* @__PURE__ */ jsx(Heart, { className: `h-4 w-4 ${liked ? "fill-current" : ""}` })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
      /* @__PURE__ */ jsx("div", { className: "small-caps text-gold mb-2", children: product.brand }),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/product/$id",
          params: { id: product.id },
          className: "font-display text-xl text-ivory hover:text-gold transition-colors line-clamp-1",
          children: product.name
        }
      ),
      product.variant && /* @__PURE__ */ jsx("div", { className: "text-xs text-ivory/50 mt-1", children: product.variant }),
      /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("span", { className: "font-sans text-gold tracking-wide", children: formatPrice(product.price) }),
        /* @__PURE__ */ jsx(
          Link,
          {
            to: "/product/$id",
            params: { id: product.id },
            className: "text-xs small-caps text-ivory/60 hover:text-gold transition-colors",
            children: "Découvrir"
          }
        )
      ] })
    ] })
  ] });
}
export {
  ProductCard as P
};
