import { appFooter } from "@/lib/placeholderdata";
import { useState } from "react";

export const useFooter = () => {
  const [footerData] = useState(appFooter);

  return {
    footerData,
  };
};
