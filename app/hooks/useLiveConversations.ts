"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Conversation, Message } from "@prisma/client";
import type { PublicUser } from "@/libs/publicUser";

import { pusherClient, userChannel } from "@/libs/pusher";
import { capUnread, countUnread } from "@/libs/unread";
import useConversationStore, { mergeSnapshot } from "./useConversationStore";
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
 *
 * The list itself lives in a store shared across pages, so live updates
 * that arrive on People are still there when you open Messages, even if
 * the router hands the chats layout an older cached copy.
 */
// One empty list for every render, so effects that depend on it don't rerun.
const NO_CONVERSATIONS: FullConversation[] = [];

const useLiveConversations = (
  initialConversations: FullConversation[] = NO_CONVERSATIONS,
  currentUserId: string | null = null
) => {
  const router = useRouter();
  const { data } = useSession();
  const { chatId } = useConversation();
  const setUnreadTotal = useUnreadCount((state) => state.setTotal);
  const {
    userId: heldUserId,
    conversations: heldConversations,
    removed,
    hydrate,
    add,
    update,
    remove,
  } = useConversationStore();

  // Show the merged list from the first render, so an older cached copy
  // never flashes up; the effect below then stores the same merge.
  const conversations = useMemo(
    () =>
      mergeSnapshot(
        { userId: heldUserId, conversations: heldConversations, removed },
        currentUserId,
        initialConversations
      ),
    [
      heldUserId,
      heldConversations,
      removed,
      currentUserId,
      initialConversations,
    ]
  );

  useEffect(() => {
    hydrate(currentUserId, initialConversations);
  }, [hydrate, currentUserId, initialConversations]);

  const email = data?.user?.email;

  useEffect(() => {
    const channel = currentUserId ? userChannel(currentUserId) : null;
    if (channel) pusherClient.subscribe(channel);

    // Each store action is safe to apply twice, which can happen while
    // the old and new layouts are both mounted during a page switch.
    const newConversationHandler = (conversation: FullConversation) =>
      add(conversation);

    // Pusher updates carry only the newest message: merge it in.
    const updateConversationHandler = (conversation: FullConversation) =>
      update(conversation);

    const removeConversationHandler = (conversation: FullConversation) => {
      remove(conversation.id);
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
  }, [currentUserId, chatId, router, add, update, remove]);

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
