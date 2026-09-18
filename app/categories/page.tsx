import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-layout";

export const metadata = {
  title: "Categories",
};

export default function CategoriesPage() {
  return (
    <>
      <PageHero
        title="Shop by category"
        description="Home, table, outdoor living, travel, and the everyday objects in between."
        breadcrumbs={[{ label: "Categories" }]}
      />
      <Container className="py-10 md:py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="mt-4">
                <h2 className="font-serif text-2xl group-hover:text-primary">{category.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {category.productCount} products
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
