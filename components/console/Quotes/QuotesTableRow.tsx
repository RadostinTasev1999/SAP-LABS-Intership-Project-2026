type TableRowProps = {
  quoteId: number;
  pickup: string;
  delivery: string;
  vehicle: string;
  email: string;
  phone: string;
  price: string | null;
  miles: number | null;
};

export default function QuotesTableRow({
  quoteId,
  pickup,
  delivery,
  vehicle,
  email,
  phone,
  price,
  miles,
}: TableRowProps) {
  const [year, make, model] = vehicle.split(" ");

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="py-3 pl-4 pr-3 whitespace-nowrap">
        <span className="inline-flex rounded-md bg-gray-100 px-2 py-1 font-mono text-sm font-semibold text-gray-700">
          #{quoteId}
        </span>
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
      <td className="py-3 px-4">
        <div className="flex flex-col">
          {/* flex item 1 */}
          <span className="text-sm font-semibold text-gray-900">
            {make} {model}
          </span>
          <span className="text-xs text-gray-500">{year}</span>
        </div>
      </td>

      <td className="py-3 px-4">
        <span
          className="block max-w-[220px] truncate text-sm text-gray-700"
          title={email}
        >
          {email}
        </span>
      </td>

      <td className="py-3 px-4 whitespace-nowrap">
        <span className="text-sm text-gray-700">{phone}</span>
      </td>

      <td className="py-3 px-4 text-right whitespace-nowrap">
        <span className="text-sm font-semibold tabular-nums text-gray-900">
          {price ? `$${price}` : "~"}
        </span>
      </td>

      <td className="py-3 px-4 text-right whitespace-nowrap">
        {miles ? (
          <>
            <span className="text-sm font-medium tabular-nums text-gray-800">
              {miles.toLocaleString()}
            </span>
            <span className="ml-1 text-xs text-gray-500">mi</span>
          </>
        ) : (
          <span className="text-sm text-gray-400">~</span>
        )}
      </td>
    </tr>
  );
}
