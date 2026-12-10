import Link from "next/link";
import { useHeaderContext } from "@/lib/context/HeaderContext";

export default function DesktopCta() {
  const headerContext = useHeaderContext();

  // Verify if context data is passed through HeaderContext.Provider
  if (!headerContext) {
    return;
  }

  const { headerData } = headerContext;

  return (
    <div className="hidden lg:block">
      {headerData && (
        <Link
          href={headerData.desktopCta.url || "#"}
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase px-6 py-3 rounded-full shadow-sm"
        >
          {headerData.desktopCta.text}
        </Link>
      )}
    </div>
  );
}
