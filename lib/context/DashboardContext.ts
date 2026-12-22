import { createContext } from "react";
import { useContext } from "react";

export type DashboardContextType = {
  statistics: DashboardStatistics | null;
  recentBookings: RecentBookings | null;
  header: DashboardHeader;
};

type DashboardHeader = {
  heading: string;
  sub_heading: string;
};

type DashboardStatistics = {
  id: number;
  text: string;
  statistic: number;
}[];

// type DashboardHeader = {
//     heading: string,
//     text: string
// }

export type DashboardStats = {
  quote_calculations: number | null;
  booked_orders: number | null;
};

export type RecentBookings = {
  order_id: number | null;
  customer: string;
  pickup_location: string;
  delivery_location: string;
  booking_date: string;
  payment_status: string;
}[];

export const DashboardContext = createContext<DashboardContextType | null>(
  null,
);

export const useDashboardContext = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("Cannot read DashboardContext outside of Provider");
  }

  return context;
};
