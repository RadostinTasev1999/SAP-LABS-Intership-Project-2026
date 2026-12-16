import { ChangeEvent, useState, useEffect } from "react"
import { useValidation } from "../authentication/useValidation";
import { useRouter } from "next/navigation";

export const useAdminLogin = () => {

    const router = useRouter();
    // create state for email and password
    const [credentials, setCredentials] = useState({ email: '', password: '' });

    const [isDisabled, setIsDisabled] = useState(false)
    // custom hook call
    const { validateInputs, inputErrors, setInputErrors } = useValidation();

    const [loginSuccess, setLoginSuccess] = useState(false)

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {

        const field = e.target.name;

        switch (field) {
            case 'email':
                // update input state
                setCredentials((state) => (
                    {
                        ...state,
                        email: e.target.value
                    }
                ));
                // clear input errors
                setInputErrors((state) => (
                    {
                        ...state,
                        emailError: ''
                    }
                ))
                // enable submit button
                setIsDisabled(false)
                break;

            case 'password':
                // update input state
                setCredentials((state) => (
                    {
                        ...state,
                        password: e.target.value
                    }
                ))
                // clear input errors
                setInputErrors((state) => (
                    {
                        ...state,
                        passwordError: ''
                    }
                ));
                // enable submit button
                setIsDisabled(false);
                break;
        
            default:
                break;
        }
    }

    const handleLogin = (e: SubmitEvent<HTMLFormElement>) => {

        e.preventDefault();
        
        const validation = validateInputs(credentials)
        // validate inputs
        if (!validation) {
            // disable submit button
            setIsDisabled(true);
            return;
        }
        // logic if validation passes
        setLoginSuccess(true)
        

    }

    useEffect(() => {

        if (!loginSuccess) {
            return;
        }
        // Authentication logic
        const postCredentials = async() => {

            try {
                const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL
                // http://localhost:3030

                if (!BASE_URL) {
                    throw new Error('Error retrieveing BASE_URL from environment variable')
                }
                const API_URL = `${BASE_URL}/auth/login`
                // http://localhost:3030/auth/login
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type':'application/json' },
                    body: JSON.stringify(credentials)
                })

                if (response.ok) {
                    // TODO
                    
                }
                /*
                    {
                        "email": "radostin@gmail.com",
                        "password": "Radostin123123123"
                    }
                */ 


            } catch (error) {
                
            }

            // try {
            //     const API_URL = process.env.NEXT_PUBLIC_ADMIN_CREDENTIALS

            //     if (!API_URL) {
            //         throw new Error('Error retrieveing db collection url')
            //     }

            //     const response = await fetch(API_URL,{
            //         method: 'POST',
            //         headers: {'Content-Type':'application/json'},
            //         body: JSON.stringify(credentials)
            //     });

            //     if (!response.ok) {
            //        throw new Error(`Error creating record in ${API_URL}`) 
            //     }
            //     // reset input field state
            //     setCredentials(
            //         {
            //             email: '',
            //             password: ''
            //         }
            //     )

            //     const result = await response.json();
            //     const record_id = result.id;
            //     // route to /console
            //     router.push(`/console?sessionId=${record_id}`);



            // } catch (error) {
            //     throw new Error(`Error posting admin credentials ${error}`)
            // }
        }

        postCredentials()

    },[loginSuccess])

    return {
        credentials,
        handleInputChange,
        handleLogin,
        inputErrors,
        isDisabled
    }

}