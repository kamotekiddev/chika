/// <reference types="react/next" />
import { cache } from "react";
import getSession from "./getSession";
import prisma from "./prismadb";
import { publicUserSelect } from "./publicUser";

// cache(): the sidebar, the chat list, the open chat and its messages all
// ask for the current user; within one server request they now share a
// single database lookup instead of making one each.
const getCurrentUser = cache(async () => {
  try {
    const session = await getSession();
    if (!session?.user?.email) return null;

    const currentUser = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: publicUserSelect,
    });

    if (!currentUser) return null;
    return currentUser;
  } catch (error) {}
  return null;
});

export default getCurrentUser;
