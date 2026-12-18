import "server-only";
import PusherServer from "pusher";

import { PUSHER_CLUSTER } from "./pusherCluster";

export const pusherServer = new PusherServer({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: PUSHER_CLUSTER,
  useTLS: true,
});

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
