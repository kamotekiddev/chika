import { pusherServer } from "./pusher";

/**
 * The user fields that may leave the server. Use it as a Prisma `select`
 * for any user that is sent to a browser or over Pusher, so the password
 * hash never goes with it.
 */
export const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  emailVerified: true,
  image: true,
  createdAt: true,
  updatedAt: true,
} as const;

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
