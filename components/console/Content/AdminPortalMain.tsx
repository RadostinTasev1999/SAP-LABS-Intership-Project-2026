import ConsoleHeader from "../Header/ConsoleHeader";
import { useContext } from "react";
import PortalContext from "@/lib/context/AdminContext";
import DashboardView from "./DashboardView";
import ShipmentsView from "./ShipmentsView";
import QuotesView from "./QuotesView";

export default function AdminPortalMain() {
  const { portalState } = useContext(PortalContext);

  return (
    <div className="flex flex-col basis-full">
      <ConsoleHeader />

      {portalState.showDashboard && <DashboardView />}
      {portalState.showShipments && <ShipmentsView />}
      {portalState.showQuotes && <QuotesView />}
      {/* <HeroHeader /> <StatisticCards /> <Table />{" "} */}
    </div>
  );
}
