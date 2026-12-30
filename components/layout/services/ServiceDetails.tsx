import ServiceDetailsCard from "./ServiceDetailsCard";
import { useHeroServiceContext } from "@/lib/context/HeroServiceContext";

export default function ServiceDetails() {
  const { serviceDetails } = useHeroServiceContext();

  return (
    <div className="mt-6 overflow-hidden rounded-3xl bg-slate-950 text-white shadow-xl shadow-slate-900/10">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-300">
            {serviceDetails.motto}
          </p>
          <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
            {serviceDetails.heading}
          </h3>
          <p className="mt-3 leading-7 text-slate-300">
            {serviceDetails.description}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {serviceDetails.detailsCards.map((el) => (
            <ServiceDetailsCard
              key={el.id}
              Icon={el.icon}
              heading={el.heading}
              description={el.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
