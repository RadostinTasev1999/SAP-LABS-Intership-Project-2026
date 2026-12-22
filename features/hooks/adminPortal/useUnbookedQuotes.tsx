import { useEffect, useState } from "react";

export const useUnbookedQuotes = () => {
  const [unbooked, setUnbooked] = useState<number | null>(null);

  useEffect(() => {
    const getUnbookedQuotes = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
        // http://localhost:3030

        if (!BASE_URL) {
          throw new Error("Error retrieveing BASE_URL from env. variable");
        }
        const API_URL = `${BASE_URL}/transportquote/unbooked`;
        // http://localhost:3030/transportquote/unbooked

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        setUnbooked(result);
      } catch (error) {
        throw new Error(`Server Error: ${error}`);
      }
    };

    getUnbookedQuotes();
  }, []);

  return {
    unbooked,
  };
};
