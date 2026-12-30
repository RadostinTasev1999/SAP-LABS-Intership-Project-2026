import { LucideIcon } from "lucide-react";

type ServiceCardItemProps = {
  text: string;
  Icon: LucideIcon;
};

export default function ServiceCardItem({ text, Icon }: ServiceCardItemProps) {
  return (
    <li className="flex gap-3 text-sm leading-6 text-slate-700">
      <Icon
        aria-hidden="true"
        className="mt-1 shrink-0 text-blue-700"
        size={17}
      />
      {text}
    </li>
  );
}
