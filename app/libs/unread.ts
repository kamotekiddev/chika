// The app marks a chat as seen by adding the reader to its last message
// only. So the unread count is the run of messages at the end of the chat,
// counting back until one the reader sent or has seen.

interface MessageLike {
  senderId: string;
  seenByIds?: string[] | null;
  seenByUsers?: { id: string }[] | null;
}

export const countUnread = <T extends MessageLike>(
  messages: T[] | null | undefined,
  userId: string | null | undefined
) => {
  if (!messages?.length || !userId) return 0;

  let count = 0;
  for (let i = messages.length - 1; i >= 0; i--) {
    const message = messages[i];
    const seen =
      message.senderId === userId ||
      message.seenByIds?.includes(userId) ||
      message.seenByUsers?.some((user) => user.id === userId);
    if (seen) break;
    count++;
  }
  return count;
};
