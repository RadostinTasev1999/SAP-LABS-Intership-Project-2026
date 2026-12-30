import { useEffect, useState } from "react";

type VehicleMake = {
  MakeId: number;
  MakeName: string;
  VehicleTypeId: number;
  VehicleTypeName: string;
};

export const useFetchMakes = () => {
  const [makes, setMakes] = useState({
    data: [],
    loading: true,
    error: { message: "" },
  });

  useEffect(() => {
    const fetchMakes = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_VEHICLE_API;
        // https://vpic.nhtsa.dot.gov/api

        if (!BASE_URL) {
          throw new Error("Could not retrieve BASE_UR");
        }

        const query_params = `/vehicles/GetMakesForVehicleType/car?format=json`;
        const API_URL = `${BASE_URL}${query_params}`;
        // https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json

        const response = await fetch(API_URL);
        const result = await response.json();

        const vehicleMakes = result.Results.map(
          (make: VehicleMake) => make.MakeName,
        );

        const sorted_makes = vehicleMakes.sort();

        setMakes({
          data: sorted_makes,
          loading: false,
          error: { message: "" },
        });
      } catch (error) {
        setMakes({
          data: [],
          loading: false,
          error: { message: `${error}` },
        });
      }
    };

    fetchMakes();
  }, []);

  return makes;
};

/*
    const fetchMakes = async() => {
      
      const response = await fetch('http://localhost:3000/vehicleMake')
      const result = await response.json();

      const vehicleMakes = result[0].makes

      console.log('VehicleMakes are:', vehicleMakes)

      setMake(vehicleMakes);

    }
*/
