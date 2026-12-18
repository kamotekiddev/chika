import { NextResponse } from "next/server";
import getCurrentUser from "@/libs/getCurrentUser";
import client from "@/libs/prismadb";
import { publicUserSelect } from "@/libs/publicUser";
import { conversationChannel, userChannel } from "@/libs/pusher";
import { triggerAll } from "@/libs/pusher-server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, image, conversationId } = body;
    const currentUser = await getCurrentUser();

    if (!currentUser?.id || !currentUser?.email)
      return new NextResponse("Unauthorized", { status: 401 });

    // Only a member may post to a chat.
    const conversation = await client.conversation.findFirst({
      where: { id: conversationId, userIds: { has: currentUser.id } },
      select: { userIds: true },
    });
    if (!conversation) return new NextResponse("Not found", { status: 404 });

    const newMessage = await client.message.create({
      data: {
        body: message,
        image,
        conversation: {
          connect: { id: conversationId },
        },
        sender: { connect: { id: currentUser.id } },
        seenByUsers: { connect: { id: currentUser.id } },
        seenByIds: [currentUser.id],
      },
      include: {
        seenByUsers: { select: publicUserSelect },
        sender: { select: publicUserSelect },
      },
    });

    await client.conversation.update({
      where: { id: conversationId },
      data: { lastMessageAt: new Date() },
    });

    await triggerAll([
      [conversationChannel(conversationId), "messages:new", newMessage],
      ...conversation.userIds.map(
        (userId) =>
          [
            userChannel(userId),
            "conversation:update",
            { id: conversationId, messages: [newMessage] },
          ] as [string, string, unknown]
      ),
    ]);

    return NextResponse.json(newMessage);
  } catch (error) {
    console.log(error, "ERROR_MESSAGES");
    return new NextResponse("Internal server error", { status: 500 });
  }
}
