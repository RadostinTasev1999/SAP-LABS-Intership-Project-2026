import { AboutValuesCardProps } from "@/lib/definitions";

export default function AboutValuesCard({
  Icon,
  heading,
  text,
}: AboutValuesCardProps) {
  return (
    <div className="flex flex-col space-y-4 overflow-hidden rounded-3xl border border-white/70 bg-white/90 p-6 text-sm shadow-lg shadow-slate-900/5 backdrop-blur-md sm:p-8">
      <div className="flex items-center gap-4">
        <div className="rounded-full p-3">
          {/* svg */}
          {Icon}
        </div>
        <h3 className="text-lg font-bold text-slate-900">{heading}</h3>
      </div>
      <p className="text-slate-900">{text}</p>
    </div>
  );
}
