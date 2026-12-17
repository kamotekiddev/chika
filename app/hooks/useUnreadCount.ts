import { create } from "zustand";

// Total unread messages across all chats, for the badge on the Messages
// nav item. The conversation list keeps it up to date. `more` is set when
// a chat has more unread than the list loads, so the badge reads "30+".
interface UnreadCountStore {
  total: number;
  more: boolean;
  setTotal: (total: number, more?: boolean) => void;
}

const useUnreadCount = create<UnreadCountStore>((set) => ({
  total: 0,
  more: false,
  setTotal: (total, more = false) => set({ total, more }),
}));

export default useUnreadCount;
