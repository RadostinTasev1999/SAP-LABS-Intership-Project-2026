import { useEffect, useState } from "react";

type OrderDataType = {
  orderId: number;
  bookingDate: string;
  paymentStatus: string;
  pickupAddress: string;
  deliveryAddress: string;
};

export const useFetchOrder = (quoteId: string | null) => {
  const [orderData, setOrderData] = useState<OrderDataType | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
        if (!BASE_URL) {
          throw new Error("Error retrieveing BASE_URL from env. variable");
        }

        const API_URL = `${BASE_URL}/tracking/${quoteId}`;
        //GET: localhost:3030/tracking/12
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`${response.status}:${response.statusText}`);
        }

        const result = await response.json();

        const booking_data = {
          orderId: result.id,
          bookingDate: new Date(result.created_at).toLocaleString(),
          paymentStatus: result.payment_status,
          pickupAddress: result.pickup_street_address,
          deliveryAddress: result.delivery_street_address,
        };

        setOrderData(booking_data);
      } catch (error) {
        throw new Error(`Error: ${error}`);
      }
    };

    fetchOrder();
  }, [quoteId]);

  return {
    orderData,
  };
};
