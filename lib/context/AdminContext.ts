import { InitialPortalState } from "@/features/hooks/adminPortal/usePortalState";
import { createContext } from "react";

type PortalContext = {
  updatePortalState: (e: MouseEvent<HTMLButtonElement>) => void;
  portalState: InitialPortalState;
  // portalDashboardData: PortaldData,
  // portalShipmentsData: PortaldData,
  // portalQuotesData: PortaldData
};

const PortalContext = createContext<PortalContext>({});

export default PortalContext;
