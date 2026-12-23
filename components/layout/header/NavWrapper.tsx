"use client";

import { HeaderContext } from "@/lib/context/HeaderContext";
import { AnimatePresence } from "motion/react";

import Header from "./Header";
import MobileDrawer from "./MobileDrawer";
import useHeader from "@/features/hooks/homeHeader/useHeader";
import { useState } from "react";

export default function NavWrapper() {
  const { headerData } = useHeader();

  const { desktopCta, desktopNav, mobileDrawer } = headerData;

  const [showMenu, setShowMenu] = useState(false);

  const onMobileOpen = () => {
    console.log("Hamburger clicked!");
    setShowMenu(true);
  };

  const onMobileClose = () => {
    console.log("Close button clicked!");
    setShowMenu(false);
  };

  return (
    <HeaderContext.Provider value={{ desktopCta, desktopNav, mobileDrawer }}>
      <Header onMobileOpen={onMobileOpen} />

      <AnimatePresence initial={false}>
        {showMenu && <MobileDrawer onMobileClose={onMobileClose} />}
      </AnimatePresence>
    </HeaderContext.Provider>
  );
}
