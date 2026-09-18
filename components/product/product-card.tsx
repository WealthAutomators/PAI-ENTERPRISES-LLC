"use client";

import { memo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/ui/star-rating";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
  featured?: boolean;
}

export const ProductCard = memo(function ProductCard({ product, className, featured = false }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const hasDiscount = product.salePrice && product.salePrice < product.price;

  const handleAddToCart = () => {
    const selected: Record<string, string> = {};
    product.variants?.forEach((variant) => {
      selected[variant.name] = variant.options[0];
    });
    addToCart(product, 1, Object.keys(selected).length ? selected : undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      className={cn("group relative flex flex-col", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <div className={cn("relative overflow-hidden border border-border/70 bg-muted", featured ? "aspect-[4/5] md:aspect-[5/6]" : "aspect-[4/5]")}>
        <Link href={`/product/${product.slug}`} className="relative block h-full w-full">
          <Image
            src={product.images[0]}
            alt={`${product.name} — ${product.shortDescription}`}
            fill
            loading="lazy"
            className={cn(
              "object-cover transition-all duration-700",
              isHovered && product.images[1] ? "opacity-0 scale-105" : "opacity-100"
            )}
            sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name}, alternate view`}
              fill
              loading="lazy"
              className={cn(
                "object-cover transition-all duration-700",
                isHovered ? "opacity-100 scale-105" : "opacity-0"
              )}
              sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
            />
          )}
        </Link>

        {hasDiscount && (
          <Badge variant="sale" className="absolute left-3 top-3">
            Sale
          </Badge>
        )}
        {product.newArrival && !hasDiscount && (
          <Badge variant="outline" className="absolute left-3 top-3 bg-background/90">
            New
          </Badge>
        )}

        <button
          type="button"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center border border-border/80 bg-background/90 text-foreground transition-colors hover:bg-background"
          onClick={() => toggleWishlist(product.id)}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={cn("h-4 w-4", inWishlist && "fill-accent text-accent")} />
        </button>

        <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-sm:translate-y-0 max-sm:opacity-100">
          <Button className="w-full" size="sm" onClick={handleAddToCart}>
            {added ? (
              <>
                <Check className="h-4 w-4" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                Add to cart
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-1">
        <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{product.category}</p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium leading-snug text-foreground transition-colors hover:text-primary">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs leading-relaxed text-muted-foreground">{product.shortDescription}</p>
        <StarRating rating={product.rating} reviews={product.reviews} />
        <div className="mt-1 flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="text-sm font-medium">{formatPrice(product.salePrice!)}</span>
              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="text-sm font-medium">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
});
