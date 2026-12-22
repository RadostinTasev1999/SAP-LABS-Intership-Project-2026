import { heroTimeline } from "@/lib/placeholderdata";
import { useState } from "react";

export const useTimelineInfo = () => {
  const [timelineData] = useState(heroTimeline);

  return {
    timelineData,
  };
};
