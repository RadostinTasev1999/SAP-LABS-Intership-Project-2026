import { useState } from "react"

const initialInputErrors = {
    cardNumberError: "",
    cardHolderError: "",
    expDateError: "",
    cvvError: ""
}

const cardNumberRegex = /^\d{4} \d{4} \d{4} \d{4}$/;
const cardHolderRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
const expirationDateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
const cvvRegex = /^\d{3}$/;

export const useValidateCardInfo = () => {

    const [isDisabled, setIsDisabled] = useState(false);
    const [inputErrors, setInputErrors] = useState(initialInputErrors)


    const validateCheckoutData = (cardNumber: string, cardHolder: string, expDate: string, cvv: string) => {

        let isValid = true;

        // validate cardNumber
        if (!cardNumber) {
            setInputErrors((state) => (
                {
                    ...state,
                    cardNumberError: "Please enter card number"
                }
            ))
            isValid = false
        } else if (!cardNumberRegex.test(cardNumber)) {
            setInputErrors((state) => (
                {
                    ...state,
                    cardNumberError: "Please enter a valid card number"
                }
            ))

            isValid = false
        }

        // validate cardHolder name
        if (!cardHolder) {
            setInputErrors((state) => (
                {
                    ...state,
                    cardHolderError: "Please enter card holder name"
                }
            ))
            isValid = false;
        } else if (!cardHolderRegex.test(cardHolder)) {
            setInputErrors((state) => (
                {
                    ...state,
                    cardHolderError: "Please enter valid card holder name"
                }
            ))

            isValid = false
        }

        // validate expiration date
        if (!expDate) {
            setInputErrors((state) => (
                {
                    ...state,
                    expDateError: "Please enter expiration date"
                }
            ))
            isValid = false;
        } else if (!expirationDateRegex.test(expDate)) {
            setInputErrors((state) => (
                {
                    ...state,
                    expDateError: "Please enter valid expiration date"
                }
            ))
            isValid = false
        }
        // validate cvv
        if (!cvv) {
            setInputErrors((state) => (
                {
                    ...state,
                    cvvError: "Please enter cvv"
                }
            ))
            isValid = false
        } else if (!cvvRegex.test(cvv)) {
            setInputErrors((state) =>(
                {
                    ...state,
                    cvvError: "Please enter valid security code"
                }
            ))
            isValid = false
        }

        return isValid
    }

    return {
        isDisabled,
        setIsDisabled,
        inputErrors,
        setInputErrors,
        validateCheckoutData
    }
}