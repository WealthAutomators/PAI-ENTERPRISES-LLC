import Link from "next/link";
import Image from "next/image";
import { lifestylePaths, carolinaEdit } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-layout";

export const metadata = {
  title: "Collections",
};

export default function CollectionsPage() {
  const collections = [
    {
      slug: "carolina-edit",
      name: carolinaEdit.title,
      description: carolinaEdit.description,
      image: carolinaEdit.image,
      href: carolinaEdit.ctaLink,
    },
    ...lifestylePaths,
  ];

  return (
    <>
      <PageHero
        title="Collections"
        description="Editorial pathways through the catalog — lifestyle first, department second."
        breadcrumbs={[{ label: "Collections" }]}
      />
      <Container className="py-10 md:py-14">
        <div className="grid gap-8 md:grid-cols-2">
          {collections.map((collection) => (
            <Link key={collection.slug} href={collection.href} className="group block">
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/65 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
                  <h2 className="font-serif text-3xl">{collection.name}</h2>
                  <p className="mt-2 line-clamp-2 text-sm text-primary-foreground/85">{collection.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
