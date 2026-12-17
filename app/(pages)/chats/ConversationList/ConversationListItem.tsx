import Link from "next/link";
import { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { FullConversation } from ".";
import useOtherUsers from "@/hooks/useOtherUsers";
import useNow from "@/hooks/useNow";
import Avatar from "@/components/Avatar";
import UnreadBadge from "@/components/UnreadBadge";
import { formatListTime } from "@/libs/chatTime";
import { capUnread } from "@/libs/unread";
import { getFirstName } from "@/libs/avatar";
import AvatarGroup from "../AvatarGroup";

interface Props {
  conversation: FullConversation;
  unread: number;
  isActive?: boolean;
  currentUserId: string | null;
}

const ConversationListItem = ({
  conversation,
  unread,
  isActive,
  currentUserId,
}: Props) => {
  const otherUsers = useOtherUsers(conversation.users);
  const now = useNow();
  const lastMessage = conversation.messages?.[conversation.messages.length - 1];
  const isUnread = unread > 0;
  const title = conversation.name || otherUsers[0]?.name || "Chat";

  const preview = useMemo(() => {
    if (!lastMessage) return null;
    const text = lastMessage.image ? "Sent a photo" : lastMessage.body || "";
    if (lastMessage.senderId === currentUserId) return `You: ${text}`;
    if (conversation.isGroup) {
      const sender =
        lastMessage.sender ??
        conversation.users.find((user) => user.id === lastMessage.senderId);
      return `${getFirstName(sender?.name)}: ${text}`;
    }
    return text;
  }, [lastMessage, currentUserId, conversation]);

  const ring = isActive ? "ring-white" : "ring-lilac-50 lg:ring-lilac-100";

  return (
    <Link
      href={`/chats/${conversation.id}`}
      aria-current={isActive ? "page" : undefined}
      className={twMerge(
        "flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-lilac-200 lg:hover:bg-white/70",
        isActive && "bg-white shadow-row hover:bg-white lg:hover:bg-white"
      )}
    >
      {conversation.isGroup ? (
        <AvatarGroup users={otherUsers} ringClassName={ring} />
      ) : (
        <Avatar user={otherUsers[0]} size="lg" ringClassName={ring} />
      )}
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span
            className={twMerge(
              "truncate text-base font-semibold lg:text-[15px]",
              isUnread && "font-bold"
            )}
          >
            {title}
          </span>
          {now && lastMessage?.createdAt && (
            <span
              className={twMerge(
                "shrink-0 text-xs text-ink-faint",
                isUnread && "font-semibold text-ink"
              )}
            >
              {formatListTime(lastMessage.createdAt, now)}
            </span>
          )}
        </span>
        <span className="flex items-center gap-2">
          {preview === null ? (
            <span className="flex-1 truncate pr-0.5 text-sm italic text-ink-faint lg:text-[13px]">
              New chat, say hi
            </span>
          ) : (
            <span
              className={twMerge(
                "flex-1 truncate text-sm text-ink-muted lg:text-[13px]",
                isUnread && "font-semibold text-ink"
              )}
            >
              {preview}
            </span>
          )}
          <UnreadBadge {...capUnread(unread)} />
        </span>
      </span>
    </Link>
  );
};

export default ConversationListItem;
