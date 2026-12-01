import AdminIcon from "../shared/icons/AdminIcon";

export default function SideBarFooter() {
  return (
    <footer className="mt-auto border-t p-2">
      <button className="flex w-full items-center gap-3 rounded-md p-2 text-left hover:bg-gray-100">
          <AdminIcon />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">shadcn</span>
          <span className="block truncate text-xs text-gray-500">
            m@example.com
          </span>
        </span>
      </button>
    </footer>
  );
}
