"use client";

import useRoutes from "@/hooks/useRoutes";
import useUnreadCount from "@/hooks/useUnreadCount";
import SidebarItem from "./SidebarItem";

const SidebarList = () => {
  const routes = useRoutes();
  const unread = useUnreadCount((state) => state.total);
  const more = useUnreadCount((state) => state.more);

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
          unreadMore={more}
        />
      ))}
    </div>
  );
};

export default SidebarList;
