import Link from "next/link";
import getConversationById from "@/libs/getConversationById";
import ChatHeader from "./ChatHeader";
import EmptyState from "@/components/EmptyState";
import getMessages from "@/libs/getMessages";
import Messages from "./Messages";
import getCurrentUser from "@/libs/getCurrentUser";

interface Props {
  params: Promise<{ chatId: string }>;
}

const Chat = async ({ params }: Props) => {
  const { chatId } = await params;
  const [user, conversation, messages] = await Promise.all([
    getCurrentUser(),
    getConversationById(chatId),
    getMessages(chatId),
  ]);

  if (!conversation || !user)
    return (
      <EmptyState
        title="Chat not found"
        message="It may have been deleted, or the link is out of date."
        action={
          <Link
            href="/chats"
            className="mt-2 grid h-12 place-items-center rounded-full bg-kamote px-6 text-[15px] font-bold text-white transition-colors hover:bg-kamote-dark"
          >
            Back to your chats
          </Link>
        }
      />
    );

  return (
    <div className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-lilac-50">
      <ChatHeader conversation={conversation} />
      <Messages
        initialMessages={messages}
        conversation={conversation}
        user={user}
      />
    </div>
  );
};

export default Chat;
