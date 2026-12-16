import getCurrentUser from "@/libs/getCurrentUser";
import client from "@/libs/prismadb";
import { triggerAll } from "@/libs/publicUser";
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

    const existingConversation = await client.conversation.findUnique({
      where: {
        id: conversationId,
      },
      include: {
        users: true,
      },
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
      existingConversation.users
        .filter((user) => user.email)
        .map((user) => [
          user.email!,
          "conversation:remove",
          { id: existingConversation.id },
        ])
    );

    return NextResponse.json(deletedConversation);
  } catch (error) {
    return new NextResponse("Internal server error", { status: 500 });
  }
}
