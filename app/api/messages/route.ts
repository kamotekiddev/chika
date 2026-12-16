import { NextResponse } from "next/server";
import getCurrentUser from "@/libs/getCurrentUser";
import client from "@/libs/prismadb";
import { pusherServer } from "@/libs/pusher";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, image, conversationId } = body;
    const currentUser = await getCurrentUser();

    if (!currentUser?.id || !currentUser?.email)
      return new NextResponse("Unauthorized", { status: 401 });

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
      include: { seenByUsers: true, sender: true },
    });

    const updatedConversation = await client.conversation.update({
      where: { id: conversationId },
      data: {
        lastMessageAt: new Date(),
        messages: { connect: { id: newMessage.id } },
      },
      include: { users: true },
    });

    // Await every trigger: on Vercel the function can be frozen as soon as
    // the response is sent, dropping events that are still in flight.
    await Promise.all([
      pusherServer.trigger(conversationId, "messages:new", newMessage),
      ...updatedConversation.users
        .filter((user) => user.email)
        .map((user) =>
          pusherServer.trigger(user.email!, "conversation:update", {
            id: conversationId,
            messages: [newMessage],
          })
        ),
    ]);

    return NextResponse.json(newMessage);
  } catch (error) {
    console.log(error, "ERROR_MESSAGES");
    return new NextResponse("Internal server error", { status: 500 });
  }
}
