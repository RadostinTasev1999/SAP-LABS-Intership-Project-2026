import TableHead from "../Tables/TableHead";
import { useQuotesContext } from "@/lib/context/QuotesContext";
import { quotesTableCols } from "@/lib/placeholderdata";
import QuotesTableRow from "../Quotes/QuotesTableRow";

export default function QuotesTable() {
  const { quotes } = useQuotesContext();

  return (
    <section className="w-full">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm ml-4 mr-8 my-8">
        {/* Table Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-800">
            Calculated Quotes
          </h2>
        </div>

        {/* Table container */}
        <div className="h-screen w-full overflow-auto px-5">
          <table className="w-full min-w-[700px] text-sm text-left">
            {/* Table Head */}
            <thead>
              <tr className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-200">
                {quotesTableCols.map((el) => (
                  <TableHead key={el.id} id={el.id} text={el.col} />
                ))}
              </tr>
            </thead>

            {/* Table Body */}

            <tbody className="divide-y divide-gray-100">
              {quotes &&
                quotes.map((el, index) => (
                  <QuotesTableRow
                    key={index + 1}
                    quoteId={el.quote_id}
                    pickup={el.pickup}
                    delivery={el.delivery}
                    vehicle={el.vehicle}
                    email={el.email}
                    phone={el.phone}
                    price={el.price}
                    miles={el.shipping_distance}
                  />
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
