import { useEffect, useState } from "react";
import { RecentBookings } from "@/lib/context/DashboardContext";

type TransportOrderRecord = {
  id: number;
  quote_id: number;
  created_at: string;
  client_type: string;
  full_name: string;
  email_address: string;
  phone_number: string;
  company_name: string;
  pickup_street_address: string;
  pickup_address_details: string;
  pickup_address_type: string;
  pickup_contact_person: string;
  pickup_accompanying_name: string;
  pickup_accompanying_phone: string;
  delivery_street_address: string;
  delivery_address_details: string;
  delivery_address_type: string;
  delivery_contact_person: string;
  delivery_accompanying_name: string;
  delivery_accompanying_phone: string;
  billing_address: string;
  payment_status: string;
};

export const useRecentBookings = () => {
  const [recentBookings, setRecentBookings] = useState<RecentBookings | null>(
    null,
  );

  useEffect(() => {
    const recentBookings = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
        // http://localhost:3030
        const API_URL = `${BASE_URL}/transportorders/recent?limit=${5}`;
        // http://localhost:3030/transportorders/recent?limit=5

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.statusText}${response.text}`);
        }

        const records = await response.json();

        const table_records = records.map((el: TransportOrderRecord) => ({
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
