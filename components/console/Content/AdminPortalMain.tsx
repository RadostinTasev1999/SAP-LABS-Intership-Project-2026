import { usePortalContext } from "@/lib/context/AdminContext";
import ConsoleHeader from "../Header/ConsoleHeader";
import DashboardView from "./DashboardView";
import QuotesView from "./QuotesView";
import ShipmentsView from "./ShipmentsView";

export default function AdminPortalMain() {
  const { portalState } = usePortalContext();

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
