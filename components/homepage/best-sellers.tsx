"use client";

import { useMemo } from "react";
import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function BestSellers() {
  const products = useMemo(() => {
    const list = getProductsBySlugs(homepageBestsellerSlugs);
    const day = Math.floor(Date.now() / 86_400_000);
    const offset = day % Math.max(list.length, 1);
    return [...list.slice(offset), ...list.slice(0, offset)];
  }, []);

  return (
    <section className="border-y border-border bg-card/50 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Often chosen"
          title="Best sellers"
          viewMoreLink="/best-sellers"
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
