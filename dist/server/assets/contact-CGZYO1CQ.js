import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { MapPin, Phone, Clock, Instagram, MessageCircle } from "lucide-react";
import { P as PageTransition } from "./PageTransition-XtEBLf7k.js";
import { w as waLink } from "./whatsapp-DA8hX_oS.js";
import "framer-motion";
function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    message: ""
  });
  const send = (e) => {
    e.preventDefault();
    const msg = `Nouveau message LPV
Nom: ${form.name}
Contact: ${form.contact}
Message: ${form.message}`;
    window.open(waLink(msg), "_blank");
  };
  return /* @__PURE__ */ jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsx("section", { className: "pt-32 pb-16 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20 text-center", children: /* @__PURE__ */ jsxs("div", { className: "container-lpv", children: [
      /* @__PURE__ */ jsx("span", { className: "small-caps text-gold", children: "Restons en contact" }),
      /* @__PURE__ */ jsxs("h1", { className: "editorial-heading text-5xl md:text-7xl text-ivory mt-3", children: [
        "Nous ",
        /* @__PURE__ */ jsx("span", { className: "italic", children: "Rencontrer" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-20 bg-[#0A0A0A]", children: /* @__PURE__ */ jsxs("div", { className: "container-lpv grid lg:grid-cols-2 gap-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-charcoal border border-[color:var(--gold)]/20 p-8", children: [
          /* @__PURE__ */ jsx("span", { className: "small-caps text-gold", children: "Boutique principale" }),
          /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl text-ivory mt-2", children: "Assivito" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3 mt-5 text-ivory/75 text-sm", children: [
            /* @__PURE__ */ jsxs("p", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4 text-gold mt-0.5 shrink-0" }),
              " Immeuble Ramco, Avenue du 24 Janvier, Lomé"
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Phone, { className: "h-4 w-4 text-gold shrink-0" }),
              " +228 91 91 07 07"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-charcoal border border-[color:var(--gold)]/20 p-8", children: [
          /* @__PURE__ */ jsx("span", { className: "small-caps text-gold", children: "Seconde adresse" }),
          /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl text-ivory mt-2", children: "Millenium" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-3 mt-5 text-ivory/75 text-sm", children: /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(Phone, { className: "h-4 w-4 text-gold shrink-0" }),
            " +228 91 91 05 05"
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-charcoal border border-[color:var(--gold)]/20 p-8", children: [
          /* @__PURE__ */ jsx("span", { className: "small-caps text-gold", children: "Horaires" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2 mt-5 text-ivory/75 text-sm", children: [
            /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4 text-gold shrink-0" }),
              " Lun–Sam : 8h – 20h"
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4 text-gold shrink-0" }),
              " Dim & Jours fériés : 9h – 13h"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "https://instagram.com/lpv_laparfumerieenville", target: "_blank", rel: "noreferrer", className: "bg-charcoal border border-[color:var(--gold)]/20 p-8 hover:border-gold transition-colors block", children: [
          /* @__PURE__ */ jsx("span", { className: "small-caps text-gold", children: "Suivez-nous" }),
          /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-3 mt-4 text-ivory", children: [
            /* @__PURE__ */ jsx(Instagram, { className: "h-5 w-5 text-gold" }),
            " @lpv_laparfumerieenville"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("form", { onSubmit: send, className: "bg-charcoal border border-[color:var(--gold)]/20 p-8 space-y-5", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl text-ivory", children: "Écrivez-nous" }),
          /* @__PURE__ */ jsx("p", { className: "text-ivory/60 text-sm mt-2", children: "Votre message sera transmis directement sur WhatsApp." })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "small-caps text-gold text-[10px] block mb-2", children: "Nom" }),
          /* @__PURE__ */ jsx("input", { required: true, value: form.name, onChange: (e) => setForm({
            ...form,
            name: e.target.value
          }), className: "w-full bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-sm" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "small-caps text-gold text-[10px] block mb-2", children: "Téléphone ou Email" }),
          /* @__PURE__ */ jsx("input", { required: true, value: form.contact, onChange: (e) => setForm({
            ...form,
            contact: e.target.value
          }), className: "w-full bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-sm" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "small-caps text-gold text-[10px] block mb-2", children: "Message" }),
          /* @__PURE__ */ jsx("textarea", { required: true, rows: 5, value: form.message, onChange: (e) => setForm({
            ...form,
            message: e.target.value
          }), className: "w-full bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-sm resize-none" })
        ] }),
        /* @__PURE__ */ jsxs("button", { type: "submit", className: "btn-gold w-full", children: [
          /* @__PURE__ */ jsx(MessageCircle, { className: "h-4 w-4" }),
          " Envoyer via WhatsApp"
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-charcoal", children: /* @__PURE__ */ jsx("iframe", { title: "Carte LPV Lomé", src: "https://www.google.com/maps?q=Avenue+du+24+Janvier,+Lom%C3%A9,+Togo&output=embed", className: "w-full h-[450px] grayscale-[40%] contrast-[1.1]", loading: "lazy" }) })
  ] });
}
export {
  ContactPage as component
};
