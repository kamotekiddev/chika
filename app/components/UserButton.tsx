"use client";

import { Fragment } from "react";
import { signOut } from "next-auth/react";
import { Transition, Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { FiLogOut } from "react-icons/fi";
import type { PublicUser } from "@/libs/publicUser";
import Avatar from "./Avatar";

interface Props {
  user: PublicUser | null;
}

const UserButton = ({ user }: Props) => {
  if (!user) return null;

  return (
    <Menu as="div" className="relative">
      <MenuButton className="flex w-full items-center gap-2.5 rounded-2xl bg-white/[0.07] p-2.5 text-left transition-colors hover:bg-white/[0.12]">
        <Avatar user={user} size="sm" ringClassName="ring-ube" />
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-white">
            {user.name}
          </span>
          <span className="block truncate text-xs text-lilac-dim">
            {user.email}
          </span>
        </span>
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
        <MenuItems className="absolute bottom-full left-0 mb-2 w-full rounded-2xl bg-white p-1.5 shadow-dialog focus:outline-none">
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
  );
};

export default UserButton;
