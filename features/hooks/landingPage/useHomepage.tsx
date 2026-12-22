import { mainSectionData } from "@/lib/placeholderdata";
import { useState } from "react";

export const useHomepage = () => {
  const [pageData] = useState(mainSectionData);

  return {
    pageData,
  };
};
