import { useState } from "react";

export type InitialPortalState = {
  showDashboard: boolean;
  showShipments: boolean;
  showQuotes: boolean;
};

const initialPortalState = {
  showDashboard: true,
  showShipments: false,
  showQuotes: false,
};

export const usePortalState = () => {
  const [portalState, setPortalState] =
    useState<InitialPortalState>(initialPortalState);

  const updatePortalState = (e: React.MouseEvent<HTMLButtonElement>) => {
    // dashboard_button
    // setPortalState(state)
    switch (e.currentTarget.name) {
      case "dashboard_button":
        if (portalState.showDashboard) {
          return;
        }
        // update state to show dashboard
        setPortalState({
          showDashboard: true,
          showShipments: false,
          showQuotes: false,
        });
        break;

      case "shipments_button":
        if (portalState.showShipments) {
          return;
        }
        // update state to show shipment
        setPortalState({
          showDashboard: false,
          showShipments: true,
          showQuotes: false,
        });

        break;
      case "quotes_button":
        if (portalState.showQuotes) {
          return;
        }
        // update state to show Quotes view
        setPortalState({
          showDashboard: false,
          showShipments: false,
          showQuotes: true,
        });
        break;

      default:
        break;
    }
  };

  return {
    portalState,
    setPortalState,
    updatePortalState,
  };
};
