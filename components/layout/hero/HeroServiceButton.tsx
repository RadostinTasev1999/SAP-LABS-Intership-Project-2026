import Link from "next/link";
import { useServiceContext } from "@/lib/context/ServiceSectionContext";
import { getIcon } from "@/features/shared/utils/utils";

export default function HeroServiceButton() {
  const { serviceIntro } = useServiceContext();

  return (
    <div>
      <Link
        href={serviceIntro.url}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        {serviceIntro.link}
        {getIcon(serviceIntro.icon)}
      </Link>
    </div>
  );
}
