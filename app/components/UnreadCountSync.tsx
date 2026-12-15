"use client";

import useLiveConversations, {
  FullConversation,
} from "@/hooks/useLiveConversations";

interface Props {
  initialConversations?: FullConversation[];
}

/**
 * Keeps the Messages unread badge live on pages without the chats list,
 * such as People. Renders nothing.
 */
const UnreadCountSync = ({ initialConversations }: Props) => {
  useLiveConversations(initialConversations);
  return null;
};

export default UnreadCountSync;
