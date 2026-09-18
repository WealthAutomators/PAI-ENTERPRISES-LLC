"use client";

import Image from "next/image";
import Link from "next/link";
import { homeEntertaining } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { ProductCard } from "@/components/product/product-card";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HomeEntertaining() {
  const products = getProductsBySlugs(homeEntertaining.productSlugs);

  return (
    <section className="py-16 md:py-24">
      <div className="relative min-h-[440px] overflow-hidden lg:min-h-[560px]">
        <Image
          src={homeEntertaining.image}
          alt="Contemporary kitchen and dining interior"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/45" />
        <Container className="relative flex min-h-[440px] items-end py-12 lg:min-h-[560px] lg:py-16">
          <div className="max-w-xl text-primary-foreground">
            <p className="text-[11px] uppercase tracking-[0.28em] text-sand">{homeEntertaining.eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">{homeEntertaining.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/88 md:text-base">
              {homeEntertaining.description}
            </p>
            <Button asChild size="lg" className="mt-8 bg-background text-foreground hover:bg-card">
              <Link href={homeEntertaining.ctaLink}>{homeEntertaining.ctaText}</Link>
            </Button>
          </div>
        </Container>
      </div>
      <Container className="pt-10 md:pt-14">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
