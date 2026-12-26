import { useEffect } from "react";
import { OriginResultState } from "@/lib/definitions";

type ZipsDataType = {
  id: string;
  zip: string;
  city: string;
  state: string;
  state_name: string;
  type: string;
  county_fips: string;
  county_name: string;
  county_fips_all: string[];
  lat: number;
  lng: number;
};

export const useFetchPickupList = (
  showResult: boolean,
  state: string,
  updateOriginState: (state: OriginResultState) => void,
) => {
  useEffect(() => {
    if (!showResult) {
      return;
    }

    const fetchData = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

        const search_params = `?search=${state}`;
        const API_URL = `${BASE_URL}/zips${search_params}`;
        //  http://localhost:3030/zips?search=${state}

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Error fetching URL:${API_URL}`);
        }

        const result = await response.json();

        const zips = result.map((el: ZipsDataType, index: number) => ({
          id: index + 1,
          city: el.city,
          state: el.state,
          zip: el.zip,
        }));

        updateOriginState(zips);
      } catch (error) {
        throw new Error(`Error: ${error}`);
      }
    };

    fetchData();
  }, [state, showResult, updateOriginState]);
};
