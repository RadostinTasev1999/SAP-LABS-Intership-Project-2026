import { useFooterContext } from "@/lib/context/FooterContext";
import FooterGridOne from "./FooterGridOne";
import FooterLogo from "@/components/shared/logo/FooterLogo";
import FooterGridCol from "./FooterGridCol";

export default function FooterGrid() {
  const footerContext = useFooterContext();
  /*
    footerContext = { footerData: null }
  */

  if (!footerContext?.footerData) {
    return;
  }

  const { footerGridOne } = footerContext.footerData.footerGrid;
  const { footerGridCols } = footerContext.footerData.footerGrid;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
      {/* Brand & Social column (Span 2 on large screens) */}
      <FooterGridOne
        Logo={<FooterLogo />}
        description={footerGridOne.description}
        social={footerGridOne.social}
      />

      {/* Services Column */}
      {footerGridCols.map((el) => (
        <FooterGridCol key={el.id} heading={el.heading} items={el.items} />
      ))}
    </div>
  );
}