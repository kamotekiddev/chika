import getCurrentUser from "./getCurrentUser";
import client from "./prismadb";
import { publicUserSelect } from "./publicUser";
import { LIST_MESSAGE_LIMIT } from "./unread";

const getConversations = async () => {
  const currentUser = await getCurrentUser();

  if (!currentUser?.id) return [];

  try {
    const conversations = await client.conversation.findMany({
      orderBy: { lastMessageAt: "desc" },
      where: { userIds: { has: currentUser?.id } },
      include: {
        users: { select: publicUserSelect },
        // The list only needs each chat's newest messages: the preview, the
        // time and the unread count, which stops at UNREAD_CAP. Fetched
        // newest first so the limit keeps the right end, then put back in
        // order below.
        messages: {
          orderBy: { createdAt: "desc" },
          take: LIST_MESSAGE_LIMIT,
          include: {
            sender: { select: publicUserSelect },
            seenByUsers: { select: publicUserSelect },
          },
        },
      },
    });

    // Oldest first again: the list reads the newest from the end, and the
    // unread count walks back from it.
    return conversations.map((conversation) => ({
      ...conversation,
      messages: conversation.messages.reverse(),
    }));
  } catch (error) {
    console.log("Internal server error", error);
  }
};

export default getConversations;
