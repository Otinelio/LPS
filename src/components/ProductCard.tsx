import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useWishlist } from "@/store/wishlist";
import { formatPrice, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const wishlist = useWishlist();
  const liked = wishlist.has(product.id);
  return (
    <div className="product-card bg-charcoal group relative">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="block aspect-[4/5] overflow-hidden bg-black relative"
      >
        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.inStock === false && (
          <span className="absolute top-3 left-3 bg-charcoal/90 text-ivory/80 italic text-xs px-3 py-1 border border-[color:var(--gold)]/30">
            Sold out
          </span>
        )}
      </Link>
      <button
        onClick={(e) => {
          e.preventDefault();
          wishlist.toggle(product.id);
        }}
        aria-label="Ajouter à la sélection"
        className={`absolute top-3 right-3 p-2 bg-black/60 backdrop-blur-sm border transition-all ${
          liked ? "border-gold text-gold" : "border-[color:var(--gold)]/30 text-ivory/80 hover:text-gold hover:border-gold"
        }`}
      >
        <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
      </button>
      <div className="p-5">
        <div className="small-caps text-gold mb-2">{product.brand}</div>
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className="font-display text-xl text-ivory hover:text-gold transition-colors line-clamp-1"
        >
          {product.name}
        </Link>
        {product.variant && (
          <div className="text-xs text-ivory/50 mt-1">{product.variant}</div>
        )}
        <div className="mt-4 flex items-center justify-between">
          <span className="font-sans text-gold tracking-wide">{formatPrice(product.price)}</span>
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            className="text-xs small-caps text-ivory/60 hover:text-gold transition-colors"
          >
            Découvrir
          </Link>
        </div>
      </div>
    </div>
  );
}
