import { ReactNode } from "react";
import getCurrentUser from "@/libs/getCurrentUser";
import DesktopSidebar from "./DesktopSidebar";
import MobileFooter from "./MobileFooter";

interface Props {
  children: ReactNode;
}

// Phone: one column (list or open chat) with the tab bar under it.
// Desktop: nav rail, list column, and the open chat.
const Sidebar = async ({ children }: Props) => {
  const user = await getCurrentUser();

  return (
    <div className="grid h-full grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[220px_320px_minmax(0,1fr)] lg:grid-rows-1">
      <DesktopSidebar user={user} />
      {children}
      <MobileFooter user={user} />
    </div>
  );
};

export default Sidebar;
