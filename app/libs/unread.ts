// The app marks a chat as seen by adding the reader to its last message
// only. So the unread count is the run of messages at the end of the chat,
// counting back until one the reader sent or has seen.

/** Past this many unread messages in one chat, the count shows as "30+". */
export const UNREAD_CAP = 30;

/**
 * How many of each chat's newest messages the chat list loads: one more
 * than the cap, so a chat with more unread than that can be told apart
 * from one with exactly UNREAD_CAP.
 */
export const LIST_MESSAGE_LIMIT = UNREAD_CAP + 1;

/** A chat's unread count, held at the cap, and whether there are more. */
export const capUnread = (count: number) => ({
  count: Math.min(count, UNREAD_CAP),
  more: count > UNREAD_CAP,
});

/** The text for an unread badge: "7", "30+" or "99+". */
export const formatUnread = (count: number, more = false) => {
  if (count > 99) return "99+";
  return more ? `${count}+` : String(count);
};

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

interface MergeableMessage extends MessageLike {
  id: string;
  sender?: unknown;
}

const unionIds = (a?: string[] | null, b?: string[] | null) =>
  Array.from(new Set([...(a ?? []), ...(b ?? [])]));

const unionUsers = <U extends { id: string }>(
  a?: U[] | null,
  b?: U[] | null
) => {
  const byId = new Map<string, U>();
  [...(a ?? []), ...(b ?? [])].forEach((user) => byId.set(user.id, user));
  return Array.from(byId.values());
};

/**
 * Folds a newer copy of a message into the one already held. Seen-by only
 * ever grows, so an update that arrives out of order can't make a read
 * message unread again, and a payload without the sender keeps the old one.
 */
export const mergeMessage = <T extends MergeableMessage>(
  current: T,
  incoming: T
): T => ({
  ...current,
  ...incoming,
  sender: incoming.sender ?? current.sender,
  seenByIds: unionIds(current.seenByIds, incoming.seenByIds),
  seenByUsers: unionUsers(current.seenByUsers, incoming.seenByUsers),
});

/** Merges incoming messages into a list by id, appending new ones. */
export const mergeMessages = <T extends MergeableMessage>(
  current: T[] = [],
  incoming: T[] = []
) => {
  const merged = [...current];
  incoming.forEach((message) => {
    const index = merged.findIndex((m) => m.id === message.id);
    if (index === -1) merged.push(message);
    else merged[index] = mergeMessage(merged[index], message);
  });
  return merged;
};
