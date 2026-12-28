import Link from "next/link";

import { NavListItemProps } from "@/lib/definitions";

export default function NavListItem({ url, text }: NavListItemProps) {
  return (
    <li className="relative group py-2">
      {/* Dropdown Trigger */}
      <Link
        href={url}
        className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        {text}
      </Link>

      {/* DropDown Card container without Heading*/}
    </li>
  );
}
