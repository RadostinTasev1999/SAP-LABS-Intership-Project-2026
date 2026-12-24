import { useState, useEffect } from "react";

export type OrdersDataType = {
  order_id: number;
  customer: string;
  pickup: string;
  delivery: string;
  booking_date: string;
  payment_status: string;
}[];

type RecordDataType = {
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

export const useAllBookings = () => {
  const [allOrders, setAllOrders] = useState<OrdersDataType | null>(null);

  useEffect(() => {
    const getAllOrders = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
        // http://localhost:3030
        if (!BASE_URL) {
          throw new Error("Error retrieveing BASE_URL from env. variable");
        }

        const API_URL = `${BASE_URL}/transportorders`;
        // http://localhost:3030/transportorders

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.statusText}: ${response.status}`);
        }

        const records = await response.json();

        const table_data = records.map((el: RecordDataType) => ({
          order_id: el.id,
          customer: el.full_name,
          pickup: el.pickup_street_address,
          delivery: el.delivery_street_address,
          booking_date: new Date(el.created_at).toLocaleString(),
          payment_status: el.payment_status,
        }));

        setAllOrders(table_data);
      } catch (error) {
        throw new Error(`${error}`);
      }
    };

    getAllOrders();
  }, []);

  return {
    allOrders,
  };
};
