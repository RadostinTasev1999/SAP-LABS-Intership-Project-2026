import { useState } from "react";

export const useAdminSession = () => {
  const TOKEN_KEY = process.env.NEXT_PUBLIC_TOKEN_KEY || "token";

  const stored_token = JSON.stringify(localStorage.getItem(TOKEN_KEY)); //  return that key's value or null
  // eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluMTIzQGdtYWlsLmNvbSIsInN1YiI6MTUsImlhdCI6MTc5NzUyNDE1MCwiZXhwIjoxNzk3NTI0MjEwfQ.J_q6HXZer0RJjhnTu3TuY1loVmN0ebfiIS34xPihroo

  const initial_token = stored_token ? JSON.parse(stored_token) : null;

  const [token, setToken] = useState<string | null>(initial_token);

  return {
    token,
    setToken,
    TOKEN_KEY,
  };
};
