"use client";

import { OriginRecord } from "@/lib/definitions";
import { OriginResultState } from "@/lib/definitions";
import { useQuoteContext } from "@/components/providers/QuoteProvider";
import {
  DestinationAction,
  DestinationRecordState,
  ErrorState,
  QuoteDataAction,
} from "@/lib/definitions";
import { stepperSteps } from "@/lib/placeholderdata";
import { IconButton } from "@mui/material";
import { styled } from "@mui/material/styles";
import Tooltip, { TooltipProps, tooltipClasses } from "@mui/material/Tooltip";
import { useCallback } from "react";
import QuoteDeliveryInput from "./QuoteDeliveryInput";
import QuotePickupInput from "./QuotePickupInput";

import { ChangeEvent, useReducer, useState } from "react";

import ArrowRight from "@/components/shared/icons/ArrowRight";

import { QuoteDestinationProps } from "@/lib/definitions";

import QuestionCircleIcon from "@/components/shared/icons/QuestionCircleIcon";

// MUI library
const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip
    describeChild
    {...props}
    classes={{ popper: className }}
    placement="top-start"
  />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: "rgba(0, 0, 0, 0.87)",
    boxShadow: theme.shadows[1],
    fontSize: 14,
  },
}));

const initialErrors = {
  originError: "",
  deliveryError: "",
};

