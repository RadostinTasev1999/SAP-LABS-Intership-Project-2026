"use client";
import { useAdminSession } from "@/features/hooks/adminPortal/useAdminSession";
import { useRouter } from "next/navigation";

export default function SystemMenu() {
  const router = useRouter();

  const { TOKEN_KEY, USER_KEY, setToken, setUser } = useAdminSession();

  const logout = () => {
    // update state
    setToken(null);
    setUser(null);
    // update local storage
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    // navigate to admin portal
    router.push("/admin");
  };

  return (
    <section className="p-2">
      <h2 className="h-8 px-2 text-xs font-medium uppercase text-gray-500">
        System
      </h2>

      {/* Logout */}
      <div className="w-full inline-flex gap-2 rounded-lg text-sm hover:bg-gray-200 px-2 py-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M13 12h9m0 0l-3.333-4M22 12l-3.333 4M14 7V5.174a2 2 0 0 0-2.166-1.993l-8 .666A2 2 0 0 0 2 5.84v12.32a2 2 0 0 0 1.834 1.993l8 .667A2 2 0 0 0 14 18.826V17"
          />
        </svg>
        <button type="button" onClick={logout}>
          Sign Out
        </button>
      </div>
      {/* Help & Support */}
    </section>
  );
}
