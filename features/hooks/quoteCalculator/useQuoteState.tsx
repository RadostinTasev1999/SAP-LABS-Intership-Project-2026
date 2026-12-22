import {
  QuoteFormState,
  QuoteStateAction,
  QuoteStateActionType,
} from "@/lib/definitions";
import { useReducer } from "react";

const quoteInitialState = {
  showDestinationForm: true,
  showVehicleForm: false,
  showContactForm: false,
};

const stateReducer = (state: QuoteFormState, action: QuoteStateAction) => {
  const reducer: Record<QuoteStateActionType, QuoteFormState> = {
    SHOW_DESTINATION: { ...state, [action.field]: action.value },
    HIDE_DESTINATION: { ...state, [action.field]: action.value },
    SHOW_VEHICLE: { ...state, [action.field]: action.value },
    HIDE_VEHICLE: { ...state, [action.field]: action.value },
    SHOW_CONTACT: { ...state, [action.field]: action.value },
    HIDE_CONTACT: { ...state, [action.field]: action.value },
  };

  const new_state = reducer[action.type];

  return new_state;
};

// Custom hook
export const useQuoteState = () => {
  // create global state for quoteForms
  const [quoteState, dispatchQuoteState] = useReducer(
    stateReducer,
    quoteInitialState,
  );

  return {
    quoteState,
    dispatchQuoteState,
  };
};
