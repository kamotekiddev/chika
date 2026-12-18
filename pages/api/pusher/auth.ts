import { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";

import client from "@/libs/prismadb";
import { parseChannel } from "@/libs/pusher";
import { pusherServer } from "@/libs/pusher-server";
import { authOptions } from "@/libs/authOptions";

const PRESENCE_CHANNEL = "presence-messenger";

/**
 * Pusher calls this before a browser joins a private or presence channel.
 * Everyone signed in may join presence; a user channel only by its user;
 * a conversation channel only by the chat's members.
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.email) {
    res.status(401).end();
    return;
  }

  const socketId = req.body?.socket_id;
  const channel = req.body?.channel_name;
  if (typeof socketId !== "string" || typeof channel !== "string") {
    res.status(400).end();
    return;
  }

  if (channel === PRESENCE_CHANNEL) {
    res.send(
      pusherServer.authorizeChannel(socketId, channel, {
        user_id: session.user.email,
      })
    );
    return;
  }

  const target = parseChannel(channel);
  if (!target) {
    res.status(403).end();
    return;
  }

  const user = await client.user.findUnique({
    where: { email: session.user.email },
    select: { id: true },
  });
  if (!user) {
    res.status(403).end();
    return;
  }

  const allowed =
    target.kind === "user"
      ? target.id === user.id
      : !!(await client.conversation.findFirst({
          where: { id: target.id, userIds: { has: user.id } },
          select: { id: true },
        }));
  if (!allowed) {
    res.status(403).end();
    return;
  }

  res.send(pusherServer.authorizeChannel(socketId, channel));
}
