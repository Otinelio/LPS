import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Lock, LogOut, Package, Star, Tag, FileText } from "lucide-react";
import { products as seedProducts, formatPrice, type Product } from "@/data/products";

const PIN = "9999";
const STORAGE_KEY = "lpv-admin-products";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — LPV" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("lpv-admin-ok") === "1") setAuthed(true);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === PIN) {
      sessionStorage.setItem("lpv-admin-ok", "1");
      setAuthed(true);
    } else setError("Code PIN incorrect");
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] p-4">
        <form onSubmit={submit} className="bg-charcoal border border-[color:var(--gold)]/20 p-10 w-full max-w-md text-center">
          <Lock className="h-9 w-9 text-gold mx-auto mb-6" />
          <h1 className="font-display text-3xl text-ivory">Espace Admin</h1>
          <p className="text-ivory/60 text-sm mt-2">PIN: 1221 (démo)</p>
          <input
            type="password"
            value={pin}
            onChange={(e) => { setPin(e.target.value); setError(""); }}
            placeholder="Code PIN"
            className="w-full bg-black border border-[color:var(--gold)]/30 text-ivory px-4 py-3 focus:border-gold outline-none text-center text-lg tracking-[0.5em] mt-8"
            autoFocus
          />
          {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
          <button type="submit" className="btn-gold w-full mt-6">Entrer</button>
          <Link to="/" className="block text-ivory/50 text-xs mt-6 hover:text-gold">Retour au site</Link>
        </form>
      </div>
    );
  }

  return <AdminDashboard onLogout={() => { sessionStorage.removeItem("lpv-admin-ok"); setAuthed(false); }} />;
}

