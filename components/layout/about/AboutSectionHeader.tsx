import { AboutSectionHeaderProp } from "@/lib/definitions";

export default function AboutSectionHeader({
  sectionHeader,
}: AboutSectionHeaderProp) {
  return (
    <div className="space-y-4 rounded-3xl border border-white/70 bg-white/90 p-6 text-center shadow-lg shadow-slate-900/5 backdrop-blur-md sm:p-8">
      <h2 className="text-3xl font-bold text-slate-900">
        {sectionHeader.heading}
      </h2>
      <p className="mx-auto max-w-2xl text-base font-semibold text-slate-700">
        {sectionHeader.text}
      </p>
    </div>
  );
}
