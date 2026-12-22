import { useState, useEffect } from "react";

export const useConfirmedQuote = () => {
  const [confirmedQuote, setConfirmedQuote] = useState<number | null>(null);

  useEffect(() => {
    const fetchConfirmedQuotes = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
        // http://localhost:3030
        if (!BASE_URL) {
          throw new Error("Error retrieveing BASE_URL from env.variable");
        }

        const API_URL = `${BASE_URL}/transportquote/confirmed`;
        // http://localhost:3030/transportquote/confirmed

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        setConfirmedQuote(result);
      } catch (error) {
        throw new Error(`${error}`);
      }
    };

    fetchConfirmedQuotes();
  }, []);

  return {
    confirmedQuote,
  };
};
