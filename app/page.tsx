import { HeroBanner } from "@/components/homepage/hero-banner";
import { LifestylePaths } from "@/components/homepage/lifestyle-paths";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { EditorialStory } from "@/components/homepage/editorial-story";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { CarolinaEdit } from "@/components/homepage/carolina-edit";
import { HomeEntertaining } from "@/components/homepage/home-entertaining";
import { BestSellers } from "@/components/homepage/best-sellers";
import { OutdoorWeekend } from "@/components/homepage/outdoor-weekend";
import { SecondaryBanner } from "@/components/homepage/secondary-banner";
import { PromoStrip } from "@/components/homepage/promo-strip";
import { PhilosophySection } from "@/components/homepage/philosophy-section";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <LifestylePaths />
      <FeaturedCollection />
      <EditorialStory />
      <NewArrivals />
      <CarolinaEdit />
      <HomeEntertaining />
      <BestSellers />
      <OutdoorWeekend />
      <SecondaryBanner />
      <PromoStrip />
      <PhilosophySection />
      <Newsletter />
    </>
  );
}
