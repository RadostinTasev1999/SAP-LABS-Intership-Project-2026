"use client";

import FooterGrid from "./FooterGrid";
import FooterBottom from "./FooterBottom";
import { useFooter } from "@/features/hooks/homeFooter/useFooter";
import { FooterContext } from "@/lib/context/FooterContext";

export default function AppFooter() {
  const { footerData } = useFooter();

  const { footerGrid, footerDetails } = footerData;

  return (
    <FooterContext.Provider value={{ footerGrid, footerDetails }}>
      <footer className="mt-auto text-slate-300 py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Grid */}
          <FooterGrid />

          {/* Bottom Footer Row */}
          <FooterBottom />
        </div>
      </footer>
    </FooterContext.Provider>
  );
}
