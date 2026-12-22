import { appHeader } from "@/lib/placeholderdata";
import { useState } from "react";

export default function useHeader() {
  const [headerData] = useState(appHeader);

  return {
    headerData,
  };
}
