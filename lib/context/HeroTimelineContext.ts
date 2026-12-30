"use client";
import { createContext } from "react";
import { useContext } from "react";
import { HeroTimelineSteps, HeroTimelineHeading } from "@/lib/definitions";

type HeroTimelineContextType = {
  timelineSteps: HeroTimelineSteps;
  timelineHeading: HeroTimelineHeading;
};

export const HeroTimelineContext =
  createContext<HeroTimelineContextType | null>(null);

export const useHeroTimelineContext = () => {
  const context = useContext(HeroTimelineContext);

  if (!context) {
    throw new Error("Cannot read HeroTimelineContext outside of Provider");
  }

  return context;
};
