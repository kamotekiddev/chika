import { useEffect } from "react";
import { Members } from "pusher-js";
import { pusherClient } from "@/libs/pusher";

import useActiveUserList from "./useActiveUserList";

const PRESENCE_CHANNEL = "presence-messenger";

/** Keeps the list of who is online in step with Pusher's presence channel. */
const useActiveChannel = () => {
  const { set, add, remove } = useActiveUserList();

  useEffect(() => {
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
    };
  }, [set, add, remove]);
};

export default useActiveChannel;
