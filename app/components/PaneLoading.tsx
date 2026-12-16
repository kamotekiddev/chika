"use client";
import { ClipLoader } from "react-spinners";
import { twMerge } from "tailwind-merge";

import useConversation from "@/hooks/useConversation";

/**
 * Shown in the right-hand pane while a chat or page loads, so the list and
 * nav stay usable instead of the whole app blurring. On phones it only
 * shows when a chat is opening, since the list fills the screen otherwise.
 */
const PaneLoading = () => {
  const { isOpen } = useConversation();

  return (
    <div
      role="status"
      className={twMerge(
        "h-full place-items-center bg-lilac-50",
        isOpen ? "grid" : "hidden lg:grid"
      )}
    >
      <ClipLoader size={28} color="#4A1F73" />
      <span className="sr-only">Loading</span>
    </div>
  );
};

export default PaneLoading;
