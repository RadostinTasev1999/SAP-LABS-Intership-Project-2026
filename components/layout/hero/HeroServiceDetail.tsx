import DetailsItemHeading from "./DetailsItemHeading";
import DetailsDescription from "./DetailsDescription";

import { HeroServiceDetailProps } from "@/lib/definitions";

export default function HeroServiceDetail({
  Icon,
  heading,
  description,
  PlusIcon,
}: HeroServiceDetailProps) {
  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-950 transition-colors hover:bg-blue-50/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
        {/* Details icon + heading */}
        <DetailsItemHeading Icon={Icon} heading={heading} />
        {/* Plus icon */}
        {PlusIcon}
      </summary>
      {/* Details description */}
      <DetailsDescription description={description} />
    </details>
  );
}
