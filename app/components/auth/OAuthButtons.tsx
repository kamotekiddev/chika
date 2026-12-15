"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { ClipLoader } from "react-spinners";

type Provider = "github" | "google";

interface Props {
  disabled?: boolean;
  onError?: (message: string) => void;
}

const PROVIDERS: { id: Provider; label: string; Icon: typeof FaGithub }[] = [
  { id: "github", label: "GitHub", Icon: FaGithub },
  { id: "google", label: "Google", Icon: FaGoogle },
];

const OAuthButtons = ({ disabled, onError }: Props) => {
  const [pending, setPending] = useState<Provider | null>(null);

  const handleClick = (provider: Provider) => {
    setPending(provider);
    signIn(provider, { callbackUrl: "/chats" }).catch(() => {
      setPending(null);
      onError?.("Couldn't reach that sign-in service. Try again.");
    });
  };

  return (
    <>
      <div className="flex gap-3">
        {PROVIDERS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleClick(id)}
            disabled={disabled || !!pending}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-lilac-400 bg-white text-[15px] font-semibold text-ink transition-colors hover:border-ube hover:bg-lilac-100 disabled:cursor-default disabled:opacity-60"
          >
            {pending === id ? (
              <ClipLoader size={16} color="#4A1F73" />
            ) : (
              <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
            )}
            {label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3 text-[13px] text-ink-faint">
        <span className="h-px flex-1 bg-lilac-300" />
        or with email
        <span className="h-px flex-1 bg-lilac-300" />
      </div>
    </>
  );
};

export default OAuthButtons;
