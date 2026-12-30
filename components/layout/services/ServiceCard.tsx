import { CardFacts } from "@/lib/definitions";
import ServiceCardItem from "./ServiceCardItem";
import { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  Icon: LucideIcon;
  badge: string;
  heading: string;
  description: string;
  checkIcon: LucideIcon;
  cardFacts: CardFacts;
};

export default function ServiceCard({
  Icon,
  badge,
  heading,
  description,
  checkIcon,
  cardFacts,
}: ServiceCardProps) {
  return (
    <article className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-md sm:p-8">
      <div className="mb-6 flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
          <Icon />
        </span>
        <div>
          <p className="text-sm font-semibold text-blue-700">{badge}</p>
          <h3 className="mt-1 text-2xl font-bold text-slate-950">{heading}</h3>
        </div>
      </div>
      <p className="leading-7 text-slate-700">{description}</p>
      <ul className="mt-6 space-y-3">
        {cardFacts.map((el) => (
          <ServiceCardItem key={el.id} text={el.fact} Icon={checkIcon} />
        ))}
      </ul>
    </article>
  );
}
