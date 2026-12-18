"use client";

import axios from "axios";
import { useEffect, useMemo, useRef, useState } from "react";
import { Conversation, Message } from "@prisma/client";
import type { PublicUser } from "@/libs/publicUser";

import { conversationChannel, pusherClient } from "@/libs/pusher";
import { getMealDivider, getMealKey } from "@/libs/mealtime";
import { mergeMessage } from "@/libs/unread";
import { getFirstName } from "@/libs/avatar";
import useNow from "@/hooks/useNow";
import { KamoteMark } from "@/components/Logo";
import MessageGroup from "./MessageGroup";
import TypingBox from "./TypingBox";

export interface FullMessage extends Message {
  sender: PublicUser;
  seenByUsers: PublicUser[];
}

interface Props {
  initialMessages: FullMessage[];
  conversation: Conversation & { users: PublicUser[] };
  user: PublicUser;
}

type Block =
  | { type: "divider"; key: string; at: Date }
  | {
      type: "group";
      key: string;
      sender: PublicUser;
      isOwn: boolean;
      messages: FullMessage[];
    };

// A new run starts when the sender changes, a divider comes in, or the
// sender pauses for more than 10 minutes.
const RUN_GAP_MS = 10 * 60 * 1000;

const toBlocks = (messages: FullMessage[], userId: string) => {
  const blocks: Block[] = [];
  let mealKey = "";
  let lastAt = 0;

  messages.forEach((message) => {
    const at = message.createdAt ? new Date(message.createdAt) : new Date();
    const key = getMealKey(at);
    if (key !== mealKey) {
      blocks.push({ type: "divider", key: `divider-${key}`, at });
      mealKey = key;
    }

    const previous = blocks[blocks.length - 1];
    if (
      previous?.type === "group" &&
      previous.sender?.id === message.senderId &&
      at.getTime() - lastAt <= RUN_GAP_MS
    ) {
      previous.messages.push(message);
    } else {
      blocks.push({
        type: "group",
        key: `group-${message.id}`,
        sender: message.sender,
        isOwn: message.senderId === userId,
        messages: [message],
      });
    }
    lastAt = at.getTime();
  });

  return blocks;
};

