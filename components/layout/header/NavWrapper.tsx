"use client";

import { HeaderContext } from "@/lib/context/HeaderContext";
import { AnimatePresence } from "motion/react";

import Header from "./Header";
import MobileDrawer from "./MobileDrawer";

import useFetchHeader from "@/features/hooks/homeHeader/useFetchHeader";

import { useState } from "react";

export default function NavWrapper() {

  const { headerData } = useFetchHeader()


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
    <HeaderContext.Provider value={{headerData}}>
      <Header onMobileOpen={onMobileOpen} />

      <AnimatePresence initial={false}>
        {showMenu && <MobileDrawer onMobileClose={onMobileClose} />}
      </AnimatePresence>
    </HeaderContext.Provider>
  );
}
