import AdminIcon from "../shared/icons/AdminIcon";
import { useLocalStorage } from "@/features/hooks/adminPortal/useLocalStorage";

export default function SideBarFooter() {
  const { user } = useLocalStorage();

  return (
    <footer className="mt-auto border-t p-2">
      <button className="flex w-full items-center gap-3 rounded-md p-2 text-left hover:bg-gray-100">
        <AdminIcon />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">
            Administrator
          </span>
          <span className="block truncate text-xs text-gray-500">
            {user ? user : ""}
          </span>
        </span>
      </button>
    </footer>
  );
}
