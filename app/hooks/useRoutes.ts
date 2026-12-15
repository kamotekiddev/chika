"use client";

import { useMemo } from "react";
import { FiMessageCircle, FiUsers } from "react-icons/fi";
import { useParams, usePathname } from "next/navigation";

const useRoutes = () => {
  const pathname = usePathname();
  const params = useParams();

  return useMemo(
    () => [
      {
        label: "Messages",
        icon: FiMessageCircle,
        href: "/chats",
        isActive: pathname === "/chats" || !!params?.chatId,
        showUnread: true,
      },
      {
        label: "People",
        icon: FiUsers,
        href: "/people",
        isActive: pathname === "/people",
        showUnread: false,
      },
    ],
    [pathname, params]
  );
};

export default useRoutes;
