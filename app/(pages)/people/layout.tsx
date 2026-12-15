import getConversations from "@/libs/getConversations";
import getUsers from "@/libs/getUsers";
import Sidebar from "@/components/Sidebar";
import UnreadCountSync from "@/components/UnreadCountSync";
import UserList from "./UserList";

interface Props {
  children: React.ReactNode;
}
const ChatLayout = async ({ children }: Props) => {
  const [users, conversations] = await Promise.all([
    getUsers(),
    getConversations(),
  ]);

  return (
    <div className="h-[100dvh]">
      <UnreadCountSync initialConversations={conversations} />
      {/* @ts-expect-error Server Component */}
      <Sidebar>
        <UserList users={users} />
        {children}
      </Sidebar>
    </div>
  );
};

export default ChatLayout;
