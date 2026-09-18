import Image from "next/image";
import Link from "next/link";
import { secondaryBanner } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function SecondaryBanner() {
  return (
    <section className="relative min-h-[320px] overflow-hidden md:min-h-[400px]">
      <Image
        src={secondaryBanner.image}
        alt="Contemporary architecture in warm afternoon light"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-lake/35 mix-blend-multiply" />
      <div className="absolute inset-0 bg-foreground/30" />
      <div className="relative mx-auto flex min-h-[320px] max-w-[1440px] items-center px-4 py-16 sm:px-6 md:min-h-[400px] lg:px-8">
        <div className="max-w-xl text-primary-foreground">
          <p className="text-[11px] uppercase tracking-[0.28em] text-sand">{secondaryBanner.eyebrow}</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">{secondaryBanner.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/90 md:text-base">{secondaryBanner.description}</p>
          <Button asChild size="lg" className="mt-8 bg-background text-foreground hover:bg-card">
            <Link href={secondaryBanner.ctaLink}>{secondaryBanner.ctaText}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
