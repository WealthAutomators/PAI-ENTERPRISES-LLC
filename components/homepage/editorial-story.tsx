"use client";

import Image from "next/image";
import Link from "next/link";
import { editorialStory } from "@/data/homepage";
import { getProductBySlug, getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function EditorialStory() {
  const featured = getProductBySlug(editorialStory.featuredSlug);
  const products = getProductsBySlugs(editorialStory.productSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:pt-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
              {editorialStory.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-5xl">
              {editorialStory.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{editorialStory.description}</p>
            <Button asChild size="lg" className="mt-8">
              <Link href={editorialStory.ctaLink}>{editorialStory.ctaText}</Link>
            </Button>
            <ul className="mt-10 space-y-5 border-t border-border pt-8">
              {products.map((product) => (
                <li key={product.id}>
                  <Link href={`/product/${product.slug}`} className="flex gap-4">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-muted">
                      <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="80px" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{product.name}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{product.shortDescription}</p>
                      <p className="mt-2 text-sm">{formatPrice(product.salePrice ?? product.price)}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-muted sm:aspect-[5/4] lg:col-span-7 lg:aspect-auto lg:min-h-[720px]">
            <Image
              src={editorialStory.image}
              alt={editorialStory.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            {featured && (
              <div className="absolute bottom-6 left-6 right-6 hidden max-w-sm border border-border bg-card/95 p-4 backdrop-blur-sm sm:block">
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">From the story</p>
                <p className="mt-1 font-medium">{featured.name}</p>
                <p className="text-sm text-muted-foreground">{formatPrice(featured.salePrice ?? featured.price)}</p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
