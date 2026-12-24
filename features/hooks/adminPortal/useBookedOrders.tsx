import { useState, useEffect } from "react";

export const useBookedOrders = () => {
  const [bookedOrders, setBookedOrders] = useState<number | null>(null);

  useEffect(() => {
    const getBookedOrders = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
        // http://localhost:3030
        if (!BASE_URL) {
          throw new Error("Error retrieveing BASE_URL from env. variable");
        }
        const API_URL = `${BASE_URL}/transportorders/count`;
        // http://localhost:3030/transportorder/count
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.statusText}:${response.status}`);
        }

        const result = await response.json();

        setBookedOrders(result); // 11
      } catch (error) {
        throw new Error(`${error}`);
      }
    };

    getBookedOrders();
  }, []);

  return {
    bookedOrders,
  };
};
