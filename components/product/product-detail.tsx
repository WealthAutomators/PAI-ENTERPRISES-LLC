"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, Truck, RotateCcw, Check } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useRecentlyViewed } from "@/context/RecentlyViewedContext";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductReviews } from "@/components/product/product-reviews";
import { RelatedProducts, RecentlyViewedCarousel } from "@/components/product/product-carousel";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-layout";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/ui/star-rating";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { Separator } from "@/components/ui/separator";
import { company } from "@/data/company";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const defaultVariants = useMemo(() => {
    const next: Record<string, string> = {};
    product.variants?.forEach((variant) => {
      next[variant.name] = variant.options[0];
    });
    return next;
  }, [product]);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(defaultVariants);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { recentlyViewed, addRecentlyViewed } = useRecentlyViewed();
  const router = useRouter();
  const inWishlist = isInWishlist(product.id);
  const hasDiscount = product.salePrice && product.salePrice < product.price;

  useEffect(() => {
    addRecentlyViewed(product.slug);
    setSelectedVariants(defaultVariants);
    setQuantity(1);
  }, [product.slug, addRecentlyViewed, defaultVariants]);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariants);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariants);
    router.push("/checkout");
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: product.images,
    brand: { "@type": "Brand", name: company.name },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.salePrice ?? product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        breadcrumbs={[
          { label: "Shop", href: "/shop" },
          { label: product.category, href: `/categories/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      <Container className="py-8 md:py-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} name={product.name} />

          <div className="flex flex-col">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {product.category}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{product.shortDescription}</p>

            <StarRating rating={product.rating} reviews={product.reviews} className="mt-4" size="md" />

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {hasDiscount ? (
                <>
                  <span className="text-2xl font-medium">{formatPrice(product.salePrice!)}</span>
                  <span className="text-lg text-muted-foreground line-through">{formatPrice(product.price)}</span>
                </>
              ) : (
                <span className="text-2xl font-medium">{formatPrice(product.price)}</span>
              )}
            </div>

            {product.variants?.map((variant) => (
              <div key={variant.name} className="mt-6">
                <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {variant.name}: {selectedVariants[variant.name]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {variant.options.map((option) => {
                    const active = selectedVariants[variant.name] === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedVariants((prev) => ({ ...prev, [variant.name]: option }))}
                        className={cn(
                          "min-h-10 border px-3 py-2 text-sm transition-colors",
                          active
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-card hover:border-foreground"
                        )}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuantitySelector quantity={quantity} onChange={setQuantity} max={product.stock} />
              <span className="text-sm text-muted-foreground">
                {product.stock > 0 ? (
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-olive" />
                    In stock
                  </span>
                ) : (
                  "Out of stock"
                )}
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={product.stock === 0}>
                {addedToCart ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to cart
                  </>
                )}
              </Button>
              <Button size="lg" variant="outline" className="flex-1" onClick={handleBuyNow} disabled={product.stock === 0}>
                Buy now
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => toggleWishlist(product.id)}
                aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart className={cn("h-4 w-4", inWishlist && "fill-accent text-accent")} />
              </Button>
            </div>

            <Separator className="my-8" />

            <p className="leading-relaxed text-muted-foreground">{product.description}</p>

            <div className="mt-6 space-y-1 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">SKU:</span> {product.sku}
              </p>
              <p>
                <span className="font-medium text-foreground">Category:</span>{" "}
                <Link href={`/categories/${product.categorySlug}`} className="hover:underline">
                  {product.category}
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 space-y-12">
          <section>
            <h2 className="font-serif text-2xl font-medium">Details</h2>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium">Specifications</h2>
            <dl className="mt-4 max-w-lg divide-y divide-border border border-border">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between px-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{key}</dt>
                  <dd className="font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="border border-border bg-muted/30 p-6">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-primary" />
                <h2 className="font-serif text-xl">Shipping</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Free standard shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}. Standard delivery takes 3–5 business days.
                Express shipping (1–2 business days) is available at checkout for $14.99.
                We ship to all 50 US states.
              </p>
            </section>

            <section className="border border-border bg-muted/30 p-6">
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-primary" />
                <h2 className="font-serif text-xl">Returns</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                30-day returns on unused items in original packaging. Use the contact form to start a return.
                Refunds are processed within 5–7 business days after we receive the parcel.
              </p>
            </section>
          </div>
        </div>
      </Container>

      <ProductReviews product={product} />
      <RelatedProducts product={product} />
      <RecentlyViewedCarousel slugs={recentlyViewed} currentSlug={product.slug} />
    </>
  );
}
