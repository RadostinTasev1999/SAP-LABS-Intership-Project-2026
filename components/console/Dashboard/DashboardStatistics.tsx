import { useDashboardContext } from "@/lib/context/DashboardContext";
import Card from "../Cards/Card";

export default function DashboardStatistics() {
  const { statistics } = useDashboardContext();

  return (
    <section className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-10">
        {statistics &&
          statistics.map((el) => (
            <Card
              key={el.id}
              id={el.id}
              statistic={el.statistic}
              text={el.text}
            />
          ))}
      </div>
    </section>
  );
}
