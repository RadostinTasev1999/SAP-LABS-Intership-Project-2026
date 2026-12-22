import { DashboardStats } from "@/lib/context/DashboardContext";
import { useEffect, useState } from "react";

const initial_stats = {
  quote_calculations: null,
  booked_orders: null,
};

/*
    
*/

export const useDashboardData = (
  calculatedQuotes: number | null,
  bookedOrders: number | null,
) => {
  const header = {
    heading: "Overview",
    text: "For the entire service",
  };

  const [statistics, setStatistics] = useState<DashboardStats>(initial_stats);

  useEffect(() => {
    if (!calculatedQuotes || !bookedOrders) {
      return;
    }

    const updateStatistics = () => {
      setStatistics({
        quote_calculations: calculatedQuotes,
        booked_orders: bookedOrders,
      });
    };

    updateStatistics();
  }, [calculatedQuotes, bookedOrders]);

  return {
    header,
    statistics,
  };
};
