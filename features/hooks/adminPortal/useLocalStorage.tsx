import { useState, useEffect } from "react";

export const useLocalStorage = () => {
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const getUser = () => {
      try {
        const key = process.env.NEXT_PUBLIC_USER_KEY;
        if (!key) {
          throw new Error("Error retrieveing key from env. variable");
        }
        const user = localStorage.getItem(key);

        setUser(user);
      } catch (error) {
        throw new Error(`${error}`);
      }
    };

    getUser();
  }, []);

  return {
    user,
  };
};
