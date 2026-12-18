"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { FiChevronLeft, FiMoreHorizontal, FiTrash2 } from "react-icons/fi";
import { Conversation } from "@prisma/client";
import type { PublicUser } from "@/libs/publicUser";
import { Transition, Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";

import useActiveUserList from "@/hooks/useActiveUserList";
import useOtherUsers from "@/hooks/useOtherUsers";
import Avatar from "@/components/Avatar";
import AvatarGroup from "../AvatarGroup";
import DeleteConversationModal from "./DeleteConversationModal";

interface Props {
  conversation: Conversation & { users: PublicUser[] };
}

const ChatHeader = ({ conversation }: Props) => {
  const otherUsers = useOtherUsers(conversation.users);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const { members } = useActiveUserList();

  const title = conversation.name || otherUsers[0]?.name || "Chat";
  const onlineCount = useMemo(
    () =>
      otherUsers.filter((user) => user.email && members.includes(user.email))
        .length,
    [otherUsers, members]
  );

  return (
    <>
      <header className="flex items-center gap-2.5 border-b border-lilac-300 bg-white px-3 py-3.5 lg:gap-3 lg:px-6 lg:py-4">
        <Link
          href="/chats"
          aria-label="Back to chats"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ube transition-colors hover:bg-lilac-100 lg:hidden"
        >
          <FiChevronLeft
            aria-hidden="true"
            className="h-6 w-6"
            strokeWidth={2.4}
          />
        </Link>
        {conversation.isGroup ? (
          <AvatarGroup
            users={otherUsers}
            size="sm"
            ringClassName="ring-white"
          />
        ) : (
          <Avatar user={otherUsers[0]} size="md" ringClassName="ring-white" />
        )}
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display text-lg font-extrabold leading-tight">
            {title}
          </h1>
          {conversation.isGroup ? (
            <p className="flex items-center gap-1.5 text-xs text-ink-muted">
              {onlineCount > 0 && (
                <span
                  aria-hidden="true"
                  className="h-[7px] w-[7px] rounded-full bg-pandan"
                />
              )}
              {conversation.users.length} members
              {onlineCount > 0 && ` · ${onlineCount} online`}
            </p>
          ) : onlineCount > 0 ? (
            <p className="text-xs font-semibold text-pandan-text">Online now</p>
          ) : (
            <p className="text-xs text-ink-muted">Offline</p>
          )}
        </div>
        <Menu as="div" className="relative">
          <MenuButton
            aria-label="Conversation options"
            className="grid h-11 w-11 place-items-center rounded-full bg-lilac-100 text-ube transition-colors hover:bg-lilac-200"
          >
            <FiMoreHorizontal
              aria-hidden="true"
              className="h-5 w-5"
              strokeWidth={2.6}
            />
          </MenuButton>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="opacity-0 -translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-75"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <MenuItems className="absolute right-0 z-20 mt-2 w-56 origin-top-right rounded-2xl bg-white p-1.5 shadow-dialog focus:outline-hidden">
              <MenuItem>
                {({ focus }) => (
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-danger ${
                      focus ? "bg-danger/10" : ""
                    }`}
                  >
                    <FiTrash2 aria-hidden="true" className="h-4 w-4" />
                    Delete chat
                  </button>
                )}
              </MenuItem>
            </MenuItems>
          </Transition>
        </Menu>
      </header>
      <DeleteConversationModal
        isOpen={showDeleteModal}
        conversationId={conversation.id}
        chatName={title}
        memberCount={conversation.users.length}
        onClose={() => setShowDeleteModal(false)}
      />
    </>
  );
};

export default ChatHeader;
