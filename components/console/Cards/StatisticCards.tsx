import { useContext } from "react"
import PortalContext from "@/lib/context/AdminContext"
import Card from "./Card"

export default function StatisticCards() {

    const { portalState, portalDashboardData, portalShipmentsData, portalQuotesData  } = useContext(PortalContext)

    return (
        <section className="w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-10">

            {
                portalState.showDashboard && (
                    portalDashboardData.statistics.map((stat) => (
                        <Card key={stat.id} id={stat.id} statistic={stat.stat} text={stat.text}/>
                    ))
                )
            }
            {
                portalState.showShipments && (
                    portalShipmentsData.statistics.map((stat) => (
                        <Card key={stat.id} id={stat.id} statistic={stat.stat} text={stat.text} />
                    ))
                )
            }
            {
                portalState.showQuotes && (
                    portalQuotesData.statistics.map((stat) => (
                        <Card key={stat.id} id={stat.id} statistic={stat.stat} text={stat.text}/>
                    ))
                )
            }

            </div>
        </section>
    )
}