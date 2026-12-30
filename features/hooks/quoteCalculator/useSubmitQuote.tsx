import {
  ContactErrorState,
  ContactsAction,
  QuoteDataAction,
  QuoteStateAction,
} from "@/lib/definitions";
import { stepperSteps } from "@/lib/placeholderdata";
import { useRouter } from "next/navigation";
import { useReducer, useState } from "react";

import { useQuoteContext } from "@/components/providers/QuoteProvider";

const initialErrors = {
  emailError: "",
  phoneError: "",
  submitError: "",
};

const contactsReducer = (state: ContactErrorState, action: ContactsAction) => {
  switch (action.type) {
    case "SUBMIT_ERROR":
      return {
        ...state,
        [action.field]: action.value,
      };
    case "RESET_SUBMIT":
      return {
        ...state,
        [action.field]: action.value,
      };
    case "EMPTY_EMAIL":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "EMPTY_PHONE":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET_EMAIL":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET_PHONE":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "INVALID_EMAIL":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "INVALID_PHONE":
      return {
        ...state,
        [action.field]: action.value,
      };

    default:
      return {
        ...state,
      };
  }
};

const emailRegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegExp = /^\(\d{3}\) \d{3}-\d{4}$/;

export const useSubmitQuote = (
  email: string,
  phone: string,
  priority: string,
  resetInputsState: () => void,
  handleActiveStep: (state: number) => void,
  hideQuoteForm: (action: QuoteStateAction) => void,
  showQuoteForm: (action: QuoteStateAction) => void,
) => {
  const { dispatchQuoteDataState, quoteDataState } = useQuoteContext();

  const router = useRouter();

  const [isDisabled, setIsDisabled] = useState(false);
  const [loading, setLoading] = useState(false);

  const [contactErrors, dispatchErrors] = useReducer(
    contactsReducer,
    initialErrors,
  );

  const setInputErrors = (action: ContactsAction) => {
    dispatchErrors(action);
  };
  // { type: 'RESET_PHONE', field: 'phoneError', value: '' }
  const clearInputErrors = (action: ContactsAction) => {
    dispatchErrors(action);
  };

  const validateContactInputs = (email: string, phone: string) => {
    let isValid = true;

    // verify if inputs are empty
    if (!email) {
      // update emailError state
      setInputErrors({
        type: "EMPTY_EMAIL",
        field: "emailError",
        value: "Please enter email",
      });

      isValid = false;
    }
    if (!phone) {
      // update phoneError state
      setInputErrors({
        type: "EMPTY_PHONE",
        field: "phoneError",
        value: "Please enter phone",
      });

      isValid = false;
    }
    // test email input against regex
    if (!emailRegExp.test(email)) {
      // show error message
      setInputErrors({
        type: "INVALID_EMAIL",
        field: "emailError",
        value: "Please enter valid email",
      });

      // disable submit button
      isValid = false;
    }
    // test phone input against regex
    if (!phoneRegExp.test(phone)) {
      // display error message
      setInputErrors({
        type: "INVALID_PHONE",
        field: "phoneError",
        value: "Please enter valid phone",
      });

      // disable submit button
      isValid = false;
    }

    return isValid;
  };

  const saveContactData = (action: QuoteDataAction) => {
    dispatchQuoteDataState(action);
  };

  const setContactErrors = (action: ContactsAction) => {
    dispatchErrors(action);
  };

  const contactComplete = async () => {
    // Validate input data
    const validInputs = validateContactInputs(email, phone);

    if (!validInputs) {
      setIsDisabled(true);
      return;
    }
    // Logic if validation passes
    // enable loading spinner
    setLoading(true);
    // explicitly save contact details data
    const contactDetails = {
      email: email, // radostin@gmail.com
      pickupDate: priority, // Within 30 days
      phone: phone, // (555) 321-2232
    };

    const quoteToSubmit = {
      ...quoteDataState,
      contactDetails: contactDetails,
    };

    // Update global state
    saveContactData({
      type: "SET_CONTACTDATA",
      field: "contactDetails",
      value: contactDetails,
    });

    try {
      // POST quoteToSubmit to db.json
      const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

      if (!BASE_URL) {
        throw new Error("Could not retrieve API_URL");
      }

      const API_URL = `${BASE_URL}/transportquotes`;

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(quoteToSubmit),
      });

      if (!response.ok) {
        // Failed to POST data to quoteData collection in db.json
        throw new Error(`Quote submission failed ${response.status}`);
      }

      const savedQuote = await response.json();

      // update active step
      handleActiveStep(stepperSteps.FOURTH);
      // clear input fields
      resetInputsState();

      const quote_id = encodeURIComponent(savedQuote.id);
      router.push(`/dashboard?quoteId=${quote_id}`);

      setTimeout(() => {
        // unmount the component
        hideQuoteForm({
          type: "HIDE_CONTACT",
          field: "showContactForm",
          value: false,
        });
        // mount the component
        showQuoteForm({
          type: "SHOW_DESTINATION",
          field: "showDestinationForm",
          value: true,
        });
        // update active step
        handleActiveStep(stepperSteps.FIRST);
      }, 5000);
    } catch (error) {
      setContactErrors({
        type: "SUBMIT_ERROR",
        field: "submitError",
        value: `Server error: ${error}`,
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    contactComplete,
    isDisabled,
    setIsDisabled,
    clearInputErrors,
    contactErrors,
    loading,
    quoteDataState,
  };
};
