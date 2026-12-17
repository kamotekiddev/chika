import type { PublicUser } from "@/libs/publicUser";
import { twMerge } from "tailwind-merge";
import Avatar from "@/components/Avatar";

interface Props {
  users: PublicUser[];
  size?: "sm" | "md" | "lg";
  /** Colour of the surface behind, used for the ring between the two avatars. */
  ringClassName?: string;
}

const BOX = { sm: "h-10 w-10", md: "h-11 w-11", lg: "h-12 w-12" };
const ITEM = {
  sm: "h-[26px] w-[26px]",
  md: "h-7 w-7",
  lg: "h-[30px] w-[30px]",
};

/** Two member avatars, stacked on the diagonal, for a group chat. */
const AvatarGroup = ({
  users,
  size = "lg",
  ringClassName = "ring-lilac-50",
}: Props) => {
  const [first, second] = users;

  return (
    <span
      aria-hidden="true"
      className={twMerge("relative shrink-0", BOX[size])}
    >
      <span
        className={twMerge(
          "absolute left-0 top-0 rounded-full ring-2",
          ringClassName
        )}
      >
        <Avatar
          user={first}
          size="sm"
          showStatus={false}
          className={ITEM[size]}
          textClassName="text-[10px]"
        />
      </span>
      {second && (
        <span
          className={twMerge(
            "absolute bottom-0 right-0 rounded-full ring-2",
            ringClassName
          )}
        >
          <Avatar
            user={second}
            size="sm"
            showStatus={false}
            className={ITEM[size]}
            textClassName="text-[10px]"
          />
        </span>
      )}
    </span>
  );
};

export default AvatarGroup;
