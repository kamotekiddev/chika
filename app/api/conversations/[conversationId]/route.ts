import getCurrentUser from "@/libs/getCurrentUser";
import client from "@/libs/prismadb";
import { triggerAll, userChannel } from "@/libs/pusher";
import { NextResponse } from "next/server";

interface DeleteParams {
  params: { conversationId?: string };
}

export async function DELETE(request: Request, { params }: DeleteParams) {
  try {
    const { conversationId } = params;
    const currentUser = await getCurrentUser();

    if (!currentUser?.id) {
      return NextResponse.json(null);
    }

    // Only a member can delete a chat, and only members hear about it.
    const existingConversation = await client.conversation.findFirst({
      where: { id: conversationId, userIds: { has: currentUser.id } },
      select: { id: true, userIds: true },
    });

    if (!existingConversation) {
      return new NextResponse("Invalid ID", { status: 400 });
    }

    const deletedConversation = await client.conversation.deleteMany({
      where: {
        id: conversationId,
        userIds: {
          hasSome: [currentUser.id],
        },
      },
    });

    // Only the id is needed to drop the chat from each list.
    await triggerAll(
      existingConversation.userIds.map(
        (userId) =>
          [
            userChannel(userId),
            "conversation:remove",
            { id: existingConversation.id },
          ] as [string, string, unknown]
      )
    );

    return NextResponse.json(deletedConversation);
  } catch (error) {
    return new NextResponse("Internal server error", { status: 500 });
  }
}
