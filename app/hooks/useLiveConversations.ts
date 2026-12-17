"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Conversation, Message } from "@prisma/client";
import type { PublicUser } from "@/libs/publicUser";

import { pusherClient, userChannel } from "@/libs/pusher";
import { capUnread, countUnread, mergeMessages } from "@/libs/unread";
import useConversation from "./useConversation";
import useUnreadCount from "./useUnreadCount";

export interface FullMessageType extends Message {
  sender: PublicUser;
  seenByUsers: PublicUser[];
}

export interface FullConversation extends Conversation {
  users: PublicUser[];
  messages: FullMessageType[];
}

/**
 * The signed-in user's conversations, kept live through Pusher. It also
 * keeps the unread total for the nav badge current, so any page that
 * mounts it (chats or People) shows the right count.
 */
const useLiveConversations = (
  initialConversations: FullConversation[] = [],
  currentUserId: string | null = null
) => {
  const router = useRouter();
  const { data } = useSession();
  const { chatId } = useConversation();
  const setUnreadTotal = useUnreadCount((state) => state.setTotal);
  const [conversations, setConversations] =
    useState<FullConversation[]>(initialConversations);

  const email = data?.user?.email;

  useEffect(() => {
    const channel = currentUserId ? userChannel(currentUserId) : null;
    if (channel) pusherClient.subscribe(channel);

    const newConversationHandler = (conversation: FullConversation) => {
      setConversations((current) => {
        if (current.some((convo) => convo.id === conversation.id))
          return current;
        return [conversation, ...current];
      });
    };

    // Pusher updates carry only the newest message: merge it in.
    const updateConversationHandler = (conversation: FullConversation) => {
      setConversations((current) =>
        current.map((currentConversation) =>
          currentConversation.id === conversation.id
            ? {
                ...currentConversation,
                messages: mergeMessages(
                  currentConversation.messages,
                  conversation.messages
                ),
              }
            : currentConversation
        )
      );
    };

    const removeConversationHandler = (conversation: FullConversation) => {
      setConversations((current) =>
        current.filter((convo) => convo.id !== conversation.id)
      );
      if (chatId === conversation.id) router.replace("/chats");
    };

    pusherClient.bind("conversation:new", newConversationHandler);
    pusherClient.bind("conversation:update", updateConversationHandler);
    pusherClient.bind("conversation:remove", removeConversationHandler);

    return () => {
      pusherClient.unbind("conversation:new", newConversationHandler);
      pusherClient.unbind("conversation:update", updateConversationHandler);
      pusherClient.unbind("conversation:remove", removeConversationHandler);
    };
  }, [currentUserId, chatId, router]);

  // The open chat counts as read.
  const unreadFor = (conversation: FullConversation) =>
    conversation.id === chatId
      ? 0
      : countUnread(conversation.messages, currentUserId);

  // Each chat counts up to the cap; past it the badge reads "N+".
  let total = 0;
  let more = false;
  for (const conversation of conversations) {
    const capped = capUnread(unreadFor(conversation));
    total += capped.count;
    more = more || capped.more;
  }

  useEffect(() => {
    setUnreadTotal(total, more);
  }, [total, more, setUnreadTotal]);

  return { conversations, currentUserId, chatId, email };
};

export default useLiveConversations;
