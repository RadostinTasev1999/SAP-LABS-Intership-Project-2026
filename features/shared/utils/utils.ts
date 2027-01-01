import { RecordKeysType } from "@/lib/definitions";
import { RecordValues } from "@/lib/definitions";
import CheckBadge from "@/components/shared/icons/CheckBadge";
import RouteIcon from "@/components/shared/icons/RouteIcon";
import TruckIcon from "@/components/shared/icons/TruckIcon";
import MapPinCheck from "@/components/shared/icons/MapPinCheck";
import ClockIcon from "@/components/shared/icons/ClockIcon";
import MessageSquareIcon from "@/components/shared/icons/MessageSquare";
import ChevronRight from "@/components/shared/icons/ChevronRight";
import DetailsDivider from "@/components/shared/divider/DetailsDivider";
import PlusIcon from "@/components/shared/icons/PlusIcon";
import SportCarIcon from "@/components/shared/icons/SportCarIcon";
import SteeringWheelIcon from "@/components/shared/icons/SteeringWheelIcon";
import MapMarkerDistanceIcon from "@/components/shared/icons/MapMarkerDistance";
import LinkedInIcon from "@/components/shared/icons/LinkedIn";
import FacebookIcon from "@/components/shared/icons/FacebookIcon";
import TwitterIcon from "@/components/shared/icons/TwitterIcon";
import { createElement } from "react";

export const databaseTableIndex = {
  heroData: 0,
  layoutCardData: 1,
  layoutTimelineData: 2,
};

export const id_mapper = {
  heroData: 1,
  layoutCardData: 2,
  layoutTimelineData: 3,
  layoutAboutData: 4,
  layoutServiceData: 5,
  quoteDestination: {
    pickupZip: 1,
    deliveryZip: 2,
  },
};

export const getIcon = (icon: RecordKeysType): React.ReactNode => {
  // "LinkedInIcon"
  const reducer: Record<RecordKeysType, RecordValues> = {
    CheckBadge: CheckBadge,
    RouteIcon: RouteIcon,
    TruckIcon: TruckIcon,
    MapPinCheck: MapPinCheck,
    ClockIcon: ClockIcon,
    MessageSquareIcon: MessageSquareIcon,
    ChevronRight: ChevronRight,
    DetailsDivider: DetailsDivider,
    PlusIcon: PlusIcon,
    SportCarIcon: SportCarIcon,
    SteeringWheelIcon: SteeringWheelIcon,
    MapMarkerDistanceIcon: MapMarkerDistanceIcon,
    LinkedInIcon: LinkedInIcon,
    FacebookIcon: FacebookIcon,
    TwitterIcon: TwitterIcon,
  };

  const Icon = reducer[icon];

  return createElement(Icon);
};

export const vehicleSelectProps = {
  yearsProps: {
    label: "Year",
    id: "years",
    name: "selectedYear",
    defaultValue: "Select Year",
  },
  makeProps: {
    label: "Make",
    id: "make",
    name: "selectedMake",
    defaultValue: "Select Make",
  },
  modelProps: {
    label: "Model",
    id: "model",
    name: "selectedModel",
    defaultValue: "Select Model",
  },
};
