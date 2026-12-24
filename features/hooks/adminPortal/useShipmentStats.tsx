import { useState, useEffect } from "react";

export type ConfirmedOrderType = {
  statistic: number;
  text: string;
};

export const useShipmentStats = () => {
  const [confirmedOrders, setConfirmedOrders] =
    useState<ConfirmedOrderType | null>(null);

  useEffect(() => {
    const getOrdersCount = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

        if (!BASE_URL) {
          throw new Error("Error retrieveing BASE_URL from env. variable");
        }

        const API_URL = `${BASE_URL}/transportorders/count`;
        // http://localhost:3030/transportorders/count

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.status}:${response.statusText}`);
        }

        const result = await response.json();

        setConfirmedOrders({
          statistic: result,
          text: "Booked Orders",
        });

        /*
                    {
                        
                        statistic: number,
                        text: string
                    }
                */
      } catch (error) {
        throw new Error(`${error}`);
      }
    };

    getOrdersCount();
  }, []);

  return {
    confirmedOrders,
  };
};
