import { User } from "@prisma/client";

/**
 * The user fields that may leave the server. Use it as a Prisma `select`
 * for every user that is sent to a browser or over Pusher, so the password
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

/** A user as the browser sees it. */
export type PublicUser = Omit<User, "hashedPassword">;
