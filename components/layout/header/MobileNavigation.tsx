import MobileDrawerListItem from "./MobileDrawerListItem";
import { useHeaderContext } from "@/lib/context/HeaderContext";

export default function MobileNavigation() {
  const { mobileDrawer } = useHeaderContext();
  return (
    <nav className="flex-1 px-2 py-4">
      <ul className="space-y-1">
        {mobileDrawer.map((el) => (
          <MobileDrawerListItem key={el.id} url={el.url} text={el.text} />
        ))}
      </ul>
    </nav>
  );
}
