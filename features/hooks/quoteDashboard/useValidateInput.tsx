import { useState } from "react";
import { ResetInputAction } from '@/lib/definitions'
import { ActionTypeInputError } from '@/lib/definitions'

const email_regExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phone_regExp = /^\(\d{3}\) \d{3}-\d{4}$/;

export const useValidateInput = () => {

    const [inputErrors, setInputErrors] = useState(
        {
            emailError: '',
            phoneError: ''
        }
    )

    // { type: 'RESET_PHONE', field: 'phoneError', value: ''}
    const clearInputErrors = (action: ResetInputAction) => {

        const reducer: Record<ActionTypeInputError, () => void> = {
            RESET_EMAIL: () => (setInputErrors((state) => ({...state, [action.field]: action.value}))),
            RESET_PHONE: () => (setInputErrors((state) => ({...state, [action.field]: action.value})))
        }
        
        reducer[action.type]()

    }

    const inputValidation = (email: string, phone: string) => {
        let isValid = true;

        // test empty email
        if (!email) {
            // set input errors
            setInputErrors((state) => (
                {
                    ...state,
                    emailError: 'Please enter email'
                }
            ))
            // disable button
            isValid = false
        } else if (!email_regExp.test(email)) {
            // set input errors
            setInputErrors((state) => (
                {
                    ...state,
                    emailError: 'Please enter valid email'
                }
            ))
            // disable button
            isValid = false;
        }

        // test empty phone
        if (!phone) {
            // set input errors
            setInputErrors((state) => (
                {
                    ...state,
                    phoneError: 'Please enter phone'
                }
            ))
            // disable button
            isValid = false;
        } else if (!phone_regExp.test(phone)) {
            // set Input errors
            setInputErrors((state) => (
                {
                    ...state,
                    phoneError: 'Please enter valid phone'
                }
            ))
            // disable submit button
            isValid = false;
        }


        return isValid
    }

    return {
        inputValidation,
        inputErrors,
        clearInputErrors
    }
}