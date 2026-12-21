import { useDashboardContext } from "@/lib/context/DashboardContext";

export default function DashboardHeader() {
  const { header } = useDashboardContext();

  return (
    <section className="w-full flex items-center justify-start mb-5">
      {/* Page Heading */}
      <div className="ml-8 mt-8 flex flex-col gap-1">
        <h1 className="text-xl font-semibold text-gray-800">
          {header.heading}
        </h1>

        <p className="text-sm text-gray-500">{header.sub_heading}</p>
      </div>
    </section>
  );
}
