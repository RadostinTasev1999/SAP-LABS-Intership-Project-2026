import { useShipmentContext } from "@/lib/context/ShipmentsContext";
import { shipmentsTableColumn } from "@/lib/placeholderdata";
import TableHead from "../Tables/TableHead";
import TableRow from "../Tables/TableRow";

export default function ShipmentsTable() {
  const { allOrders } = useShipmentContext();

  return (
    <section className="w-full">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm ml-4 mr-8 my-8">
        {/* Table Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-800">All Shipments</h2>
        </div>

        {/* Table container */}
        <div className="h-screen w-full overflow-auto px-5">
          <table className="w-full min-w-[700px] text-sm text-left">
            {/* Table Head */}
            <thead>
              <tr className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-200">
                {shipmentsTableColumn.map((el) => (
                  <TableHead key={el.id} id={el.id} text={el.col} />
                ))}
              </tr>
            </thead>

            {/* Table Body */}

            <tbody className="divide-y divide-gray-100">
              {/* <TableRow /> */}

              {allOrders &&
                allOrders.map((el, index) => (
                  <TableRow
                    key={index + 1}
                    orderId={el.order_id}
                    customer={el.customer}
                    pickup={el.pickup}
                    delivery={el.delivery}
                    booking_date={el.booking_date}
                    payment_status={el.payment_status}
                  />
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
