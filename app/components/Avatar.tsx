"use client";

import Image from "next/image";
import type { PublicUser } from "@/libs/publicUser";
import { twMerge } from "tailwind-merge";

import useActiveUserList from "@/hooks/useActiveUserList";
import { getAvatarTone, getInitials } from "@/libs/avatar";

type Size = "xs" | "sm" | "md" | "lg";

const SIZES: Record<
  Size,
  { box: string; text: string; dot: string; px: number }
> = {
  xs: { box: "h-[18px] w-[18px]", text: "text-[8px]", dot: "h-2 w-2", px: 18 },
  sm: { box: "h-8 w-8", text: "text-xs", dot: "h-2.5 w-2.5", px: 32 },
  md: { box: "h-10 w-10", text: "text-sm", dot: "h-[11px] w-[11px]", px: 40 },
  lg: { box: "h-12 w-12", text: "text-[15px]", dot: "h-3 w-3", px: 48 },
};

interface Props {
  user?: Pick<PublicUser, "id" | "name" | "email" | "image"> | null;
  size?: Size;
  /** Show the green dot while this person is online. */
  showStatus?: boolean;
  /** Colour of the ring around the online dot (the surface behind it). */
  ringClassName?: string;
  className?: string;
  /** Overrides the initials' text size, for avatars drawn smaller than their size. */
  textClassName?: string;
}

const Avatar = ({
  user,
  size = "md",
  showStatus = true,
  ringClassName = "ring-lilac-50",
  className,
  textClassName,
}: Props) => {
  const { members } = useActiveUserList();
  const isActive = !!user?.email && members.includes(user.email);
  const tone = getAvatarTone(user?.id);
  const s = SIZES[size];

  return (
    <span
      className={twMerge(
        "relative inline-grid shrink-0 select-none",
        s.box,
        className
      )}
    >
      {user?.image ? (
        <Image
          src={user.image}
          width={s.px}
          height={s.px}
          alt=""
          className="h-full w-full rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className={twMerge(
            "grid h-full w-full place-items-center rounded-full font-bold",
            s.text,
            textClassName
          )}
          style={{ background: tone.bg, color: tone.fg }}
        >
          {getInitials(user?.name, user?.email)}
        </span>
      )}
      {showStatus && isActive && (
        <span
          className={twMerge(
            "absolute bottom-0 right-0 rounded-full bg-pandan-bright ring-2",
            s.dot,
            ringClassName
          )}
        >
          <span className="sr-only">Online</span>
        </span>
      )}
    </span>
  );
};

export default Avatar;