type Tab = "products" | "featured" | "promos" | "content";

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("products");
  const [productList, setProductList] = useState<Product[]>(() => {
    if (typeof window === "undefined") return seedProducts;
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : seedProducts;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productList));
  }, [productList]);

  const blank: Product = {
    id: "",
    name: "",
    brand: "",
    category: "Parfums",
    price: 0,
    image: "",
    description: "",
    inStock: true,
  };
  const [draft, setDraft] = useState<Product>(blank);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.id || !draft.name) return;
    setProductList((list) => {
      const exists = list.find((p) => p.id === draft.id);
      return exists ? list.map((p) => (p.id === draft.id ? draft : p)) : [...list, draft];
    });
    setDraft(blank);
  };

  const tabs: { id: Tab; label: string; icon: typeof Package }[] = [
    { id: "products", label: "Produits", icon: Package },
    { id: "featured", label: "Mise en avant", icon: Star },
    { id: "promos", label: "Promotions", icon: Tag },
    { id: "content", label: "Contenu", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-ivory">
      <header className="border-b border-[color:var(--gold)]/20 bg-charcoal">
        <div className="container-lpv flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl text-gold">LPV</span>
            <span className="small-caps text-ivory/60">Admin</span>
          </div>
          <div className="flex gap-3">
            <Link to="/" className="small-caps text-xs text-ivory/60 hover:text-gold">Voir le site</Link>
            <button onClick={onLogout} className="small-caps text-xs text-ivory/60 hover:text-gold flex items-center gap-2">
              <LogOut className="h-3 w-3" /> Quitter
            </button>
          </div>
        </div>
      </header>

      <div className="container-lpv py-10 grid lg:grid-cols-[220px_1fr] gap-10">
        <aside className="space-y-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors border-l-2 ${
                tab === t.id ? "border-gold text-gold bg-charcoal" : "border-transparent text-ivory/60 hover:text-gold"
              }`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </aside>

        <main>
          {tab === "products" && (
            <div className="space-y-10">
              <form onSubmit={save} className="bg-charcoal border border-[color:var(--gold)]/20 p-6 grid md:grid-cols-2 gap-4">
                <h2 className="font-display text-2xl text-ivory md:col-span-2">Ajouter / Modifier un produit</h2>
                {[
                  ["id", "Identifiant"],
                  ["name", "Nom"],
                  ["brand", "Marque"],
                  ["image", "URL image"],
                  ["variant", "Variante"],
                ].map(([k, label]) => (
                  <input
                    key={k}
                    placeholder={label}
                    value={(draft as any)[k] ?? ""}
                    onChange={(e) => setDraft({ ...draft, [k]: e.target.value })}
                    className="bg-black border border-[color:var(--gold)]/30 text-ivory px-3 py-2 text-sm focus:border-gold outline-none"
                  />
                ))}
                <select
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value as Product["category"] })}
                  className="bg-black border border-[color:var(--gold)]/30 text-ivory px-3 py-2 text-sm focus:border-gold outline-none"
                >
                  {["Parfums","Montres","Bagagerie","Beauté","Maroquinerie","Lunetterie","Spiritueux"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Prix FCFA"
                  value={draft.price || ""}
                  onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}
                  className="bg-black border border-[color:var(--gold)]/30 text-ivory px-3 py-2 text-sm focus:border-gold outline-none"
                />
                <textarea
                  placeholder="Description"
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  className="md:col-span-2 bg-black border border-[color:var(--gold)]/30 text-ivory px-3 py-2 text-sm focus:border-gold outline-none resize-none"
                  rows={3}
                />
                <label className="flex items-center gap-3 text-sm text-ivory/70">
                  <input
                    type="checkbox"
                    checked={draft.inStock ?? true}
                    onChange={(e) => setDraft({ ...draft, inStock: e.target.checked })}
                  />
                  En stock
                </label>
                <div className="flex gap-3 md:col-span-2">
                  <button type="submit" className="btn-gold !py-2.5 !text-xs">Enregistrer</button>
                  <button type="button" onClick={() => setDraft(blank)} className="btn-outline-gold !py-2.5 !text-xs">Réinitialiser</button>
                </div>
              </form>

              <div>
                <h2 className="font-display text-2xl text-ivory mb-4">Catalogue ({productList.length})</h2>
                <div className="overflow-x-auto border border-[color:var(--gold)]/20">
                  <table className="w-full text-sm">
                    <thead className="bg-charcoal text-gold small-caps text-[10px]">
                      <tr>
                        <th className="text-left p-3">Produit</th>
                        <th className="text-left p-3">Marque</th>
                        <th className="text-left p-3">Catégorie</th>
                        <th className="text-right p-3">Prix</th>
                        <th className="p-3">Stock</th>
                        <th className="p-3"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {productList.map((p) => (
                        <tr key={p.id} className="border-t border-[color:var(--gold)]/10">
                          <td className="p-3 text-ivory">{p.name}</td>
                          <td className="p-3 text-ivory/70">{p.brand}</td>
                          <td className="p-3 text-ivory/70">{p.category}</td>
                          <td className="p-3 text-right text-gold">{formatPrice(p.price)}</td>
                          <td className="p-3 text-center text-xs">{p.inStock !== false ? "Oui" : "Non"}</td>
                          <td className="p-3 text-right flex gap-2 justify-end">
                            <button onClick={() => setDraft(p)} className="text-xs text-gold hover:underline">Éditer</button>
                            <button onClick={() => setProductList((l) => l.filter((x) => x.id !== p.id))} className="text-xs text-red-400 hover:underline">Suppr.</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {tab === "featured" && (
            <div>
              <h2 className="font-display text-2xl text-ivory mb-6">Mise en avant page d'accueil</h2>
              <div className="grid md:grid-cols-2 gap-3">
                {productList.map((p) => (
                  <label key={p.id} className="flex items-center gap-4 bg-charcoal border border-[color:var(--gold)]/15 p-4 hover:border-gold transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!p.featured}
                      onChange={(e) => setProductList((l) => l.map((x) => x.id === p.id ? { ...x, featured: e.target.checked } : x))}
                    />
                    <span className="text-ivory text-sm">{p.brand} — {p.name}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {tab === "promos" && (
            <div>
              <h2 className="font-display text-2xl text-ivory mb-3">Promotions</h2>
              <p className="text-ivory/60 text-sm">Module de promotion à venir. Les remises seront affichées via badges sur les fiches produit.</p>
            </div>
          )}

          {tab === "content" && (
            <div>
              <h2 className="font-display text-2xl text-ivory mb-3">Contenu éditorial</h2>
              <p className="text-ivory/60 text-sm">Édition des textes d'accueil et À propos disponible prochainement.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
