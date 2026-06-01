import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[color:var(--gold)]/30 mt-24">
      <div className="container-lpv py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <h3 className="font-display text-3xl text-gold mb-3">LPV</h3>
          <p className="text-ivory/70 text-sm leading-relaxed max-w-xs">
            La maison des produits authentiques et de luxe à Lomé.
          </p>
          <div className="flex gap-3 mt-6">
            <a
              href="https://instagram.com/lpv_laparfumerieenville"
              target="_blank"
              rel="noreferrer"
              className="p-2 border border-[color:var(--gold)]/30 hover:border-gold hover:text-gold text-ivory/70 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 border border-[color:var(--gold)]/30 hover:border-gold hover:text-gold text-ivory/70 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="small-caps text-gold mb-5">Navigation</h4>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li><Link to="/catalogue" className="hover:text-gold transition-colors">Catalogue</Link></li>
            <li><Link to="/univers" className="hover:text-gold transition-colors">Univers des marques</Link></li>
            <li><Link to="/a-propos" className="hover:text-gold transition-colors">À propos</Link></li>
            <li><Link to="/galerie" className="hover:text-gold transition-colors">Galerie</Link></li>
            <li><Link to="/wishlist" className="hover:text-gold transition-colors">Ma sélection</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="small-caps text-gold mb-5">Boutiques</h4>
          <ul className="space-y-4 text-sm text-ivory/70">
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <span>Immeuble Ramco, Avenue du 24 Janvier, Lomé</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <div>
                <div>Assivito : +228 91 91 07 07</div>
                <div>Millenium : +228 91 91 05 05</div>
              </div>
            </li>
            <li className="flex gap-3">
              <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <div>
                <div>Lun–Sam 8h–20h</div>
                <div>Dim & Jours fériés 9h–13h</div>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="small-caps text-gold mb-5">La Maison</h4>
          <p className="text-sm text-ivory/70 leading-relaxed">
            La Parfumerie en Ville est une filiale du Groupe Ramco, acteur de
            référence du commerce de luxe au Togo depuis plusieurs décennies.
          </p>
        </div>
      </div>

      <div className="border-t border-[color:var(--gold)]/15">
        <div className="container-lpv py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-ivory/50">
          <span>© 2025 La Parfumerie en Ville — Groupe Ramco</span>
          <span className="small-caps">Lomé — Togo</span>
        </div>
      </div>
    </footer>
  );
}
