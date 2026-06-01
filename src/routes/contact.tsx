import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Clock, Instagram, MessageCircle } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { waLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — LPV | Boutiques à Lomé" },
      { name: "description", content: "Contactez La Parfumerie en Ville. Boutiques Assivito et Millenium, ouvertes Lun-Sam 8h-20h." },
      { property: "og:title", content: "Contact — La Parfumerie en Ville" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", contact: "", message: "" });

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Nouveau message LPV\nNom: ${form.name}\nContact: ${form.contact}\nMessage: ${form.message}`;
    window.open(waLink(msg), "_blank");
  };

  return (
    <PageTransition>
      <section className="pt-32 pb-16 bg-[#0A0A0A] border-b border-[color:var(--gold)]/20 text-center">
        <div className="container-lpv">
          <span className="small-caps text-gold">Restons en contact</span>
          <h1 className="editorial-heading text-5xl md:text-7xl text-ivory mt-3">
            Nous <span className="italic">Rencontrer</span>
          </h1>
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0A]">
        <div className="container-lpv grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="bg-charcoal border border-[color:var(--gold)]/20 p-8">
              <span className="small-caps text-gold">Boutique principale</span>
              <h3 className="font-display text-2xl text-ivory mt-2">Assivito</h3>
              <div className="space-y-3 mt-5 text-ivory/75 text-sm">
                <p className="flex items-start gap-3"><MapPin className="h-4 w-4 text-gold mt-0.5 shrink-0" /> Immeuble Ramco, Avenue du 24 Janvier, Lomé</p>
                <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-gold shrink-0" /> +228 91 91 07 07</p>
              </div>
            </div>

            <div className="bg-charcoal border border-[color:var(--gold)]/20 p-8">
              <span className="small-caps text-gold">Seconde adresse</span>
              <h3 className="font-display text-2xl text-ivory mt-2">Millenium</h3>
              <div className="space-y-3 mt-5 text-ivory/75 text-sm">
                <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-gold shrink-0" /> +228 91 91 05 05</p>
              </div>
            </div>

            <div className="bg-charcoal border border-[color:var(--gold)]/20 p-8">
              <span className="small-caps text-gold">Horaires</span>
              <div className="space-y-2 mt-5 text-ivory/75 text-sm">
                <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-gold shrink-0" /> Lun–Sam : 8h – 20h</p>
                <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-gold shrink-0" /> Dim & Jours fériés : 9h – 13h</p>
              </div>
            </div>

            <a
              href="https://instagram.com/lpv_laparfumerieenville"
              target="_blank"
              rel="noreferrer"
              className="bg-charcoal border border-[color:var(--gold)]/20 p-8 hover:border-gold transition-colors block"
            >
              <span className="small-caps text-gold">Suivez-nous</span>
              <p className="flex items-center gap-3 mt-4 text-ivory">
                <Instagram className="h-5 w-5 text-gold" /> @lpv_laparfumerieenville
              </p>
            </a>
          </div>

          <div>
            <form onSubmit={send} className="bg-charcoal border border-[color:var(--gold)]/20 p-8 space-y-5">
              <div>
                <h3 className="font-display text-2xl text-ivory">Écrivez-nous</h3>
                <p className="text-ivory/60 text-sm mt-2">Votre message sera transmis directement sur WhatsApp.</p>
              </div>
              <div>
                <label className="small-caps text-gold text-[10px] block mb-2">Nom</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-sm"
                />
              </div>
              <div>
                <label className="small-caps text-gold text-[10px] block mb-2">Téléphone ou Email</label>
                <input
                  required
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="w-full bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-sm"
                />
              </div>
              <div>
                <label className="small-caps text-gold text-[10px] block mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-sm resize-none"
                />
              </div>
              <button type="submit" className="btn-gold w-full">
                <MessageCircle className="h-4 w-4" /> Envoyer via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-charcoal">
        <iframe
          title="Carte LPV Lomé"
          src="https://www.google.com/maps?q=Avenue+du+24+Janvier,+Lom%C3%A9,+Togo&output=embed"
          className="w-full h-[450px] grayscale-[40%] contrast-[1.1]"
          loading="lazy"
        />
      </section>
    </PageTransition>
  );
}
