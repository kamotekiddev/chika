import PusherClient from "pusher-js";

import { PUSHER_CLUSTER } from "./pusherCluster";

export const pusherClient = new PusherClient(
  process.env.NEXT_PUBLIC_PUSHER_KEY!,
  {
    cluster: PUSHER_CLUSTER,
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
