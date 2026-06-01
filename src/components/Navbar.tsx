import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useWishlist } from "@/store/wishlist";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/univers", label: "Univers" },
  { to: "/a-propos", label: "À Propos" },
  { to: "/galerie", label: "Galerie" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouterState();
  const wishlist = useWishlist();
  const isHome = router.location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [router.location.pathname]);

  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-[#0A0A0A] border-b border-[color:var(--gold)]/20"
          : "bg-transparent"
      }`}
    >
      <div className="container-lpv flex items-center justify-between h-20">
        <Link to="/" className="flex items-baseline gap-3 group">
          <span className="font-display text-3xl tracking-tight text-gold leading-none">
            LPV
          </span>
          <span className="hidden sm:inline small-caps text-ivory/70 group-hover:text-gold transition-colors">
            La Parfumerie en Ville
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="nav-link"
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/wishlist"
            className="relative p-2 text-ivory hover:text-gold transition-colors"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlist.ids.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-gold text-black text-[10px] font-semibold rounded-full h-4 min-w-4 px-1 flex items-center justify-center">
                {wishlist.ids.length}
              </span>
            )}
          </Link>
          <Link to="/contact" className="hidden md:inline-flex btn-outline-gold !py-2.5 !px-5 !text-xs">
            Nous Contacter
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 text-ivory hover:text-gold"
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-[#0A0A0A] overflow-hidden border-t border-[color:var(--gold)]/15"
          >
            <div className="container-lpv flex flex-col py-6 gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="nav-link py-3 border-b border-[color:var(--gold)]/10"
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              ))}
              <Link to="/contact" className="btn-gold mt-4">
                Nous Contacter
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
