"use client";

import Link from "next/link";
import { Fragment } from "react";
import { twMerge } from "tailwind-merge";
import { Transition, Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { signOut } from "next-auth/react";
import { FiLogOut } from "react-icons/fi";

import type { PublicUser } from "@/libs/publicUser";
import Avatar from "../Avatar";
import useRoutes from "@/hooks/useRoutes";
import useConversation from "@/hooks/useConversation";
import useUnreadCount from "@/hooks/useUnreadCount";
import { formatUnread } from "@/libs/unread";

interface Props {
  user: PublicUser | null;
}

const TAB =
  "flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-xs font-semibold text-ink-muted transition-colors";

const MobileFooter = ({ user }: Props) => {
  const routes = useRoutes();
  const { isOpen } = useConversation();
  const unread = useUnreadCount((state) => state.total);
  const more = useUnreadCount((state) => state.more);

  // An open chat takes the whole phone screen, composer at the bottom.
  if (isOpen) return null;

  return (
    <nav
      aria-label="Main"
      className="flex gap-2 border-t border-lilac-300 bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2.5 lg:hidden"
    >
      {routes.map((route) => (
        <Link
          href={route.href}
          key={route.href}
          aria-current={route.isActive ? "page" : undefined}
          className={twMerge(
            TAB,
            route.isActive && "bg-lilac-200 font-bold text-ube"
          )}
        >
          <span className="relative grid">
            <route.icon aria-hidden="true" className="h-6 w-6" />
            {route.showUnread && unread > 0 && (
              <span className="absolute -right-3 -top-1 rounded-full bg-kamote-light px-[5px] text-[10px] font-bold text-ink">
                {formatUnread(unread, more)}
                <span className="sr-only"> unread</span>
              </span>
            )}
          </span>
          {route.label}
        </Link>
      ))}
      <Menu as="div" className="relative flex flex-1">
        <MenuButton className={twMerge(TAB, "w-full")}>
          <Avatar
            user={user}
            size="xs"
            showStatus={false}
            className="h-6 w-6"
            textClassName="text-[9px]"
          />
          You
        </MenuButton>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="opacity-0 translate-y-1"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-75"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <MenuItems className="absolute bottom-full right-0 mb-2 w-56 rounded-2xl bg-white p-1.5 shadow-dialog focus:outline-hidden">
            {user && (
              <div className="px-3 py-2">
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="truncate text-xs text-ink-muted">{user.email}</p>
              </div>
            )}
            <MenuItem>
              {({ focus }) => (
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink ${
                    focus ? "bg-lilac-100" : ""
                  }`}
                >
                  <FiLogOut aria-hidden="true" className="h-4 w-4 text-ube" />
                  Sign out
                </button>
              )}
            </MenuItem>
          </MenuItems>
        </Transition>
      </Menu>
    </nav>
  );
};

export default MobileFooter;
