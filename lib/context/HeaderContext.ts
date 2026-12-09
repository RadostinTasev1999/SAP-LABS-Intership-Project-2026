import { AppHeaderData } from '@/lib/definitions';
import { createContext, useContext } from "react";

type HeaderContextType = {
  headerData: AppHeaderData | null,
}

export const HeaderContext = createContext<HeaderContextType | null>(null);

export function useHeaderContext() {
  
  return useContext(HeaderContext);
}
