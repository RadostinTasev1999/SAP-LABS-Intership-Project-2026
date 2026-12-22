import { useEffect, useState } from "react";

export type QuoteStatisticsType = {
  id: number;
  text: string;
  statistic: number;
}[];

export const useQuoteStatistics = (
  unbooked: number | null,
  confirmedQuote: number | null,
) => {
  const [statistics, setStatistics] = useState<QuoteStatisticsType | null>(
    null,
  );

  useEffect(() => {
    if (!unbooked || !confirmedQuote) {
      return;
    }
    const setQuoteStatistics = () => {
      setStatistics([
        {
          id: 1,
          text: "Unbooked Quotes",
          statistic: unbooked,
        },
        {
          id: 2,
          text: "Confirmed Quotes",
          statistic: confirmedQuote,
        },
      ]);
    };

    setQuoteStatistics();
  }, [unbooked, confirmedQuote]);

  return {
    statistics,
  };
};
