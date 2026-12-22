import TableHead from "./TableHead";
import TableRow from "./TableRow";

export default function Table() {
  return (
    <section className="w-full">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm ml-4 mr-8 my-8">
        {/* Table Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-800"></h2>

          <a
            href=""
            className="text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors"
          ></a>
        </div>

        {/* Table container */}
        <div className="w-full overflow-x-auto px-5">
          <table className="w-full min-w-[700px] text-sm text-left">
            {/* Table Head */}
            <thead>
              <tr className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-200">
                {/* <TableHead /> */}
              </tr>
            </thead>

            {/* Table Body */}

            <tbody className="divide-y divide-gray-100">
              {/* <TableRow /> */}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
