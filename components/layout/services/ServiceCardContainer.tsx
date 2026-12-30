import ServiceCard from "./ServiceCard";
import { useHeroServiceContext } from "@/lib/context/HeroServiceContext";

export default function ServiceCardsContainer() {
  const { serviceCards } = useHeroServiceContext();

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {serviceCards.map((el) => (
        <ServiceCard
          key={el.id}
          Icon={el.icon}
          badge={el.badge}
          heading={el.heading}
          description={el.description}
          checkIcon={el.checkIcon}
          cardFacts={el.cardFacts}
        />
      ))}
    </div>
  );
}
