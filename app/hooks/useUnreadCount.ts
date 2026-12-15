import { create } from "zustand";

// Total unread messages across all chats, for the badge on the Messages
// nav item. The conversation list keeps it up to date.
interface UnreadCountStore {
  total: number;
  setTotal: (total: number) => void;
}

const useUnreadCount = create<UnreadCountStore>((set) => ({
  total: 0,
  setTotal: (total) => set({ total }),
}));

export default useUnreadCount;
