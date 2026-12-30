import Link from "next/link";
import { HeroCardTypes } from "@/lib/definitions";

export default function HeroCard({ Icon, title, description }: HeroCardTypes) {
  return (
    <div className="flex w-full max-w-xs items-start gap-3 py-2 sm:py-0">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
        {Icon}
      </span>
      <div>
        <Link
          href="/"
          className="block text-sm font-semibold leading-tight text-slate-900"
        >
          {title}
        </Link>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          {description}
        </p>
      </div>
    </div>
  );
}
