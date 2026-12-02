'use client'

import SideBar from "../SideBar"
import ConsoleHeader from "../Header/ConsoleHeader"
import HeroHeader from "../HeroHeader/HeroHeader"
import StatisticCards from '../Cards/StatisticCards'
import Table from "../Tables/Table"
import PortalContext from "@/lib/context/AdminContext"
import { usePortalState } from "@/features/hooks/adminPortal/usePortalState"
import { portalDashboardData } from "@/lib/placeholderdata"
import { portalShipmentsData } from "@/lib/placeholderdata"
import { portalQuotesData } from "@/lib/placeholderdata"

export default function MainContainer(){

    const { portalState, updatePortalState } = usePortalState();

    return (
        <PortalContext.Provider value={{
            updatePortalState, portalState, portalDashboardData, portalShipmentsData, portalQuotesData
        }}>
            {/* First flex item */}
            <SideBar />
            {/* Second flex item */}
            <div className="flex flex-col basis-full">
                <ConsoleHeader />
                {/* Dashboard view */}
                {portalState.showDashboard && <> <HeroHeader /> <StatisticCards /> <Table /> </>}
                {/* Shipments view */}
                {portalState.showShipments && <> <HeroHeader /> <StatisticCards />  <Table /> </>}
                {/* Quotes view */}
                {portalState.showQuotes && <> <HeroHeader /> <StatisticCards />  <Table /> </>}
            </div>
        </PortalContext.Provider>
    )
}