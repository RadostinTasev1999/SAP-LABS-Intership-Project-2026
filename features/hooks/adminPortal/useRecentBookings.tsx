import { useEffect, useState } from "react";
import { RecentBookings } from "@/lib/context/DashboardContext";

export const useRecentBookings = () => {
  const [recentBookings, setRecentBookings] = useState<RecentBookings | null>(
    null,
  );

  useEffect(() => {
    const recentBookings = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
        // http://localhost:3030
        const API_URL = `${BASE_URL}/transportorder?limit=${5}`;
        // http://localhost:3030/transportorder?limit=5

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.statusText}${response.text}`);
        }

        const records = await response.json();

        const table_records = records.map((el) => ({
          order_id: el.id,
          customer: el.full_name,
          pickup_location: el.pickup_street_address,
          delivery_location: el.delivery_street_address,
          booking_date: new Date(el.created_at).toLocaleString(),
          payment_status: el.payment_status,
        }));

        setRecentBookings(table_records);
      } catch (error) {
        throw new Error(`${error}`);
      }
    };

    recentBookings();
  }, []);

  return {
    recentBookings,
  };
};
