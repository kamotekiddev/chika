import client from "./prismadb";
import getCurrentUser from "./getCurrentUser";
import { publicUserSelect } from "./publicUser";

/** A chat's messages, oldest first, for its members only. */
const getMessages = async (conversationId: string) => {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return [];

    const messages = await client.message.findMany({
      where: {
        conversationId,
        conversation: { userIds: { has: currentUser.id } },
      },
      include: {
        seenByUsers: { select: publicUserSelect },
        sender: { select: publicUserSelect },
      },
      orderBy: { createdAt: "asc" },
    });
    return messages;
  } catch (error) {
    return [];
  }
};

export default getMessages;
