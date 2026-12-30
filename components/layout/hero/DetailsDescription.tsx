import { DetailsDescriptionProp } from "@/lib/definitions";

export default function DetailsDescription({
  description,
}: DetailsDescriptionProp) {
  return (
    <div className="pb-4 pl-14 pr-4 pt-2 text-sm leading-relaxed text-slate-700">
      {description}
    </div>
  );
}
