import Link from "next/link";
import { philosophy } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PhilosophySection() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">{philosophy.eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight md:text-5xl">{philosophy.title}</h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">{philosophy.description}</p>
          <Button asChild size="lg" variant="outline" className="mt-10">
            <Link href="/about">Read our approach</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
