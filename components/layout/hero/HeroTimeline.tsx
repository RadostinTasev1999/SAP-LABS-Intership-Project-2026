"use client";

import HeroTimelineHeading from "./HeroTimeLineHeading";
import HeroTimelineSteps from "./HeroTimelineSteps";
import { useTimelineInfo } from "@/features/hooks/landingPage/useTimelineInfo";
import SectionHeader from "@/components/layout/section-headers/SectionHeader";
import { HeroTimelineContext } from "@/lib/context/HeroTimelineContext";

export default function HeroTimeline() {
  const { timelineData } = useTimelineInfo();
  const { sectionHeader, timelineSteps, timelineHeading } = timelineData;

  return (
    <HeroTimelineContext.Provider value={{ timelineSteps, timelineHeading }}>
      <section
        id="hero-timeline"
        className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        {/* Section Header */}
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow={sectionHeader.heading}
            heading={sectionHeader.sub_heading}
            description={sectionHeader.text}
          />
        </div>

        {/*  */}
        <div className="relative mx-auto grid max-w-7xl gap-8 rounded-3xl border border-white/70 bg-white/90 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-md sm:p-8 md:grid-cols-2">
          {/* Left Column: Sticky Header & Description */}
          <HeroTimelineHeading
            badge={timelineData.timelineHeading.badge}
            heading={timelineData.timelineHeading.heading}
            text={timelineData.timelineHeading.text}
          />
          {/* Right Column: Timeline Steps */}
          <HeroTimelineSteps timelineSteps={timelineData.timelineSteps} />
        </div>
      </section>
    </HeroTimelineContext.Provider>
  );
}
