import { NextResponse } from "next/server";
import getCurrentUser from "@/libs/getCurrentUser";
import client from "@/libs/prismadb";
import { publicUserSelect } from "@/libs/publicUser";
import { conversationChannel, userChannel } from "@/libs/pusher";
import { triggerAll } from "@/libs/pusher-server";

interface Params {
  params: Promise<{ conversationId: string }>;
}

export async function POST(request: Request, { params }: Params) {
  try {
    const { conversationId } = await params;

    const currentUser = await getCurrentUser();

    if (!currentUser?.id || !currentUser.email)
      return new NextResponse("Unauthorized", { status: 401 });

    // Only a member may mark a chat seen.
    const conversation = await client.conversation.findFirst({
      where: { id: conversationId, userIds: { has: currentUser.id } },
      include: {
        // Only the newest message is marked seen.
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1,
          include: { seenByUsers: { select: publicUserSelect } },
        },
        users: { select: publicUserSelect },
      },
    });

    if (!conversation) return new NextResponse("Not found", { status: 404 });
    const lastMessage = conversation.messages[0];

    if (!lastMessage) return NextResponse.json(conversation);

    const updatedMessage = await client.message.update({
      where: { id: lastMessage.id },
      data: {
        seenByIds: Array.from(
          new Set([...lastMessage.seenByIds, currentUser.id])
        ),
        seenByUsers: { connect: { id: currentUser.id } },
      },
      include: {
        sender: { select: publicUserSelect },
        seenByUsers: { select: publicUserSelect },
      },
    });

    const alreadySeen = lastMessage.seenByIds.includes(currentUser.id);
    await triggerAll([
      [
        userChannel(currentUser.id),
        "conversation:update",
        { id: conversationId, messages: [updatedMessage] },
      ],
      ...(alreadySeen
        ? []
        : [
            [
              conversationChannel(conversationId!),
              "message:update",
              updatedMessage,
            ] as [string, string, unknown],
          ]),
    ]);

    if (alreadySeen) return NextResponse.json(conversation);

    return NextResponse.json(updatedMessage);
  } catch (error) {
    console.log(error, "ERROR_MESSAGES_SEEN");
    return new NextResponse("Internal server error", { status: 500 });
  }
}
