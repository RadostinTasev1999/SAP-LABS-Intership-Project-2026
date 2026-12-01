'use client'

import SideBar from "../SideBar"
import ConsoleHeader from "../Header/ConsoleHeader"
import HeroHeader from "../HeroHeader/HeroHeader"
import DashboardCards from "../Cards/DashboardCards"
import DashboardTable from "../Tables/DashboardTable"
import PortalContext from "@/lib/context/AdminContext"
import { usePortalState } from "@/features/hooks/adminPortal/usePortalState"

export default function MainContainer(){

    const { portalState, updatePortalState } = usePortalState();

    return (
        <PortalContext.Provider value={{
            updatePortalState
        }}>
            <SideBar 
                
                />
            <div className="flex flex-col basis-full">
                <ConsoleHeader />
                {/* Dashboard view */}
                {
                    portalState.showDashboard && (
                        <>
                            <HeroHeader />
                            <DashboardCards />
                            <DashboardTable />
                        </>
                    )
                }
                {
                    portalState.showShipments && (
                        <>
                            <p>Show Shipments</p>
                        </>
                    )
                }
                {
                    portalState.showQuotes && (
                        <>
                        <p>Show Quotes</p>
                        </>
                    )
                }
                
                {/* Dashboard view */}
            </div>
        </PortalContext.Provider>
    )
}