import Image from "next/image";
import { format } from "date-fns";
import type { PublicUser } from "@/libs/publicUser";
import { twMerge } from "tailwind-merge";

import { FullMessage } from ".";
import Avatar from "@/components/Avatar";
import { getAvatarTone } from "@/libs/avatar";

interface Props {
  messages: FullMessage[];
  sender: PublicUser;
  isOwn: boolean;
  /** Show the sender's name above the run (group chats, other people). */
  showName: boolean;
  /** People who have seen this run's last message, shown as small avatars. */
  seenBy?: PublicUser[];
}

// Rounded corners for each bubble in a run. The corner nearest the sender
// stays tight (6px) so the run reads as one speaker.
const radius = (isOwn: boolean, index: number, count: number) => {
  const first = index === 0;
  const last = index === count - 1;
  if (isOwn) {
    if (count === 1) return "rounded-[20px] rounded-br-[6px]";
    if (first) return "rounded-[20px] rounded-br-[6px]";
    if (last) return "rounded-[20px] rounded-tr-[6px]";
    return "rounded-[20px] rounded-r-[6px]";
  }
  if (count === 1) return "rounded-[20px] rounded-bl-[6px]";
  if (first) return "rounded-[20px] rounded-bl-[6px]";
  if (last) return "rounded-[20px] rounded-tl-[6px]";
  return "rounded-[20px] rounded-l-[6px]";
};

const MessageGroup = ({
  messages,
  sender,
  isOwn,
  showName,
  seenBy = [],
}: Props) => {
  const last = messages[messages.length - 1];
  const time = last.createdAt ? format(new Date(last.createdAt), "p") : null;
  const tone = getAvatarTone(sender?.id);

  const bubbles = messages.map((message, index) =>
    message.image ? (
      <Image
        key={message.id}
        src={message.image}
        alt="Photo"
        width={240}
        height={240}
        className={twMerge(
          "h-auto max-w-[240px] object-cover",
          radius(isOwn, index, messages.length)
        )}
      />
    ) : (
      <p
        key={message.id}
        className={twMerge(
          "w-fit max-w-full whitespace-pre-wrap wrap-break-word px-3.5 py-[9px]",
          radius(isOwn, index, messages.length),
          isOwn ? "bg-kamote text-white" : "bg-lilac-200 text-ink"
        )}
      >
        {message.body}
      </p>
    )
  );

  if (isOwn) {
    return (
      <div className="flex flex-col items-end gap-[3px] pl-10 lg:pl-24">
        <div className="flex max-w-[min(100%,28rem)] flex-col items-end gap-[3px]">
          {bubbles}
        </div>
        <span className="flex items-center gap-1.5 text-[11px] text-ink-faint">
          {time ?? "Sending…"}
          {seenBy.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              Seen by
              <span
                className="flex"
                title={seenBy.map((user) => user.name).join(", ")}
              >
                {seenBy.slice(0, 3).map((user, i) => (
                  <span
                    key={user.id}
                    className={twMerge(
                      "rounded-full ring-2 ring-lilac-50",
                      i > 0 && "-ml-1"
                    )}
                  >
                    <Avatar user={user} size="xs" showStatus={false} />
                  </span>
                ))}
              </span>
              {seenBy.length > 3 && <span>+{seenBy.length - 3}</span>}
              <span className="sr-only">
                {seenBy.map((user) => user.name).join(", ")}
              </span>
            </>
          )}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-2 pr-10 lg:pr-24">
      <Avatar
        user={sender}
        size="sm"
        showStatus={false}
        className="h-7 w-7"
        textClassName="text-[11px]"
      />
      <div className="flex min-w-0 max-w-[min(100%,28rem)] flex-col items-start gap-[3px]">
        {showName && (
          <span
            className="pl-1 text-xs font-semibold"
            style={{ color: tone.name }}
          >
            {sender?.name}
          </span>
        )}
        {bubbles}
        {time && (
          <span className="pl-1 text-[11px] text-ink-faint">{time}</span>
        )}
      </div>
    </div>
  );
};

export default MessageGroup;
