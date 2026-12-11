import { useState } from "react";
import { priorityListData } from '@/lib/placeholderdata'
import { PriorityListType } from '@/lib/definitions'


export const useFetchPriorityList = () => {
  // http://localhost:3000/priorityList
  const [priorityList, setPriorityList] = useState<PriorityListType>(priorityListData);

  

  return {
    priorityList,
  };
};
