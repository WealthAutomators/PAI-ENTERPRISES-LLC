"use client";

import Image from "next/image";
import Link from "next/link";
import { carolinaEdit } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function CarolinaEdit() {
  const products = getProductsBySlugs(carolinaEdit.productSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mb-10 max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            {carolinaEdit.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-5xl">{carolinaEdit.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{carolinaEdit.description}</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="relative min-h-[380px] overflow-hidden bg-muted lg:min-h-[640px]">
            <Image
              src={carolinaEdit.image}
              alt="Contemporary interior with warm natural light"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <ol className="grid grid-cols-2 gap-x-4 gap-y-8 content-center">
            {products.map((product, index) => (
              <li key={product.id}>
                <Link href={`/product/${product.slug}`} className="group block">
                  <div className="relative mb-3 aspect-[4/5] overflow-hidden bg-muted">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="220px"
                    />
                    <span className="absolute left-3 top-3 font-serif text-xl text-background">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-sm font-medium">{product.name}</p>
                  <p className="text-sm text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <Button asChild size="lg" variant="outline" className="mt-10">
          <Link href={carolinaEdit.ctaLink}>{carolinaEdit.ctaText}</Link>
        </Button>
      </Container>
    </section>
  );
}
