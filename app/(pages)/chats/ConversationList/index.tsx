"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import { twMerge } from "tailwind-merge";

import type { PublicUser } from "@/libs/publicUser";
import { countUnread } from "@/libs/unread";
import ConversationListItem from "./ConversationListItem";
import CreateGroupChatModal from "./CreateGroupChatModal";
import useConversation from "@/hooks/useConversation";
import useLiveConversations, {
  FullConversation,
} from "@/hooks/useLiveConversations";

export type { FullConversation };

interface Props {
  initialConversations?: FullConversation[];
  users: PublicUser[];
  currentUserId: string | null;
}

const lastActivity = (conversation: FullConversation) => {
  const last = conversation.messages?.[conversation.messages.length - 1];
  return new Date(last?.createdAt || conversation.lastMessageAt || 0).getTime();
};

const ConversationList = ({
  initialConversations,
  users,
  currentUserId,
}: Props) => {
  const { conversations, chatId, email } = useLiveConversations(
    initialConversations,
    currentUserId
  );
  const [query, setQuery] = useState("");
  const { isOpen } = useConversation();
  const [isModalOpen, setModalOpen] = useState(false);

  const rows = useMemo(
    () =>
      [...conversations]
        .sort((a, b) => lastActivity(b) - lastActivity(a))
        .map((conversation) => ({
          conversation,
          unread:
            conversation.id === chatId
              ? 0
              : countUnread(conversation.messages, currentUserId),
        })),
    [conversations, chatId, currentUserId]
  );

  const visibleRows = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter(({ conversation }) => {
      const names = [
        conversation.name,
        ...conversation.users
          .filter((user) => user.email !== email)
          .map((user) => user.name),
      ];
      return names.some((name) => name?.toLowerCase().includes(term));
    });
  }, [rows, query, email]);

  return (
    <>
      <section
        aria-label="Chats"
        className={twMerge(
          "min-h-0 flex-col overflow-hidden bg-lilac-50 lg:flex lg:border-r lg:border-lilac-300 lg:bg-lilac-100",
          isOpen ? "hidden" : "flex"
        )}
      >
        <header className="flex flex-col gap-4 rounded-b-[28px] bg-ube px-5 pb-5 pt-7 lg:rounded-none lg:bg-transparent lg:px-5 lg:pb-4 lg:pt-6">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-[32px] font-extrabold tracking-[-0.02em] text-white lg:text-[26px] lg:text-ink">
              Messages
            </h1>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label="New group chat"
              className="grid h-11 w-11 place-items-center rounded-full bg-kamote-light text-ink transition-colors hover:bg-kamote-peach lg:h-9 lg:w-9 lg:bg-ube lg:text-white lg:hover:bg-ube-light"
            >
              <FiPlus
                aria-hidden="true"
                className="h-5 w-5"
                strokeWidth={2.4}
              />
            </button>
          </div>
          <label className="flex h-11 items-center gap-2 rounded-full bg-ube-light px-4 text-lilac-soft lg:h-10 lg:border lg:border-lilac-400 lg:bg-white lg:text-ink-faint">
            <FiSearch aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="sr-only">Search chats</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chats"
              className="w-full border-0 bg-transparent p-0 text-[15px] text-white placeholder:text-lilac-soft focus:ring-0 lg:text-sm lg:text-ink lg:placeholder:text-ink-faint"
            />
          </label>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 py-3 lg:px-3 lg:pt-0">
          {!conversations.length && (
            <div className="px-4 py-10 text-center">
              <p className="font-display text-xl font-extrabold text-ube">
                No chats yet
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Find someone in{" "}
                <Link
                  href="/people"
                  className="font-bold text-ube underline underline-offset-2"
                >
                  People
                </Link>{" "}
                to start one.
              </p>
            </div>
          )}
          {!!conversations.length && !visibleRows.length && (
            <p className="px-4 py-10 text-center text-sm text-ink-muted">
              No chats match &ldquo;{query.trim()}&rdquo;.
            </p>
          )}
          {visibleRows.map(({ conversation, unread }) => (
            <ConversationListItem
              key={conversation.id}
              conversation={conversation}
              unread={unread}
              isActive={chatId === conversation.id}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      </section>
      <CreateGroupChatModal
        users={users}
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
};

export default ConversationList;
