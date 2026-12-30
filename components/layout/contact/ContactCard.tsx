import Link from "next/link";
import { LucideIcon } from "lucide-react";

type ContactCardProps = {
  Icon: LucideIcon;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
};
export default function ContactCard({
  Icon,
  eyebrow,
  title,
  description,
  href,
}: ContactCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-3xl border border-white/70 bg-white/90 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-colors hover:border-blue-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:p-8"
    >
      <div className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-blue-700">{eyebrow}</p>
          <h3 className="mt-1 break-all text-xl font-bold text-slate-950 sm:text-2xl">
            {title}
          </h3>
          <p className="mt-3 leading-7 text-slate-700">{description}</p>
        </div>
      </div>
    </Link>
  );
}
