import getCurrentUser from "./getCurrentUser";
import client from "./prismadb";

const getConversations = async () => {
  const currentUser = await getCurrentUser();

  if (!currentUser?.id) return [];

  try {
    const conversations = await client.conversation.findMany({
      orderBy: { lastMessageAt: "desc" },
      where: { userIds: { has: currentUser?.id } },
      include: {
        users: true,
        // Oldest first: the list reads the newest from the end, and the
        // unread count walks back from it. Without an order Postgres may
        // return them in any order.
        messages: {
          orderBy: { createdAt: "asc" },
          include: { sender: true, seenByUsers: true },
        },
      },
    });

    return conversations;
  } catch (error) {
    console.log("Internal server error", error);
  }
};

export default getConversations;
