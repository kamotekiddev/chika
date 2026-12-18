import { NextResponse } from "next/server";

import client from "@/libs/prismadb";
import getSession from "@/libs/getSession";
import { parseChannel } from "@/libs/pusher";
import { pusherServer } from "@/libs/pusher-server";

const PRESENCE_CHANNEL = "presence-messenger";

/**
 * Pusher calls this before a browser joins a private or presence channel.
 * Everyone signed in may join presence; a user channel only by its user;
 * a conversation channel only by the chat's members.
 */
export async function POST(request: Request) {
  const session = await getSession();
  if (!session?.user?.email)
    return new NextResponse(null, { status: 401 });

  // pusher-js posts the socket and channel as a urlencoded form.
  const body = new URLSearchParams(await request.text());
  const socketId = body.get("socket_id");
  const channel = body.get("channel_name");
  if (!socketId || !channel) return new NextResponse(null, { status: 400 });

  if (channel === PRESENCE_CHANNEL)
    return NextResponse.json(
      pusherServer.authorizeChannel(socketId, channel, {
        user_id: session.user.email,
      })
    );

  const target = parseChannel(channel);
  if (!target) return new NextResponse(null, { status: 403 });

  const user = await client.user.findUnique({
    where: { email: session.user.email },
    select: { id: true },
  });
  if (!user) return new NextResponse(null, { status: 403 });

  const allowed =
    target.kind === "user"
      ? target.id === user.id
      : !!(await client.conversation.findFirst({
          where: { id: target.id, userIds: { has: user.id } },
          select: { id: true },
        }));
  if (!allowed) return new NextResponse(null, { status: 403 });

  return NextResponse.json(pusherServer.authorizeChannel(socketId, channel));
}
