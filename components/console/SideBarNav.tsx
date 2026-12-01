import OperationsMenu from "./OperationsMenu";
import OverviewMenu from "./OverviewMenu";
import SystemMenu from "./SystemMenu";

export default function SideBarNav() {

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      {/* Overview */}
      <OverviewMenu />
      {/* Operations group */}
      <OperationsMenu />
      {/* System group */}
      <SystemMenu />
    </div>
  );
}
