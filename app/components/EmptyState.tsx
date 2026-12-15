import { ReactNode } from "react";
import { KamoteMark } from "./Logo";

interface Props {
  title?: string;
  message?: string;
  /** Optional button or link under the message. */
  action?: ReactNode;
}

/** The empty right-hand pane: a kamote with two chat bubbles around it. */
const EmptyState = ({
  title = "Sino'ng kachika mo?",
  message = "Who are you catching up with? Pick someone from the list to open your chat with them, or start a new one.",
  action,
}: Props) => {
  return (
    <main className="flex h-full flex-col items-center justify-center gap-4 bg-lilac-50 px-8 py-12 text-center">
      <span
        aria-hidden="true"
        className="relative grid h-[168px] w-[168px] place-items-center rounded-full bg-lilac-200"
      >
        <KamoteMark className="h-[104px] w-[60px]" />
        <span className="absolute right-2 top-4 h-10 w-11 rounded-2xl rounded-bl-[5px] bg-ube" />
        <span className="absolute bottom-[26px] left-2.5 h-[30px] w-[34px] rounded-[14px] rounded-br-[5px] bg-pandan" />
      </span>
      <h2 className="font-display text-[34px] font-extrabold tracking-[-0.02em] text-ube">
        {title}
      </h2>
      <p className="max-w-[380px] text-[17px] leading-normal text-ink-muted">
        {message}
      </p>
      {action}
    </main>
  );
};

export default EmptyState;
