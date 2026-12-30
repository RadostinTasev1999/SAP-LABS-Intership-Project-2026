import HeroBadge from "./HeroBadge";
import HeroCta from "./HeroCta";
import HeroDescription from "./HeroDescription";
import HeroHeading from "./HeroHeading";

import { useLandingpageContext } from "@/lib/context/LandingPageContext";
import HeroQuoteCard from "./HeroQuoteCard";

export default function HeroLayoutTop() {
  const { heroData } = useLandingpageContext();

  return (
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 rounded-t-3xl border-x border-t border-white/70 bg-white/90 px-6 py-6 shadow-lg shadow-slate-900/5 backdrop-blur-md md:px-8 md:py-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:py-10">
      {/* Left column: Hero-content */}
      <div className="flex flex-col items-start">
        {/* Trust badge */}
        <HeroBadge
          badgeText={heroData.badgeText}
          badgeType={heroData.badgeType}
        />
        {/* Main Heading */}
        <HeroHeading
          headingPrimary={heroData.headingOne}
          emphasis={heroData.emphasis}
          headingSecondary={heroData.headingTwo}
        />

        {/* Description */}
        <HeroDescription description={heroData.description} />

        {/* CTA links */}
        <HeroCta
          btnPrimary={heroData.btnPrimary}
          btnSecondary={heroData.btnSecondary}
        />
      </div>
      {/* Right column: Quote form card */}
      <HeroQuoteCard />
    </div>
  );
}
