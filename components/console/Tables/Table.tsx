import { useContext } from "react"
import PortalContext from '@/lib/context/AdminContext'
import TableHead from "./TableHead"
import TableRow from "./TableRow"

export default function Table () {

    const { portalState, portalDashboardData, portalShipmentsData, portalQuotesData } = useContext(PortalContext)

    return (
        <section className="w-full">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm ml-4 mr-8 my-8">
                {/* Table Header */}
                <div className="flex items-center justify-between px-5 py-5 border-b border-gray-200">
                    <h2 className="text-sm font-semibold text-gray-800">
                        {portalState.showDashboard && portalDashboardData.tableData.heading}
                        {portalState.showShipments && portalShipmentsData.tableData.heading}
                        {portalState.showQuotes && portalQuotesData.tableData.heading}
                    </h2>

                    <a
                        href=""
                        className="text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors"
                    >
                        {portalState.showDashboard && portalDashboardData.tableData.link}
                    </a>

                </div>

                {/* Table container */}
                <div className="w-full overflow-x-auto px-5">

                    <table className="w-full min-w-[700px] text-sm text-left">

                        {/* Table Head */}
                        <thead>
                            <tr className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-200">

                                {portalState.showDashboard && (
                                    portalDashboardData.tableData.tableHead.map((item) => (
                                        <TableHead key={item.id} id={item.id} text={item.col}/>
                                    ))
                                )}
                                {portalState.showShipments && (
                                    portalShipmentsData.tableData.tableHead.map((item) => (
                                        <TableHead key={item.id} id={item.id} text={item.col}/>
                                    ))
                                )}
                                {
                                    portalState.showQuotes && (
                                        portalQuotesData.tableData.tableHead.map((el) => (
                                            <TableHead key={el.id} id={el.id} text={el.col}/>
                                        ))
                                    )
                                }
                                
                            </tr>
                        </thead>

                        {/* Table Body */}

                        <tbody className="divide-y divide-gray-100">
                            {portalState.showDashboard && (
                                portalDashboardData.tableData.tableBody.map((item) => (
                                    <TableRow key={item.id} dashboardRow={item.row} portalState={portalState}/>
                                ))
                            )}
                            {portalState.showShipments && (
                                portalShipmentsData.tableData.tableBody.map((item) => (
                                    <TableRow key={item.id} shipmentsRow={item.row} portalState={portalState}/>
                                ))
                            )}
                            {
                                portalState.showQuotes && (
                                    portalQuotesData.tableData.tableBody.map((item) => (
                                        <TableRow key={item.id} portalState={portalState} quotesRow={item.row}/>
                                    ))
                                )
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}