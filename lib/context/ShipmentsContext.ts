import { createContext } from "react";
import { useContext } from "react";
import { OrdersDataType } from "@/features/hooks/adminPortal/useAllBookings";
import { ConfirmedOrderType } from "@/features/hooks/adminPortal/useShipmentStats";

type ShipmentContextType = {
  confirmedOrders: ConfirmedOrderType | null;
  allOrders: OrdersDataType | null;
  header: ShipmentHeader;
};

type ShipmentHeader = {
  heading: string;
  text: string;
};

export const ShipmentContext = createContext<ShipmentContextType | null>(null);

export const useShipmentContext = () => {
  const context = useContext(ShipmentContext);

  if (!context) {
    throw new Error("Cannot read context outside of ShipmentContext.Provider");
  }

  return context;
};
