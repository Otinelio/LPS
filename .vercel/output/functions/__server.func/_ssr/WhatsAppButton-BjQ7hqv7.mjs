import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { w as waLink } from "./whatsapp-DA8hX_oS.mjs";
import { h as MessageCircle } from "../_libs/lucide-react.mjs";
function WhatsAppButton({
  message,
  className = "btn-gold",
  children = "Contacter via WhatsApp"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href: waLink(message),
      target: "_blank",
      rel: "noreferrer",
      className,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
        children
      ]
    }
  );
}
export {
  WhatsAppButton as W
};
