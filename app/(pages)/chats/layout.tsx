import getConversations from "@/libs/getConversations";
import getUsers from "@/libs/getUsers";

import Sidebar from "@/components/Sidebar";
import ConversationList from "./ConversationList";

interface Props {
  children: React.ReactNode;
}
const ChatLayout = async ({ children }: Props) => {
  // Independent loads: run them together rather than one after the other.
  const [conversations, users] = await Promise.all([
    getConversations(),
    getUsers(),
  ]);

  return (
    <div className="h-[100dvh]">
      {/* @ts-expect-error Server Component */}
      <Sidebar>
        <ConversationList initialConversations={conversations} users={users} />
        {children}
      </Sidebar>
    </div>
  );
};

export default ChatLayout;