const errorReducer = (state: ErrorState, action: DestinationAction) => {
  switch (action.type) {
    case "ORIGIN_ERROR":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "DELIVERY_ERROR":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET_ORIGIN":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET_DELIVERY":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "INVALID_ORIGIN":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "INVALID_DELIVERY":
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

const locationRegExp = /^[A-Za-z0-9]+(?:[ .'-][A-Za-z0-9]+)*, [A-Z]{2} \d{5}$/;

export type DestinationResultState = {
  id: number;
  city: string;
  state: string;
  zip: string;
}[];
// deliverySearch, delivery, updateDeliveryState
export default function QuoteDestinationForm({
  pickupZip,
  deliveryZip,
  transportType,
  submitBtn,
  handleActiveStep,
  hideQuoteForm,
  showQuoteForm,
}: QuoteDestinationProps) {
  const { dispatchQuoteDataState } = useQuoteContext();

  const [origin, setOrigin] = useState("");
  const [delivery, setDelivery] = useState("");
  const [originResult, setOriginResult] = useState<OriginResultState | null>(
    null,
  );
  const [deliveryResult, setDeliveryResult] = useState<DestinationResultState>(
    [],
  );
  const [showResult, setShowResult] = useState(false);

  const [deliverySearch, setDeliverySearch] = useState(false);
  const [transport, setTransport] = useState("open");
  const [isDisabled, setIsDisabled] = useState(false);

  const [destinationErrors, dispatchErrors] = useReducer(
    errorReducer,
    initialErrors,
  );

  const updateOriginState = useCallback((newState: OriginResultState) => {
    setOriginResult(newState);
  }, []);

  const updateDeliveryState = useCallback(
    (newState: DestinationResultState) => {
      setDeliveryResult(newState);
    },
    [],
  );

  const validateDestinationInputs = (
    origin: string,
    delivery: string,
  ): boolean => {
    let isValid = true;

    // validate empty inputs
    if (!origin) {
      console.log("Origin is an empty string!");
      dispatchErrors({
        type: "ORIGIN_ERROR",
        field: "originError",
        value: "Please Select Pickup location",
      });
      isValid = false;
    }
    if (!delivery) {
      console.log("Delivery is:", delivery);
      dispatchErrors({
        type: "DELIVERY_ERROR",
        field: "deliveryError",
        value: "Please Select Delivery location",
      });
      isValid = false;
    }

    // Validate origin field against regular expression
    if (!locationRegExp.test(origin)) {
      // update state of originError prop
      dispatchErrors({
        type: "INVALID_ORIGIN",
        field: "originError",
        value: "Please Select Valid Pickup location",
      });
      // disable submit button
      isValid = false;
    }
    // Validate delivery field against regular expression
    if (!locationRegExp.test(delivery)) {
      console.log("Delivery after regex test is:", delivery);
      // Miami, FL 33101
      // Update deliveryError prop
      dispatchErrors({
        type: "INVALID_DELIVERY",
        field: "deliveryError",
        value: "Please Select Valid Delivery Location",
      });
      // disable submit button
      isValid = false;
    }

    return isValid;
  };

  // { type: 'SET_DESTINATION', field: 'destinationForm', value: data}

  const saveDestinationData = (action: QuoteDataAction) => {
    // { type: 'SET_DESTINATION', field: 'destinationForm', value: data}
    dispatchQuoteDataState(action);
  };

  const destinationComplete = () => {
    // Validate inputs
    const inputValidation = validateDestinationInputs(origin, delivery);

    if (!inputValidation) {
      setIsDisabled(true);
      return;
    }
    // safeParse -> validates unknown data against a schema, without throwing an exception when validation fails
    // ! Logic if validation passes
    // Save data in global state
    const data = {
      pickupLocation: origin,
      deliveryLocation: delivery,
      transportType: transport,
    };
    // update global state
    saveDestinationData({
      type: "SET_DESTINATION",
      field: "destinationForm",
      value: data,
    });
    // Mark Destination Stepper as complete
    handleActiveStep(stepperSteps.SECOND);
    // Clear input fields
    setOrigin("");
    setDelivery("");
    // Hide Destination form
    hideQuoteForm({
      type: "HIDE_DESTINATION",
      field: "showDestinationForm",
      value: false,
    });
    // Show Vehicle form
    showQuoteForm({
      type: "SHOW_VEHICLE",
      field: "showVehicleForm",
      value: true,
    });
  };
  /*
   {
 id: string;
 city: string;
 state: string;
 zip: string;
}
*/
  const handleSelectOrigin = (data: OriginRecord) => {
    console.log(`${data.city}, ${data.state} ${data.zip}`);
    // hide select list
    setShowResult(false);
    // update origin field state
    setOrigin(`${data.city}, ${data.state} ${data.zip}`);
    if (isDisabled) {
      // remove error message
      dispatchErrors({ type: "RESET_ORIGIN", field: "originError", value: "" });
      // enable submit button
      setIsDisabled(false);
    }
  };

  const handleOriginChange = (e: ChangeEvent<HTMLInputElement>) => {
    // ! TODO
    // Update input state
    setOrigin(e.target.value);
    // Remove error message
    dispatchErrors({ type: "RESET_ORIGIN", field: "originError", value: "" });
    // Show result list
    setShowResult(true);
    // enable submit button
    setIsDisabled(false);
  };

  const hideResult = (e: React.MouseEvent<HTMLInputElement>) => {
    const field = e.currentTarget.name;
    console.log(
      "Hide result in QuoteDestination form triggered with name:",
      field,
    );

    if (field === "origin") {
      setShowResult(false);
    } else if (field === "delivery") {
      setDeliverySearch(false);
    }
  };

  const handleDeliveryChange = (e: ChangeEvent<HTMLInputElement>) => {
    // update input state
    setDelivery(e.target.value);
    // remove error message
    dispatchErrors({
      type: "RESET_DELIVERY",
      field: "deliveryError",
      value: "",
    });
    // show search list
    setDeliverySearch(true);
    // enable submit button
    setIsDisabled(false);
  };

  const handleSelectDelivery = (data: DestinationRecordState) => {
    // update delivery input state
    setDelivery(`${data.city}, ${data.state} ${data.zip}`);
    // hide delivery result list
    setDeliverySearch(false);
    if (isDisabled) {
      // reset deliveryError state
      dispatchErrors({
        type: "RESET_DELIVERY",
        field: "deliveryError",
        value: "",
      });
      // enable submit button
      setIsDisabled(false);
    }
  };

  const handleRadioChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTransport(e.target.value);
  };

  return (
    <div className="mt-6">
      {/* Pickup and delivery ZIP codes */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Pickup ZIP */}
        <QuotePickupInput
          pickupZip={pickupZip}
          origin={origin}
          handleOriginChange={handleOriginChange}
          handleSelectOrigin={handleSelectOrigin}
          originResult={originResult}
          updateOriginState={updateOriginState}
          showResult={showResult}
          hideResult={hideResult}
          destinationErrors={destinationErrors}
        />

        {/* Delivery ZIP */}
        <QuoteDeliveryInput
          deliveryZip={deliveryZip}
          delivery={delivery}
          handleDeliveryChange={handleDeliveryChange}
          deliveryResult={deliveryResult}
          deliverySearch={deliverySearch}
          handleSelectDelivery={handleSelectDelivery}
          destinationErrors={destinationErrors}
          updateDeliveryState={updateDeliveryState}
        />
      </div>

      {/* Transport type radio */}
      <div className="mt-3">
        <p className="mb-3 font-semibold text-slate-800">Transport type</p>
        {/* radio container */}
        <div className="flex gap-1 items-center">
          {/* option 1 */}
          <label
            htmlFor="typeOne"
            className="text-sm font-semibold text-slate-800"
          >
            <input
              type="radio"
              id="typeOne"
              name="open"
              value="open"
              checked={transport === "open"}
              className="mr-1"
              onChange={handleRadioChange}
            />
            {transportType.radioOne}
          </label>
          {/* Tool tip */}
          <LightTooltip title={transportType.tipOpen}>
            <IconButton>
              <QuestionCircleIcon />
            </IconButton>
          </LightTooltip>
          {/* option 2 */}
          <label
            htmlFor="typeTwo"
            className="text-sm font-semibold text-slate-800"
          >
            <input
              type="radio"
              id="typeTwo"
              name="enclosed"
              value="enclosed"
              checked={transport === "enclosed"}
              className="mr-1"
              onChange={handleRadioChange}
            />
            {transportType.radioTwo}
          </label>
          <LightTooltip title={transportType.tipEnclosed}>
            <IconButton>
              <QuestionCircleIcon />
            </IconButton>
          </LightTooltip>
          {/* Tool tip */}
        </div>
      </div>

      {/* Submit button */}
      <button
        type="button"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-slate-900 px-6 py-4 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-slate-800"
        onClick={destinationComplete}
        disabled={isDisabled ? true : false}
      >
        {submitBtn.label}
        {submitBtn.icon === "arrow-right" ? <ArrowRight /> : ""}
      </button>
    </div>
  );
}
