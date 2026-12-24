import { useRouter } from "next/navigation";
import { ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useValidation } from "../authentication/useValidation";
import { useAdminSession } from "./useAdminSession";

export const useAdminLogin = () => {
  const { setToken, TOKEN_KEY } = useAdminSession();

  const router = useRouter();
  // create state for email and password
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const [isDisabled, setIsDisabled] = useState(false);
  // custom hook call
  const { validateInputs, inputErrors, setInputErrors } = useValidation();

  const [loginSuccess, setLoginSuccess] = useState(false);

  console.log("Login success value is:", loginSuccess);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name;

    switch (field) {
      case "email":
        // update input state
        setCredentials((state) => ({
          ...state,
          email: e.target.value,
        }));
        // clear input errors
        setInputErrors((state) => ({
          ...state,
          emailError: "",
        }));
        // enable submit button
        setIsDisabled(false);
        break;

      case "password":
        // update input state
        setCredentials((state) => ({
          ...state,
          password: e.target.value,
        }));
        // clear input errors
        setInputErrors((state) => ({
          ...state,
          passwordError: "",
        }));
        // enable submit button
        setIsDisabled(false);
        break;

      default:
        break;
    }
  };

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = validateInputs(credentials);
    // validate inputs
    if (!validation) {
      // disable submit button
      setIsDisabled(true);
      return;
    }
    // logic if validation passes
    setLoginSuccess(true);
  };

  useEffect(() => {
    if (!loginSuccess) {
      return;
    }
    // Authentication logic
    const login = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
        // http://localhost:3030

        if (!BASE_URL) {
          throw new Error(
            "Error retrieveing BASE_URL from environment variable",
          );
        }
        const API_URL = `${BASE_URL}/auth/login`;
        // http://localhost:3030/auth/login
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(credentials),
        });

        if (!response.ok) {
          throw new Error(`${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        setToken(result.accessToken);
        // update local storage
        localStorage.setItem(TOKEN_KEY, result.accessToken);

        // revert state
        setLoginSuccess(false);
        // clear inputs
        setCredentials({
          email: "",
          password: "",
        });

        const session_id = uuidv4();
        //   navigate to admin portal
        router.push(`console?session_id=${session_id}`);
      } catch (error) {
        throw new Error(`${error}`);
      }
    };

    login();
  }, [loginSuccess, TOKEN_KEY, credentials, router, setToken]);

  return {
    credentials,
    handleInputChange,
    handleLogin,
    inputErrors,
    isDisabled,
  };
};
