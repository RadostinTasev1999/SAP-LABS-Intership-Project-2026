'use client'
import { QuoteYears } from '@/lib/definitions';
import { vehicleYears } from '@/lib/placeholderdata'
import { useState } from 'react';



// http://localhost:3000/vehicleYears
export const useFetchYears = () => {

  const [years, setYears] = useState<QuoteYears>(vehicleYears)
  

  return {
    years
  }
};
