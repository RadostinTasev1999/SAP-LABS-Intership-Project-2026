import { ShipmentContext } from "@/lib/context/ShipmentsContext";
import { useAllBookings } from "@/features/hooks/adminPortal/useAllBookings";
import ShipmentsHeading from "../Shipments/ShipmentsHeading";
import ShipmentStatistic from "../Shipments/ShipmentsStatistic";
import { useShipmentStats } from "@/features/hooks/adminPortal/useShipmentStats";
import ShipmentsTable from "../Shipments/ShipmentsTable";

export default function ShipmentsView() {
  /*
        Statistics:
            -> transportOrders records count
        Table
            -> All transportOrder records
    */
  const { confirmedOrders } = useShipmentStats();

  const { allOrders } = useAllBookings(); // state update

  const header = {
    heading: "All Booked Shipments",
    text: "View pickup and delivey details, booking dates and payment status",
  };

  /*
    !   -> Statistics
        - transportOrder records count
    !   -> Table data
        *Same as Dashboard view
    */

  return (
    <ShipmentContext.Provider value={{ confirmedOrders, allOrders, header }}>
      <ShipmentsHeading />
      <ShipmentStatistic />
      <ShipmentsTable />
    </ShipmentContext.Provider>
  );
}
