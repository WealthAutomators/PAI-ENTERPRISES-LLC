import { company, companyAddressLine } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Check, Award, Heart, Home } from "lucide-react";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden border border-border bg-muted md:aspect-[4/3]">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="Our approach">
            <p>
              PAI ENTERPRISES LLC was founded to gather useful, well-made products for contemporary
              everyday living. We are not a marketplace of everything. We are a smaller shop — home,
              table, outdoor living, travel, and the personal objects that close the day.
            </p>
            <p className="mt-4">
              Based in Huntersville, North Carolina, near Lake Norman, we buy the way we would
              furnish a house: slowly, with a preference for materials and forms that stay in use.
              The regional influence is in the light, the palette, and the pace — not in slogans.
            </p>
            <p className="mt-4 text-sm">{companyAddressLine}</p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Home, title: "Contemporary living", desc: "Pieces chosen for modern households, not for a themed catalog." },
            { icon: Award, title: "Considered quality", desc: "A shorter list, with objects meant to last through ordinary days." },
            { icon: Heart, title: "Customer first", desc: "30-day returns, responsive support, and a satisfaction guarantee." },
            { icon: Check, title: "One checkout", desc: "Browse, save, and order from a single considered shop." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-muted">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="From the neighborhood" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
