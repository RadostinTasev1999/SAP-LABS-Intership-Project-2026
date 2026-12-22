import { useState, useEffect } from "react";

type DashboardStatistics = {
  id: number;
  text: string;
  statistic: number;
}[];

export const useDashboardStatistics = (
  calculatedQuotes: number | null,
  bookedOrders: number | null,
) => {
  const [statistics, setStatistics] = useState<DashboardStatistics | null>(
    null,
  );

  useEffect(() => {
    if (!calculatedQuotes || !bookedOrders) {
      return;
    }

    const updateStatistics = () => {
      setStatistics([
        {
          id: 1,
          text: "Total Quotes",
          statistic: calculatedQuotes,
        },
        {
          id: 2,
          text: "Booked Orders",
          statistic: bookedOrders,
        },
      ]);
    };

    updateStatistics();
  }, [calculatedQuotes, bookedOrders]);

  return {
    statistics,
  };
};
