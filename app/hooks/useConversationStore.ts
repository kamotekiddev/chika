import { create } from "zustand";

import { mergeMessages } from "@/libs/unread";
import type { FullConversation } from "./useLiveConversations";

/**
 * The signed-in user's chats, shared by every page in this browser tab.
 *
 * The chats and People layouts each load the list on the server, but the
 * router can hand a layout an older copy from its cache (a prefetch from a
 * few minutes ago). Live Pusher updates that arrived since then live here,
 * so switching pages never loses them: a server copy is merged in, never
 * swapped in.
 */
interface ConversationStore {
  userId: string | null;
  /** null until the first server copy arrives. */
  conversations: FullConversation[] | null;
  /** Chats deleted while this tab has been open; a cached copy can't revive them. */
  removed: string[];
  hydrate: (userId: string | null, snapshot: FullConversation[]) => void;
  add: (conversation: FullConversation) => void;
  update: (conversation: Pick<FullConversation, "id" | "messages">) => void;
  remove: (id: string) => void;
}

const byTime = (
  a: { createdAt: Date | string },
  b: { createdAt: Date | string }
) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

type Held = Pick<ConversationStore, "userId" | "conversations" | "removed">;

/**
 * What the list should show, given what this tab already holds and a copy
 * from the server that may be older or newer than it.
 */
export const mergeSnapshot = (
  held: Held,
  userId: string | null,
  snapshot: FullConversation[]
): FullConversation[] => {
  // First copy, or someone else signed in: start from the server's.
  if (held.conversations === null || held.userId !== userId) return snapshot;

  const removed = new Set(held.removed);
  const merged = new Map(held.conversations.map((c) => [c.id, c]));
  for (const incoming of snapshot) {
    if (removed.has(incoming.id)) continue;
    const current = merged.get(incoming.id);
    merged.set(
      incoming.id,
      current
        ? {
            ...current,
            messages: mergeMessages(current.messages, incoming.messages).sort(
              byTime
            ),
          }
        : incoming
    );
  }
  return Array.from(merged.values());
};

const useConversationStore = create<ConversationStore>((set) => ({
  userId: null,
  conversations: null,
  removed: [],
  hydrate: (userId, snapshot) =>
    set((state) => ({
      conversations: mergeSnapshot(state, userId, snapshot),
      removed: state.userId === userId ? state.removed : [],
      userId,
    })),
  add: (conversation) =>
    set((state) => {
      const current = state.conversations ?? [];
      if (current.some((c) => c.id === conversation.id)) return state;
      return { conversations: [conversation, ...current] };
    }),
  update: (conversation) =>
    set((state) => ({
      conversations: (state.conversations ?? []).map((current) =>
        current.id === conversation.id
          ? {
              ...current,
              messages: mergeMessages(current.messages, conversation.messages),
            }
          : current
      ),
    })),
  remove: (id) =>
    set((state) => ({
      conversations: (state.conversations ?? []).filter((c) => c.id !== id),
      removed: state.removed.includes(id)
        ? state.removed
        : [...state.removed, id],
    })),
}));

export default useConversationStore;
