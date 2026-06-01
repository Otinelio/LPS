import { jsxs, jsx } from "react/jsx-runtime";
import { MessageCircle } from "lucide-react";
import { w as waLink } from "./whatsapp-DA8hX_oS.js";
function WhatsAppButton({
  message,
  className = "btn-gold",
  children = "Contacter via WhatsApp"
}) {
  return /* @__PURE__ */ jsxs(
    "a",
    {
      href: waLink(message),
      target: "_blank",
      rel: "noreferrer",
      className,
      children: [
        /* @__PURE__ */ jsx(MessageCircle, { className: "h-4 w-4" }),
        children
      ]
    }
  );
}
export {
  WhatsAppButton as W
};
