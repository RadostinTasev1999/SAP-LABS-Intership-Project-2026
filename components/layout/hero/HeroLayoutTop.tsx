
import HeroBadge from "./HeroBadge";
import HeroCta from "./HeroCta";
import HeroDescription from "./HeroDescription";
import HeroHeading from "./HeroHeading";

import { useLandingpageContext } from "@/lib/context/LandingPageContext";
import HeroQuoteCard from "./HeroQuoteCard";

export default function HeroLayoutTop() {

  const landingPageContext = useLandingpageContext();

  if (!landingPageContext?.pageData) {
    return;
  }

  const { heroData } = landingPageContext.pageData
  /*
    {
                        heroData: result[databaseTableIndex.heroData].json_data,
                        layoutCardData: result[databaseTableIndex.layoutCardData].json_data
                    }
  */

  return (
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-6 md:px-8 md:py-8 lg:px-10 lg:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 rounded-t-2xl border-b border-slate-400 bg-blue-50/90">
      {/* Left column: Hero-content */}
      <div className="flex flex-col items-start">
        {/* Trust badge */}
        <HeroBadge badgeText={heroData.badgeText} badgeType={heroData.badgeType} />
        {/* Main Heading */}
        <HeroHeading
          headingPrimary={heroData.headingOne}
          emphasis={heroData.emphasis}
          headingSecondary={heroData.headingTwo}
        />

        {/* Description */}
        <HeroDescription description={heroData.description} />

        {/* CTA links */}
        <HeroCta btnPrimary={heroData.btnPrimary} btnSecondary={heroData.btnSecondary} />
      </div>
      {/* Right column: Quote form card */}
      <HeroQuoteCard />
    </div>
  );
}
