import { useEffect, useState } from "react";

type QuoteRecordType = {
  id: number;
  created_at: string;
  pickup_location: string;
  delivery_location: string;
  transport_type: string;
  year: number;
  make: string;
  model: string;
  email: string;
  pickup_date: string;
  phone: string;
  price: string | null;
  miles: number | null;
  vehicle_condition: string | null;
};

export type QuotesType = {
  quote_id: number;
  pickup: string;
  delivery: string;
  vehicle: string;
  email: string;
  phone: string;
  price: string | null;
  shipping_distance: number | null;
}[];

export const useFetchQuotes = () => {
  const [quotes, setQuotes] = useState<QuotesType | null>(null);

  useEffect(() => {
    const fetchQuoteRecords = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
        // http://localhost:3030
        if (!BASE_URL) {
          throw new Error("Error retrieveing BASE_URL from env. variable");
        }

        const API_URL = `${BASE_URL}/transportquotes`;

        const response = await fetch(API_URL); // if the Promise rejects, we will enter the catch
        if (!response.ok) {
          throw new Error(`${response.statusText}: ${response.status}`);
        }

        const result = await response.json();

        const table_data = result.map((el: QuoteRecordType) => ({
          quote_id: el.id,
          pickup: el.pickup_location,
          delivery: el.delivery_location,
          vehicle: `${el.year} ${el.make} ${el.model}`,
          email: el.email,
          phone: el.phone,
          price: el.price,
          shipping_distance: el.miles,
        }));

        setQuotes(table_data);
      } catch (error) {
        throw new Error(`Server error: ${error}`);
      }
    };

    fetchQuoteRecords();
  }, []);

  return {
    quotes,
  };
};
