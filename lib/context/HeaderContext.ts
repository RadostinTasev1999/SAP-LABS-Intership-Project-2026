import { appHeaderProps } from "@/lib/placeholderdata";
import { createContext, useContext } from "react";

export const HeaderContext = createContext(appHeaderProps);

export function useHeaderContext() {
  return useContext(HeaderContext);
}
