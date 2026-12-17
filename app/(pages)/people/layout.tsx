import getConversations from "@/libs/getConversations";
import getUsers from "@/libs/getUsers";
import getCurrentUser from "@/libs/getCurrentUser";
import Sidebar from "@/components/Sidebar";
import UnreadCountSync from "@/components/UnreadCountSync";
import UserList from "./UserList";

interface Props {
  children: React.ReactNode;
}
const ChatLayout = async ({ children }: Props) => {
  const [users, conversations, currentUser] = await Promise.all([
    getUsers(),
    getConversations(),
    getCurrentUser(),
  ]);

  return (
    <div className="h-[100dvh]">
      <UnreadCountSync
        initialConversations={conversations}
        currentUserId={currentUser?.id ?? null}
      />
      {/* @ts-expect-error Server Component */}
      <Sidebar>
        <UserList users={users} />
        {children}
      </Sidebar>
    </div>
  );
};

export default ChatLayout;
