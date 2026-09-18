"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];

  return (
    <section className="relative min-h-[82vh] w-full overflow-hidden md:min-h-[92vh]">
      <Image
        src={slide.image}
        alt="Sunlit contemporary interior with warm natural materials"
        fill
        priority
        className="hero-image object-cover object-[center_30%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/25 to-foreground/10" />
      <Container className="relative flex min-h-[82vh] items-center py-24 md:min-h-[92vh]">
        <motion.div
          className="max-w-3xl text-primary-foreground"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {slide.eyebrow && (
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-sand">{slide.eyebrow}</p>
          )}
          <h1 className="mt-5 font-serif text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            {slide.headline}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-primary-foreground/88 md:text-lg">
            {slide.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-card">
              <Link href={slide.ctaLink}>{slide.ctaText}</Link>
            </Button>
            {slide.secondaryCtaText && slide.secondaryCtaLink && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground hover:text-foreground"
              >
                <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
              </Button>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
