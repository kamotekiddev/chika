import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { Members } from "pusher-js";
import { pusherClient } from "@/libs/pusher";

import useActiveUserList from "./useActiveUserList";

const PRESENCE_CHANNEL = "presence-messenger";

/**
 * Keeps the list of who is online in step with Pusher's presence channel.
 *
 * Joining needs a session (/api/pusher/auth refuses anyone signed out), so
 * it waits for one. Signing in moves to Chats without reloading the page,
 * so this joins as soon as the session appears, not only on page load.
 */
const useActiveChannel = () => {
  const { status } = useSession();
  const { set, add, remove } = useActiveUserList();
  const signedIn = status === "authenticated";

  useEffect(() => {
    if (!signedIn) return;

    const channel = pusherClient.subscribe(PRESENCE_CHANNEL);

    channel.bind("pusher:subscription_succeeded", (members: Members) => {
      const initialMembers: string[] = [];
      members.each((member: Record<string, any>) =>
        initialMembers.push(member.id)
      );
      set(initialMembers);
    });

    channel.bind("pusher:member_added", (member: Record<string, any>) => {
      add(member.id);
    });

    channel.bind("pusher:member_removed", (member: Record<string, any>) => {
      remove(member.id);
    });

    return () => {
      channel.unbind_all();
      pusherClient.unsubscribe(PRESENCE_CHANNEL);
      set([]);
    };
  }, [signedIn, set, add, remove]);
};

export default useActiveChannel;
