type TableRowProps = {
  orderId: number;
  customer: string;
  pickup: string;
  delivery: string;
  booking_date: string;
  payment_status: string;
};

export default function TableRow({
  orderId,
  customer,
  pickup,
  delivery,
  booking_date,
  payment_status,
}: TableRowProps) {
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="py-3 pl-4 pr-3 whitespace-nowrap">
        <span className="inline-flex rounded-md bg-gray-100 px-2 py-1 font-mono text-sm font-semibold text-gray-700">
          #{orderId}
        </span>
      </td>
      <td className="py-3 px-4 text-sm font-medium text-gray-800">
        {customer}
      </td>

      <td className="py-3 px-4 text-center">
        <div className="inline-flex items-center gap-3 whitespace-nowrap">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wide text-gray-400">
              Pickup
            </span>
            <span className="text-sm font-medium text-gray-700">{pickup}</span>
          </div>
          <span aria-hidden="true" className="text-gray-300">
            →
          </span>
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wide text-gray-400">
              Delivery
            </span>
            <span className="text-sm font-medium text-gray-700">
              {delivery}
            </span>
          </div>
        </div>
      </td>

      <td className="py-3 px-4 whitespace-nowrap">
        <span className="inline-flex rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-sm font-medium text-blue-700">
          {booking_date}
        </span>
      </td>

      <td className="py-3 px-4 whitespace-nowrap">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {payment_status === "success" && "Paid"}
        </span>
      </td>
    </tr>
  );
}
