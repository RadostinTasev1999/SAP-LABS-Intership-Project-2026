import Card from "../Cards/Card";
import { useShipmentContext } from "@/lib/context/ShipmentsContext";

export default function ShipmentStatistic() {
  const { confirmedOrders } = useShipmentContext();

  return (
    <section className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-10">
        {confirmedOrders && (
          <Card
            statistic={confirmedOrders.statistic}
            text={confirmedOrders.text}
          />
        )}
      </div>
    </section>
  );
}
