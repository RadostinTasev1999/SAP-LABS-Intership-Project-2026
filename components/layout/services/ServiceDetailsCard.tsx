import { LucideIcon } from "lucide-react";

type ServiceDetailsCardProps = {
  Icon: LucideIcon;
  heading: string;
  description: string;
};

export default function ServiceDetailsCard({
  Icon,
  heading,
  description,
}: ServiceDetailsCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-blue-300">
        <Icon aria-hidden="true" size={21} />
      </span>
      <h4 className="mt-4 font-semibold">{heading}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
    </div>
  );
}
