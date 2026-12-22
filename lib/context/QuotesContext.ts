import { createContext } from "react";
import { useContext } from "react";
import { QuoteStatisticsType } from "@/features/hooks/adminPortal/useQuotesStatistics";
import { QuotesType } from "@/features/hooks/adminPortal/useFetchQuotes";

type QuotesContextType = {
  statistics: QuoteStatisticsType | null;
  quotes: QuotesType | null;
  quotesSectionHeading: QuoteHeading;
};

type QuoteHeading = {
  heading: string;
  sub_heading: string;
};

export const QuotesContext = createContext<QuotesContextType | null>(null);

export const useQuotesContext = () => {
  const context = useContext(QuotesContext);

  if (!context) {
    throw new Error("Cannot read context outside of QuotesContext Provider");
  }

  return context;
};
