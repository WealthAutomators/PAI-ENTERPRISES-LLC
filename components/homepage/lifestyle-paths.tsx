"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { lifestylePaths } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function LifestylePaths() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Shop by lifestyle"
          title="How the house is used"
          subtitle="Seven ways in — not a grid of departments."
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:grid-cols-12">
          {lifestylePaths.map((path, index) => {
            const wide = index === 0 || index === 3;
            return (
              <motion.div
                key={path.slug}
                className={cn(wide ? "col-span-2 lg:col-span-5" : "lg:col-span-3", index === 6 && "col-span-2 md:col-span-2 lg:col-span-4")}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <Link href={path.href} className="group block h-full">
                  <div className={cn("relative overflow-hidden bg-muted", wide ? "aspect-[5/4] md:aspect-[16/10]" : "aspect-[4/5]")}>
                    <Image
                      src={path.image}
                      alt={path.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 30vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-primary-foreground md:p-6">
                      <h3 className="font-serif text-2xl md:text-3xl">{path.name}</h3>
                      <p className="mt-1 text-sm text-primary-foreground/85">{path.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
