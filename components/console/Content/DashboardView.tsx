import { useBookedOrders } from "@/features/hooks/adminPortal/useBookedOrders";
import { useQuoteCalculations } from "@/features/hooks/adminPortal/useQuoteCalculations";
import { useRecentBookings } from "@/features/hooks/adminPortal/useRecentBookings";
import { DashboardContext } from "@/lib/context/DashboardContext";
import DashboardStatistics from "../Dashboard/DashboardStatistics";
import DashboardTable from "../Dashboard/DashboardTable";
import { useDashboardStatistics } from "@/features/hooks/adminPortal/useDashboardStatistics";
import DashboardHeader from "../Dashboard/DashboardHeader";

export default function DashboardView() {
  const { calculatedQuotes } = useQuoteCalculations(); // state update
  const { bookedOrders } = useBookedOrders(); // state update

  const { recentBookings } = useRecentBookings(); // state update

  const { statistics } = useDashboardStatistics(calculatedQuotes, bookedOrders); // state update

  const header = {
    heading: "Operations Overview",
    sub_heading:
      "Track bookings, quotes, and recent shipment activity at a glance.",
  };

  return (
    <DashboardContext.Provider value={{ statistics, recentBookings, header }}>
      <DashboardHeader />
      <DashboardStatistics />
      <DashboardTable />
    </DashboardContext.Provider>
  );
}
