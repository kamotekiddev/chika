"use client";

import { FormEvent } from "react";
import { FiSend } from "react-icons/fi";

interface Props {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onSentMessage: (text: string) => void;
}

const TypingBox = ({ value, placeholder, onChange, onSentMessage }: Props) => {
  const canSend = value.trim().length > 0;

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (canSend) onSentMessage(value.trim());
  };

  return (
    <form
      onSubmit={handleSend}
      className="flex gap-2 border-t border-lilac-300 bg-white px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 lg:px-6 lg:pb-5"
    >
      <label className="flex flex-1">
        <span className="sr-only">Message</span>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          type="text"
          autoComplete="off"
          placeholder={placeholder}
          className="h-12 min-w-0 flex-1 rounded-full border border-lilac-400 bg-lilac-50 px-[18px] text-[15px] text-ink transition-colors focus:border-2 focus:border-ube focus:bg-white focus:px-[17px] focus:ring-0"
        />
      </label>
      <button
        type="submit"
        aria-label="Send"
        disabled={!canSend}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ube text-white transition-colors hover:bg-ube-light disabled:cursor-default disabled:bg-lilac-300 disabled:text-[#8A7E94]"
      >
        <FiSend aria-hidden="true" className="h-5 w-5" />
      </button>
    </form>
  );
};

export default TypingBox;
