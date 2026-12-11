import AboutValuesCard from "./AboutValuesCard";
import { RecordKeys } from "@/lib/definitions";
import { RecordValueType } from "@/lib/definitions";
import { AboutValuesGridProp } from "@/lib/definitions";
import CheckBadge from "@/components/shared/icons/CheckBadge";
import MapPinCheck from "@/components/shared/icons/MapPinCheck";
import ClockIcon from "@/components/shared/icons/ClockIcon";
import TruckIcon from "@/components/shared/icons/TruckIcon";
import MessageSquareIcon from "@/components/shared/icons/MessageSquare";

export default function AboutValuesGrid({ valueCards }: AboutValuesGridProp) {

  const getIcon = (icon: RecordKeys ) => {

    const reducer: Record<RecordKeys,RecordValueType> = {
      "CheckBadge": CheckBadge,
      "MapPinCheck": MapPinCheck,
      "ClockIcon": ClockIcon,
      "TruckIcon": TruckIcon,
      "MessageSquareIcon": MessageSquareIcon
    }

    const Icon = reducer[icon];

    return <Icon />

  }
  
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {valueCards.map((el) => {
        
        const IconInstance = getIcon(el.icon)

        return (
          <AboutValuesCard
            key={el.id}
            Icon={IconInstance}
            heading={el.heading}
            text={el.text}
          />
        );
      })}
    </div>
  );
}
