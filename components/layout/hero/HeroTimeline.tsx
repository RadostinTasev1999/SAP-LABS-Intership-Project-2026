'use client'

import HeroTimelineHeading from "./HeroTimeLineHeading";
import HeroTimelineSteps from "./HeroTimelineSteps";
import { useFetchTimeline } from "@/features/hooks/landingPage/useFetchTimeline";

export default function HeroTimeline() {

  const { timelineData } = useFetchTimeline();
  // ! Create custom hook to fetch data from DB and create context to provide data to child components
  // timelineData = null
    if (!timelineData) {
      return;
    }

    
    const { timelineSteps } = timelineData;
    const { timelineHeading } = timelineData;

  return (
    <section className="py-8 sm:py-16 lg:py-24 ">
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-6 sm:px-6 sm:py-8 md:grid-cols-2 lg:px-8 backdrop-blur-md bg-blue-50/90 rounded-3xl">
        {/* Left Column: Sticky Header & Description */}
        {/* h-fit: height:fit-content */}
        <HeroTimelineHeading
          badge={timelineHeading.badge}
          heading={timelineHeading.heading}
          text={timelineHeading.text}
        />
        {/* Right Column: Timeline Steps */}
        <HeroTimelineSteps timelineSteps={timelineSteps} />
      </div>
    </section>
  );
}
