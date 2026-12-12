import { DesktopNav } from '@/lib/definitions';
import { DesktopCta } from '@/lib/definitions';
import { MobileDrawer } from '@/lib/definitions';
import { createContext, useContext } from "react";

type HeaderContextType = {
    desktopCta: DesktopCta
    desktopNav: DesktopNav
    mobileDrawer: MobileDrawer
}

export const HeaderContext = createContext<HeaderContextType | null>(null);

export function useHeaderContext() {

  const context = useContext(HeaderContext);

  if (!context) {
    throw new Error('Cannot read context outside of HeaderContext.Provider')
  }

  return context

}
