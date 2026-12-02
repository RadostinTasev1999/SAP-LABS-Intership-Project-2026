'use client'

import PortalContext from "@/lib/context/AdminContext"
import { useContext } from "react"

export default function HeroHeader() {

const { portalState, portalDashboardData, portalShipmentsData, portalQuotesData  } = useContext(PortalContext)

    return (
        <section className="w-full flex items-center justify-start mb-5">
            {/* Page Heading */}
            <div className="ml-8 mt-8 flex flex-col gap-1">
                <h1 className="text-xl font-semibold text-gray-800">
                    {portalState.showDashboard && portalDashboardData.header.heading}
                    {portalState.showShipments && portalShipmentsData.header.heading}
                    {portalState.showQuotes && portalQuotesData.header.heading}
                </h1>

                <p className="text-sm text-gray-500">
                    {portalState.showDashboard && portalDashboardData.header.text}
                    {portalState.showShipments && portalShipmentsData.header.text}
                    {portalState.showQuotes && portalQuotesData.header.text}
                </p>
            </div>
        </section>
    )
}