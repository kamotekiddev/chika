"use client";

import useRoutes from "@/hooks/useRoutes";
import useUnreadCount from "@/hooks/useUnreadCount";
import SidebarItem from "./SidebarItem";

const SidebarList = () => {
  const routes = useRoutes();
  const unread = useUnreadCount((state) => state.total);

  return (
    <div className="flex flex-col gap-1">
      {routes.map((route) => (
        <SidebarItem
          key={route.href}
          label={route.label}
          href={route.href}
          icon={route.icon}
          isActive={route.isActive}
          unread={route.showUnread ? unread : 0}
        />
      ))}
    </div>
  );
};

export default SidebarList;
