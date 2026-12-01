export default function DashboardCards() {

    return (
        <section className="w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-10">

                {/* Total Quotes */}
                <article className="flex flex-col justify-center min-h-[80px] px-3 py-2 b-white border border-gray-200 border-l-[3px] border-l-orange-400 ml-4 mt-4 mr-4 rounded-xl shadow-sm">
                    <span className="text-[22px] font-bold leading-7 text-gray-800">
                        6
                    </span>
                    <span className="text-xs text-gray-500 mt-0.5">
                        Total Quotes
                    </span>
                </article>
                {/* Total Bookings */}
                <article className="flex flex-col justify-center min-h-[80px] px-3 py-2 b-white border border-gray-200 border-l-[3px] border-l-green-500 ml-4 mt-4 mr-4 rounded-xl shadow-sm">
                    <span className="text-[22px] font-bold leading-7 text-gray-800">
                        3
                    </span>
                    <span className="text-xs text-gray-500 mt-0.5">
                        Booked Shipments
                    </span>
                </article>
                {/* Recent Quotes */}
                <article className="flex flex-col justify-center min-h-[80px] px-3 py-2 b-white border border-gray-200 border-l-[3px] border-l-teal-500 ml-4 mt-4 mr-4 rounded-xl shadow-sm">
                    <span className="text-[22px] font-bold leading-7 text-gray-800">
                        2
                    </span>
                    <span className="text-xs text-gray-500 mt-0.5">
                        Quotes Calculated Today
                    </span>
                </article>
                {/* Quote Bookings */}
                <article className="flex flex-col justify-center min-h-[80px] px-3 py-2 b-white border border-gray-200 border-l-[3px] border-l-cyan-500 ml-4 mt-4 mr-4 rounded-xl shadow-sm">
                    <span className="text-[22px] font-bold leading-7 text-gray-800">
                        1
                    </span>
                    <span className="text-xs text-gray-500 mt-0.5">
                        Quotes Booked Today
                    </span>
                </article>

            </div>
        </section>
    )
}