import { InitialPortalState } from "@/features/hooks/adminPortal/usePortalState";
import { createContext, useContext } from "react";

type PortalContext = {
  updatePortalState: (e: React.MouseEvent<HTMLButtonElement>) => void;
  portalState: InitialPortalState;
  // portalDashboardData: PortaldData,
  // portalShipmentsData: PortaldData,
  // portalQuotesData: PortaldData
};

const PortalContext = createContext<PortalContext | null>(null);
export const usePortalContext = () => {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error("Cannot read PortalContext outside of Context Provider.");
  }

  return context;
};

export default PortalContext;
