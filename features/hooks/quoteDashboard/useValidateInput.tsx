import { useState } from "react";

const email_regExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phone_regExp = /^\(\d{3}\) \d{3}-\d{4}$/;

export const useValidateInput = () => {

    const [inputErrors, setInputErrors] = useState(
        {
            emailError: '',
            phoneError: ''
        }
    )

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
        inputErrors
    }
}