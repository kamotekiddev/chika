"use client";

import useLiveConversations, {
  FullConversation,
} from "@/hooks/useLiveConversations";

interface Props {
  initialConversations?: FullConversation[];
  currentUserId: string | null;
}

/**
 * Keeps the Messages unread badge live on pages without the chats list,
 * such as People. Renders nothing.
 */
const UnreadCountSync = ({ initialConversations, currentUserId }: Props) => {
  useLiveConversations(initialConversations, currentUserId);
  return null;
};

export default UnreadCountSync;
