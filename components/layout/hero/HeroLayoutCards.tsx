import CardDivider from "@/components/shared/divider/CardDivider";
import CheckBadge from "@/components/shared/icons/CheckBadge";
import RouteIcon from "@/components/shared/icons/RouteIcon";
import TruckIcon from "@/components/shared/icons/TruckIcon";
import HeroCard from "./HeroCard";

import { RecordKeyType, RecordValueType } from "@/lib/definitions";
import { Fragment } from "react";

import { useLandingpageContext } from "@/lib/context/LandingPageContext";

export default function HeroLayoutCards() {
  const { layoutCardData } = useLandingpageContext();

  const getIcon = (icon: RecordKeyType) => {
    // "CheckBadge"
    const reducer: Record<RecordKeyType, RecordValueType> = {
      CheckBadge: CheckBadge,
      RouteIcon: RouteIcon,
      TruckIcon: TruckIcon,
    };

    const Icon = reducer[icon];
    return <Icon />;
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between rounded-b-3xl border-x border-b border-white/70 bg-white/90 px-6 py-6 backdrop-blur-md sm:flex-row md:px-8 md:py-8 lg:px-10 lg:py-10">
      {layoutCardData.map((el, index) => {
        const IconInstance = getIcon(el.icon);

        return (
          <Fragment key={el.id}>
            <HeroCard
              Icon={IconInstance}
              title={el.title}
              description={el.description}
            />
            {index < 2 && <CardDivider />}
          </Fragment>
        );
      })}
    </div>
  );
}
