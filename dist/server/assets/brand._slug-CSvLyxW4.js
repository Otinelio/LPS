import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
const SplitNotFoundComponent = () => /* @__PURE__ */ jsxs("div", { className: "pt-40 text-center", children: [
  /* @__PURE__ */ jsx("h1", { className: "font-display text-3xl text-ivory", children: "Marque introuvable" }),
  /* @__PURE__ */ jsx(Link, { to: "/univers", className: "btn-outline-gold mt-6", children: "Voir nos marques" })
] });
export {
  SplitNotFoundComponent as notFoundComponent
};
