"use client";

import Image from "next/image";
import Link from "next/link";
import { outdoorWeekend } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function OutdoorWeekend() {
  const products = getProductsBySlugs(outdoorWeekend.productSlugs);

  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">{outdoorWeekend.eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-5xl">{outdoorWeekend.title}</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">{outdoorWeekend.description}</p>
            <Button asChild size="lg" className="mt-8">
              <Link href={outdoorWeekend.ctaLink}>{outdoorWeekend.ctaText}</Link>
            </Button>
          </div>
          <div className="relative min-h-[360px] lg:col-span-7 lg:min-h-[520px]">
            <div className="absolute inset-0 overflow-hidden bg-muted lg:right-16">
              <Image
                src={outdoorWeekend.image}
                alt="Relaxed outdoor living on a contemporary patio"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </div>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <Link href={`/product/${product.slug}`} className="group block">
                <div className="relative mb-3 aspect-square overflow-hidden bg-card">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="200px"
                  />
                </div>
                <p className="text-sm font-medium">{product.name}</p>
                <p className="text-sm text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
