import { useEffect, useState } from "react";

export const useQuoteCalculations = () => {
  const [calculatedQuotes, setCalculatedQuotes] = useState<number | null>(null);

  useEffect(() => {
    const fetchTransportQuotes = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

        if (!BASE_URL) {
          throw new Error("Error retrieveing BASE_URL from env. variable");
        }

        const route = "/transportquote/count";
        const API_URL = `${BASE_URL}${route}`;
        // http://localhost:3030/transportquote/count

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.statusText}: ${response.status}`);
        }

        const result = await response.json();

        setCalculatedQuotes(result);
      } catch (error) {
        throw new Error(`Server error ${error}`);
      }
    };

    fetchTransportQuotes();
  }, []);

  return {
    calculatedQuotes,
  };
};
