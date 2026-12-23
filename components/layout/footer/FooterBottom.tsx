import FooterInfo from "./FooterInfo";
import FooterRights from "./FooterRights";
import { useFooterContext } from "@/lib/context/FooterContext";

export default function FooterBottom() {
  const { footerDetails } = useFooterContext();

  const { footerInfo, footerRights } = footerDetails;

  return (
    <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
      <FooterRights footerRights={footerRights.text} />
      <FooterInfo footerInfo={footerInfo} />
    </div>
  );
}
