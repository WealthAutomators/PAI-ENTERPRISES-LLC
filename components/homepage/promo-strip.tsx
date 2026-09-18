import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";

export function PromoStrip() {
  return (
    <section className="bg-graphite text-primary-foreground">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:py-12 lg:px-8">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl">{promotionalBanner.title}</h2>
          <p className="mt-2 max-w-xl text-sm text-primary-foreground/75">{promotionalBanner.description}</p>
        </div>
        <Link
          href={promotionalBanner.buttonLink}
          className="inline-flex min-h-12 items-center border border-primary-foreground/70 px-8 text-xs font-medium uppercase tracking-[0.18em] transition-colors hover:bg-primary-foreground hover:text-graphite"
        >
          {promotionalBanner.buttonText}
        </Link>
      </div>
    </section>
  );
}
