import { HeroTimelineCountProp } from "@/lib/definitions";

export default function HeroTimelineCount({ count }: HeroTimelineCountProp) {
  return (
    <div className="z-20 grid h-12 w-16 shrink-0 place-items-center rounded-full bg-blue-600/90 p-1.5 sm:h-14 sm:w-20 sm:p-2">
      <div className="grid size-full place-items-center rounded-full border border-slate-300 bg-blue-50">
        <span className="whitespace-nowrap text-xs font-semibold leading-none text-slate-700 sm:text-sm md:text-base">
          {count}
        </span>
      </div>
    </div>
  );
}