const Messages = ({ initialMessages, conversation, user }: Props) => {
  const conversationId = conversation.id;
  const [textMessage, setTextMessage] = useState("");
  const [messages, setMessages] = useState<FullMessage[]>(initialMessages);
  const [sendFailed, setSendFailed] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const now = useNow();
  const ready = now !== null;
  // Announce new messages to screen readers, but not the history that
  // appears when the chat first opens: the list turns into a live region
  // only after that history is on screen.
  const listRef = useRef<HTMLDivElement>(null);
  const hasMessages = messages.length > 0;
  useEffect(() => {
    if (!ready) return;
    listRef.current?.setAttribute("aria-live", "polite");
    listRef.current?.setAttribute("aria-relevant", "additions");
  }, [ready, hasMessages]);

  const others = conversation.users.filter((member) => member.id !== user.id);
  const chatName = conversation.name || others[0]?.name || "this chat";
  const placeholder = conversation.isGroup
    ? `Message ${chatName}`
    : `Message ${getFirstName(others[0]?.name)}`;

  useEffect(() => {
    axios.post(`/api/conversations/${conversationId}/seen`).catch(() => {});
  }, [conversationId]);

  useEffect(() => {
    pusherClient.subscribe(conversationChannel(conversationId));

    const messageHandler = (incomingMessage: FullMessage) => {
      axios.post(`/api/conversations/${conversationId}/seen`).catch(() => {});
      setTimeout(() => {
        setMessages((current) => {
          if (current.some((message) => message.id === incomingMessage.id))
            return current;
          return [...current, incomingMessage];
        });
      }, 2000);
    };

    const updateMessageHandler = (newMessage: FullMessage) =>
      setMessages((current) =>
        current.map((currentMessage) =>
          currentMessage.id === newMessage.id
            ? mergeMessage(currentMessage, newMessage)
            : currentMessage
        )
      );

    pusherClient.bind("messages:new", messageHandler);
    pusherClient.bind("message:update", updateMessageHandler);

    return () => {
      pusherClient.unsubscribe(conversationChannel(conversationId));
      pusherClient.unbind("messages:new", messageHandler);
      pusherClient.unbind("message:update", updateMessageHandler);
    };
  }, [conversationId, user.id]);

  // Keep the newest message in view.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length, ready]);

  const handleSendMessage = async (text: string) => {
    const id = `pending-${Date.now()}`;
    setTextMessage("");
    setSendFailed(false);

    setMessages((current) => [
      ...current,
      {
        id,
        body: text,
        sender: user,
        senderId: user.id,
        conversationId,
        seenByUsers: [],
      } as unknown as FullMessage,
    ]);

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        body: JSON.stringify({ message: text, conversationId }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      // If Pusher already delivered the saved message, drop the pending copy.
      setMessages((current) =>
        current.some((message) => message.id === data.id)
          ? current.filter((message) => message.id !== id)
          : current.map((message) => (message.id === id ? data : message))
      );
    } catch {
      // Take the message back out and return the text to the composer.
      setMessages((current) => current.filter((message) => message.id !== id));
      setTextMessage((current) => current || text);
      setSendFailed(true);
    }
  };

  const blocks = useMemo(
    () => (ready ? toBlocks(messages, user.id) : []),
    [messages, user.id, ready]
  );

  // "Seen by" goes under your own last message, when it is the newest one.
  const lastMessage = messages[messages.length - 1];
  const seenBy =
    lastMessage?.senderId === user.id
      ? (lastMessage.seenByUsers || []).filter(
          (member) => member.id !== user.id
        )
      : [];

  return (
    <div className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto]">
      {!messages.length ? (
        <div className="flex flex-col items-center justify-center gap-3.5 p-8 text-center">
          <span
            aria-hidden="true"
            className="relative grid h-[120px] w-[120px] place-items-center rounded-full bg-lilac-200"
          >
            <KamoteMark className="h-[74px] w-11" />
            <span className="absolute right-1.5 top-2.5 h-[30px] w-[30px] rounded-xl rounded-bl bg-ube" />
          </span>
          <h2 className="font-display text-[28px] font-extrabold tracking-[-0.02em] text-ube">
            Walang chika pa
          </h2>
          <p className="max-w-[260px] text-base leading-relaxed text-ink-muted">
            No chika yet.{" "}
            {conversation.isGroup
              ? "Say hi: your first message starts the conversation."
              : `Say hi to ${getFirstName(
                  others[0]?.name
                )}: your first message starts the conversation.`}
          </p>
        </div>
      ) : (
        <div
          className="flex flex-col gap-3 overflow-y-auto px-3.5 py-4 text-[15px] leading-[1.4] lg:px-6"
          ref={listRef}
        >
          {blocks.map((block) => {
            if (block.type === "divider") {
              const divider = getMealDivider(block.at, now ?? undefined);
              return (
                <div
                  key={block.key}
                  role="separator"
                  aria-label={`${divider.name}, ${divider.description}`}
                  className="mt-1 flex items-baseline gap-2 first:mt-0"
                >
                  <span className="font-display text-[17px] font-extrabold text-ube">
                    {divider.name}
                  </span>
                  <span className="text-xs text-ink-faint">
                    {divider.description}
                  </span>
                  <span className="h-px flex-1 self-center bg-lilac-300" />
                </div>
              );
            }
            const isLastGroup = block.messages.includes(lastMessage);
            return (
              <MessageGroup
                key={block.key}
                messages={block.messages}
                sender={block.sender}
                isOwn={block.isOwn}
                showName={conversation.isGroup ?? false}
                seenBy={isLastGroup ? seenBy : []}
              />
            );
          })}
          <div ref={bottomRef} />
        </div>
      )}
      <div>
        {sendFailed && (
          <p
            role="alert"
            className="border-t border-lilac-300 bg-danger/10 px-4 py-2 text-[13px] font-medium text-danger lg:px-6"
          >
            Couldn&apos;t send that. Check your connection and try again.
          </p>
        )}
        <TypingBox
          key={conversationId}
          value={textMessage}
          placeholder={placeholder}
          onChange={setTextMessage}
          onSentMessage={handleSendMessage}
        />
      </div>
    </div>
  );
};

export default Messages;
