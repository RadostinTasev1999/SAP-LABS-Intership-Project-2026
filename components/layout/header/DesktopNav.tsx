"use client";

import NavListItem from "./NavListItem";

import { useHeaderContext } from "@/lib/context/HeaderContext";

export default function DesktopNav() {
  const { desktopNav } = useHeaderContext();

  return (
    <nav className="hidden lg:flex items-center" aria-label="Main navigation">
      <ul className="flex items-center gap-6 font-semibold text-sm">
        {/* Home */}

        {desktopNav.map((el) => (
          <NavListItem key={el.id} url={el.url} text={el.text} />
        ))}
      </ul>
    </nav>
  );
}
