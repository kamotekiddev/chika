import PusherServer from "pusher";
import PusherClient from "pusher-js";

const cluster = process.env.NEXT_PUBLIC_PUSHER_CLUSTER || "ap1";

export const pusherServer = new PusherServer({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster,
  useTLS: true,
});

export const pusherClient = new PusherClient(
  process.env.NEXT_PUBLIC_PUSHER_KEY!,
  {
    cluster,
    channelAuthorization: {
      endpoint: "/api/pusher/auth",
      transport: "ajax",
    },
  }
);

// Live updates go over private channels: Pusher asks /api/pusher/auth
// before letting a browser subscribe, and that route only allows the user
// themselves, or a chat's members.
const USER_PREFIX = "private-user-";
const CONVERSATION_PREFIX = "private-conversation-";

export const userChannel = (userId: string) => `${USER_PREFIX}${userId}`;
export const conversationChannel = (conversationId: string) =>
  `${CONVERSATION_PREFIX}${conversationId}`;

/** Which user's or chat's channel a name is, if it is one of ours. */
export const parseChannel = (channel: string) => {
  if (channel.startsWith(USER_PREFIX))
    return { kind: "user" as const, id: channel.slice(USER_PREFIX.length) };
  if (channel.startsWith(CONVERSATION_PREFIX))
    return {
      kind: "conversation" as const,
      id: channel.slice(CONVERSATION_PREFIX.length),
    };
  return null;
};

type TriggerArgs = Parameters<typeof pusherServer.trigger>;

/**
 * Sends Pusher events and waits for them, so Vercel can't freeze the
 * function before they go out. A failed event is logged, not thrown: the
 * change it reports is already saved, and failing the request would make
 * the client retry it.
 */
export const triggerAll = async (events: TriggerArgs[]) => {
  const results = await Promise.allSettled(
    events.map((args) => pusherServer.trigger(...args))
  );
  results.forEach((result) => {
    if (result.status === "rejected")
      console.error("Pusher trigger failed", result.reason);
  });
};
