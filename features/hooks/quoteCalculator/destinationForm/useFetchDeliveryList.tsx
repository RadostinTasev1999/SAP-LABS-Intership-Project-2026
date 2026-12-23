import { useEffect } from "react";
import { DestinationResultState } from "@/components/forms/destinationForm/QuoteDestinationForm";

type DeliveryLocationData = {
  id: string;
  zip: string;
  city: string;
  state: string;
  state_name: string;
};

export const useFetchDeliveryList = (
  deliverySearch: boolean,
  state: string,
  updateDeliveryState: (newState: DestinationResultState) => void,
) => {
  useEffect(() => {
    if (!deliverySearch) {
      return;
    }

    const fetchData = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_QUOTE_ZIPS;
        // http://localhost:3030/zips?search=${state}
        const search_params = `?search=${state}`;

        const API_URL = `${BASE_URL}${search_params}`;
        // http://localhost:3030/zips?search=${state}
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Error fetching DB");
        }

        const result = await response.json();

        console.log(
          "Result in useFetchDeliverylist fetch data method is:",
          result,
        );
        const zips = result.map((el: DeliveryLocationData, index: number) => ({
          id: index + 1,
          city: el.city,
          state: el.state,
          zip: el.zip,
        }));
        // ${el.city}, ${el.state} ${el.zip}
        updateDeliveryState(zips);
      } catch (error) {
        throw new Error(`Error fetching DB: ${error}`);
      }
    };

    fetchData();
  }, [state, deliverySearch, updateDeliveryState]);
};
