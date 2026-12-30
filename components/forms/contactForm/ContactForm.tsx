"use client";

import { DashRing } from "@/components/shared/shadcn/dash-ring";
import { useFetchPriorityList } from "@/features/hooks/quoteCalculator/useFetchPriorityList";
import { Alert } from "@mui/material";

import ArrowRight from "@/components/shared/icons/ArrowRight";

import EmailInput from "./EmailInput";
import PhoneInput from "./PhoneInput";
import PriorityInput from "./PriorityInput";

import { useSubmitQuote } from "@/features/hooks/quoteCalculator/useSubmitQuote";
import { formatPhoneNumber } from "@/features/shared/utils/formatPhoneNumber";
import { QuoteContactFormProp } from "@/lib/definitions";
import { ChangeEvent, useState } from "react";
// QuoteStateAction
export default function QuoteContactForm({
  handleActiveStep,
  hideQuoteForm,
  showQuoteForm,
}: QuoteContactFormProp) {
  const [email, setEmail] = useState("");
  const [priority, setPriority] = useState("As soon as possible");
  const { priorityList } = useFetchPriorityList();
  const [phone, setPhone] = useState("");

  const resetInputsState = () => {
    setEmail("");
    setPriority("");
    setPhone("");
  };

  const {
    contactComplete,
    isDisabled,
    setIsDisabled,
    clearInputErrors,
    contactErrors,
    loading,
  } = useSubmitQuote(
    email,
    phone,
    priority,
    resetInputsState,
    handleActiveStep,
    hideQuoteForm,
    showQuoteForm,
  );

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const field = e.target.name;

    switch (field) {
      case "email":
        // update email input state
        setEmail(e.target.value);

        if (isDisabled) {
          // enable submit button
          setIsDisabled(false);
        }
        if (contactErrors.emailError) {
          // clear error message
          clearInputErrors({
            type: "RESET_EMAIL",
            field: "emailError",
            value: "",
          });
        }
        if (contactErrors.submitError) {
          clearInputErrors({
            type: "RESET_SUBMIT",
            field: "submitError",
            value: "",
          });
        }

        break;

      case "phone":
        setPhone(formatPhoneNumber(e.target.value));

        if (isDisabled) {
          // enable submit button
          setIsDisabled(false);
        }
        if (contactErrors.phoneError) {
          // clear error message
          clearInputErrors({
            type: "RESET_PHONE",
            field: "phoneError",
            value: "",
          });
        }
        if (contactErrors.submitError) {
          clearInputErrors({
            type: "RESET_SUBMIT",
            field: "submitError",
            value: "",
          });
        }
        break;

      case "priority":
        // update priority state
        setPriority(e.target.value);
        break;

      default:
        break;
    }
  };

  return (
    <div className="mb-4 p-[18px]">
      <h1 className="mb-[14px] text-base font-semibold text-slate-600">
        Enter Your Contact Details
      </h1>

      <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
        {/* Col 1 email */}

        <EmailInput
          id="email"
          label="Email"
          name="email"
          placeholder="johndoe@company.com"
          email={email}
          handleInputChange={handleInputChange}
          contactErrors={contactErrors}
        />
        {/* Col 2 Select list */}
        <PriorityInput
          id="pickup-date"
          label="Pickup date"
          name="priority"
          handleInputChange={handleInputChange}
          priorityList={priorityList}
          priority={priority}
        />

        {/* Col 3 Phone */}
        <PhoneInput
          id="phone"
          label="Phone"
          name="phone"
          placeholder="(555) 555-1234"
          handleInputChange={handleInputChange}
          phone={phone}
          contactErrors={contactErrors}
        />

        {/* button */}
        <div className="flex items-center">
          {contactErrors.submitError ? (
            <Alert severity="error">{contactErrors.submitError}</Alert>
          ) : (
            <button
              onClick={contactComplete}
              className={`inline-flex h-11 w-full flex-nowrap items-center justify-center gap-2 whitespace-nowrap rounded-md bg-green-600 px-[14px] mt-2.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-green-500 sm:text-sm lg:gap-1 lg:px-2 lg:text-xs xl:gap-2 xl:px-[14px] xl:text-base ${isDisabled ? "bg-slate-400 hover:bg-slate-600" : ""}`}
              disabled={isDisabled}
            >
              Calculate Quote
              {loading ? <DashRing className="size-6" /> : <ArrowRight />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
