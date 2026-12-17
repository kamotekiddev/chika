import client from "./prismadb";
import getCurrentUser from "./getCurrentUser";
import { publicUserSelect } from "./publicUser";

/** A chat and its members, or null if the current user isn't one of them. */
const getConversationById = async (id: string) => {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return null;

    const conversation = await client.conversation.findFirst({
      where: { id, userIds: { has: currentUser.id } },
      include: { users: { select: publicUserSelect } },
    });
    return conversation;
  } catch (error) {
    return null;
  }
};
export default getConversationById;
