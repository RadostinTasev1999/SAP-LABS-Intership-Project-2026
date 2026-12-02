import { TableRowProps } from "@/lib/definitions"

export default function TableRow({
    dashboardRow,
    shipmentsRow,
    quotesRow,
    portalState
}: TableRowProps) {

    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="py-3 pr-4 font-semibold text-gray-800">
                {portalState.showDashboard && dashboardRow?.name}
                {portalState.showShipments && shipmentsRow?.orderId}
                {portalState.showQuotes && quotesRow.quoteId}
            </td>
            <td className="py-3 px-4 text-gray-500">
                {portalState.showDashboard && dashboardRow?.vehicle}
                {portalState.showShipments && shipmentsRow?.customer}
                {portalState.showQuotes && quotesRow.email}
                <span className="text-gray-400">
                    {/* {portalState.showDashboard && dashboardRow?.transportRoute} */}
                </span>
            </td>

            <td className="py-3 px-4">
                {portalState.showDashboard && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                        {dashboardRow?.status}
                    </span>
                )}
                {portalState.showShipments && (
                    <span className="py-3 px-4 text-gray-500">
                        {shipmentsRow?.vehicle}
                    </span>
                )}
                {
                    portalState.showQuotes && (
                        <span className="py-3 px-4 text-gray-500">
                            {quotesRow.pickupLocation}
                        </span>
                    )
                }
                
                {/* dashboardRow?.status */}
            </td>

            <td className="py-3 pl-4">
                {portalState.showDashboard && (
                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                        {dashboardRow?.deadline}
                    </span>
                )}
                {
                    portalState.showShipments && (
                        <span className="py-3 px-4 text-gray-500">
                            {shipmentsRow?.total}
                        </span>
                    )
                }
                {
                    portalState.showQuotes && (
                        <span className="py-3 px-4 text-gray-500">
                            {quotesRow.deliveryLocation}
                        </span>
                    )
                }
                {/* dashboardRow?.deadline */}
                
            </td>

            {
                portalState.showQuotes && (
                    <>
                        <td className="py-3 px-4">
                            <span className="py-3 px-4 text-gray-500">
                                {quotesRow.vehicle}
                            </span>
                        </td>

                        <td className="py-3 px-4">
                            <span className="py-3 px-4 text-gray-500 font-semibold">
                                {quotesRow.price}
                            </span>
                        </td>
                    </>
                )
            }

        </tr>
    )
}