export default function DashboardTable() {

    return (
        <section className="w-full">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm ml-4 mr-8 my-8">
                {/* Table Header */}
                <div className="flex items-center justify-between px-5 py-5 border-b border-gray-200">
                    <h2 className="text-sm font-semibold text-gray-800">
                        Recent Bookings
                    </h2>

                    <a
                        href=""
                        className="text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors"
                    >
                        View all
                    </a>

                </div>

                {/* Table container */}
                <div className="w-full overflow-x-auto px-5">

                    <table className="w-full min-w-[700px] text-sm text-left">

                        {/* Table Head */}
                        <thead>
                            <tr className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-200">

                                <th className="py-4 pr-4 font-semibold">
                                    Customer
                                </th>

                                <th className="py-4 px-4 font-semibold">
                                    Vehicle / Route
                                </th>

                                <th className="py-4 px-4 font-semibold">
                                    Status
                                </th>

                                <th className="py-4 pl-4 font-semibold">
                                    Deadline
                                </th>

                            </tr>
                        </thead>

                        {/* Table Body */}

                        <tbody className="divide-y divide-gray-100">

                            {/* Row 1 */}

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">  Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            {/* Row 2 */}

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400"> Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            {/* Row 3 */}

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">.Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            {/* Row 4 */}

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">.Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            {/* Row 5 */}

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">.Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">.Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">.Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">.Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">.Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">.Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>

                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4 font-semibold text-gray-800">
                                    Georgi Ivanov
                                </td>
                                <td className="py-3 px-4 text-gray-500">
                                    2020 BMW 3 Series
                                    <span className="text-gray-400">.Los Angeles → Phoenix</span>
                                </td>

                                <td className="py-3 px-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
                                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                                        Awaiting pickup
                                    </span>
                                </td>

                                <td className="py-3 pl-4">
                                    <span className="inline-flex px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
                                        3 days overdue
                                    </span>
                                </td>

                            </tr>





                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}