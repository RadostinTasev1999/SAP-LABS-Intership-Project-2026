import { useEffect } from "react";

export const useCalculateOffer = (
  pickupLocation: string | undefined,
  deliveryLocation: string | undefined,
  updateRecordOffer?: (price: number, miles: string) => void,
) => {
  useEffect(() => {
    const pickupZip = Number(pickupLocation?.split(" ").pop());
    const deliveryZip = Number(deliveryLocation?.split(" ").pop());

    if (!pickupZip || !deliveryZip) {
      return;
    }

    const calculateOffer = async (pickupZip: number, deliveryZip: number) => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_MARKET_PRICE;
        // https://carhauler247.com/api/public/v1
        if (!API_URL) {
          throw new Error(
            "Unable to retrieve API_URL from environment variable",
          );
        }

        const query = `/quote?fromZip=${pickupZip}&toZip=${deliveryZip}&vehicleType=sedan`;
        const URL = `${API_URL}${query}`;

        const response = await fetch(URL);
        const result = await response.json();

        if (!result.success) {
          throw new Error(`Error fetching API ${URL}`);
        }
        const price = result.quote.price;
        const miles = result.quote.distance;

        updateRecordOffer?.(price, miles);
      } catch (error) {
        throw new Error(`Server error: ${error}`);
      }
    };

    calculateOffer(pickupZip, deliveryZip);
  }, []);
};
