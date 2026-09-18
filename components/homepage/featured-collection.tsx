"use client";

import { featuredCollection, homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);
  const [lead, ...rest] = products;

  return (
    <section className="border-y border-border bg-card/70 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Featured"
          title={featuredCollection.title}
          subtitle={featuredCollection.description}
          viewMoreLink="/shop"
        />
        <div className="grid gap-6 md:grid-cols-12">
          {lead && (
            <div className="md:col-span-6 lg:col-span-5">
              <ProductCard product={lead} featured />
            </div>
          )}
          <div className="grid grid-cols-2 gap-4 md:col-span-6 lg:col-span-7 lg:grid-cols-3 lg:gap-6">
            {rest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
