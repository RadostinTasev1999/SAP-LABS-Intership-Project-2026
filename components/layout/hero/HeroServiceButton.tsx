import Link from "next/link";
import { useServiceContext } from "@/lib/context/ServiceSectionContext";
import { getIcon } from "@/features/shared/utils/utils";

export default function HeroServiceButton() {

  const { serviceInfo } = useServiceContext();

  const { serviceIntro } = serviceInfo;


  return (
    <div className="mt-16">
      <Link
        href={serviceIntro.url}
        className="inline-flex gap-1 items-center justify-center px-4 py-2 rounded-2xl bg-blue-600/50 text-base font-semibold"
      >
        {serviceIntro.link}
        {getIcon(serviceIntro.icon)}
      </Link>
    </div>
  );
}
