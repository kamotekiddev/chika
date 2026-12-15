import getConversationById from "@/libs/getConversationById";
import ChatHeader from "./ChatHeader";
import EmptyState from "@/components/EmptyState";
import getMessages from "@/libs/getMessages";
import Messages from "./Messages";
import getCurrentUser from "@/libs/getCurrentUser";

interface Props {
  params: {
    chatId: string;
  };
}

const Chat = async ({ params: { chatId } }: Props) => {
  const user = await getCurrentUser();
  const conversation = await getConversationById(chatId);
  const messages = await getMessages(chatId);

  if (!conversation || !user)
    return (
      <EmptyState
        title="Chat not found"
        message="It may have been deleted. Pick another chat from your list."
      />
    );

  return (
    <div className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-lilac-50">
      <ChatHeader conversation={conversation} />
      <Messages initialMessages={messages} conversation={conversation} user={user} />
    </div>
  );
};

export default Chat;
