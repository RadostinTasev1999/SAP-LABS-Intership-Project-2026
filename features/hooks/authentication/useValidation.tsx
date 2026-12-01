import { useState } from "react";

const emailRegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export const useValidation = () => {

    const [inputErrors, setInputErrors] = useState(
        {
            emailError: '',
            passwordError: ''
        }
    )

    const validateInputs = (formData: { email: string, password: string }) => {

        let isValid = true;

        const email = formData.email;
        const password = formData.password;

        // validate email
        if (!email) {
            // set input errors
            setInputErrors((state) => (
                {
                    ...state,
                    emailError: 'Please enter email'
                }
            ));
            // disable Login button
            isValid = false
        } else if (!emailRegExp.test(email)) {
            // set input errors
            setInputErrors((state) => (
                {
                    ...state,
                    emailError: 'Please enter valid email'
                }
            ))
            // disable submit button
            isValid = false;
        }
        // validate password
        if (!password) {
            // set input errors
            setInputErrors((state) => (
                {
                    ...state,
                    passwordError: 'Please enter password'
                }
            ))
            // disable submit button
            isValid = false;
        } else if (!passwordRegExp.test(password)) {
            // set input errors
            setInputErrors((state) => (
                {
                    ...state,
                    passwordError: 'Please enter valid password'
                }
            ));
            // disable submit button
            isValid = false;
        }

        return isValid

    }

    return {
        validateInputs,
        inputErrors,
        setInputErrors
    }
}