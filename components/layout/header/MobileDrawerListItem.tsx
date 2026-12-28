import Link from "next/link";

import { MobileDrawerListData } from "@/lib/definitions";

export default function MobileDrawerListItem({
  url,
  text,
}: MobileDrawerListData) {
  return (
    <li className="border-b border-gray-200 last:border-b-0">
      <Link
        href={url}
        className="block px-3 py-2.5 text-gray-800 font-medium hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-colors"
      >
        {text}
      </Link>
    </li>
  );
}
