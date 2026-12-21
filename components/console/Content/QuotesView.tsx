import { QuotesContext } from "@/lib/context/QuotesContext";
import { useQuoteStatistics } from "@/features/hooks/adminPortal/useQuotesStatistics";
import { useUnbookedQuotes } from "@/features/hooks/adminPortal/useUnbookedQuotes";
import { useConfirmedQuote } from "@/features/hooks/adminPortal/useConfirmedQuote";
import { useFetchQuotes } from "@/features/hooks/adminPortal/useFetchQuotes";
import QuotesHeading from "../Quotes/QuotesHeading";
import QuotesStatistics from "../Quotes/QuotesStatistics";
import QuotesTable from "../Quotes/QuotesTable";

import { quotesSectionHeading } from "@/lib/placeholderdata";

export default function QuotesView() {
  // custom hook which fetches records from transportQuote table where price is null
  const { unbooked } = useUnbookedQuotes(); // state update
  // custom hook which fetches records from transportQuote table where price is not null
  const { confirmedQuote } = useConfirmedQuote(); // state update
  // custom hook which sets statistics which text
  const { statistics } = useQuoteStatistics(unbooked, confirmedQuote); // state update

  // custom hook which fetches all records from TransportQuotes table
  const { quotes } = useFetchQuotes(); // state update
  /*
        Statistics
            -> Unbooked Quotes
            -> Confirmed Quotes
            -> Booked / Confirmed
        Calculated Quotes Table
            * Quote_id
            * Email
            * Pickup_location
            * Delivery_location
            * Vehicle
            * Price
    */

  return (
    <QuotesContext.Provider
      value={{ statistics, quotes, quotesSectionHeading }}
    >
      <QuotesHeading />
      <QuotesStatistics />
      <QuotesTable />
    </QuotesContext.Provider>
  );
}
