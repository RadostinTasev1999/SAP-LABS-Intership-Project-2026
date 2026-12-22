import { useEffect, useState } from "react";

// "https://vpic.nhtsa.dot.gov/api
type ResultObj = {
  Make_ID: number;
  Make_Name: string;
  Model_ID: number;
  Model_Name: string;
};

export const useFetchModels = (
  selectedYear: number | null,
  selectedMake: string | null,
) => {
  const [models, setModels] = useState({
    data: [],
    loading: true,
    errors: { message: "" },
  });

  useEffect(() => {
    if (!selectedYear || !selectedMake) {
      return;
    }

    // Fetch API

    const fetchModels = async (selectedYear: number, selectedMake: string) => {
      // construct API URL
      const BASE_URL = process.env.NEXT_PUBLIC_VEHICLE_API;
      // https://vpic.nhtsa.dot.gov/api
      if (!BASE_URL) {
        throw new Error("Could not retrieve BASE_URL environment variable");
      }

      const query = `/vehicles/GetModelsForMakeYear/make/${selectedMake}/modelyear/${selectedYear}?format=json`;
      const API_URL = `${BASE_URL}${query}`;
      // https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/${selectedMake}/modelyear/${selectedYear}?format=json

      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        const model_names = result.Results.map(
          (el: ResultObj) => el.Model_Name,
        );

        setModels({
          data: model_names,
          loading: false,
          errors: { message: "" },
        });
      } catch (error) {
        setModels({
          data: [],
          loading: false,
          errors: { message: `Server Error: ${error}` },
        });
      }
    };

    fetchModels(selectedYear, selectedMake);
  }, [selectedYear, selectedMake]);

  return models;
};
