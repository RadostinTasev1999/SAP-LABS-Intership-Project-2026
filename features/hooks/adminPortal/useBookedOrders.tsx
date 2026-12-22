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
        const api_url = "/transportorder/count";
        const API_URL = `${BASE_URL}${api_url}`;
        // http://localhost:3030/transportorder/count
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.statusText}:${response.status}`);
        }

        const result = await response.json();

        setBookedOrders(result);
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
