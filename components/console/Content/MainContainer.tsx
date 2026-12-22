"use client";
import { usePortalState } from "@/features/hooks/adminPortal/usePortalState";
import PortalContext from "@/lib/context/AdminContext";
import SideBar from "../SideBar";
import AdminPortalMain from "./AdminPortalMain";

export default function MainContainer() {
  const { portalState, updatePortalState } = usePortalState();

  // create a custom hook which fetches the TransportQuote table and TransportOrder table
  /*
    -> store the length of calculated quote records in total_quotes variable
    -> store the length of booked quote records in booked_quotes variable
    -> store the number of calculated quote records which are calculated today
    -> store the number of booked quote records which are booked today.
    -> retrieve the 10 recent records from TransportOrders table and fill in the following columns:
       - Customer (Full name)
       - Pickup Adress
       - Delivery Address
       - Payment status
       - Quote ID
       - Booking date
  */

  return (
    <PortalContext.Provider
      value={{
        updatePortalState,
        portalState,
      }}
    >
      {/* First flex item */}
      <SideBar />
      {/* Second flex item */}
      <AdminPortalMain />
    </PortalContext.Provider>
  );
}
