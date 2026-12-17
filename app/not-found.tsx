import Link from "next/link";
import type { Metadata } from "next";
import { KamoteMark } from "./components/Logo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const NotFound = () => {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 bg-lilac-50 px-8 py-16 text-center">
      <span
        aria-hidden="true"
        className="relative grid h-[140px] w-[140px] place-items-center rounded-full bg-lilac-200"
      >
        <KamoteMark className="h-[88px] w-[50px] rotate-[-20deg]" />
        <span className="absolute right-1.5 top-3 grid h-10 w-12 place-items-center rounded-2xl rounded-bl-[5px] bg-ube font-display text-lg font-extrabold text-white">
          ?
        </span>
      </span>
      <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-kamote-dark">
        404
      </p>
      <h1 className="font-display text-[34px] font-extrabold tracking-[-0.02em] text-ube">
        Naligaw ka yata
      </h1>
      <p className="max-w-[360px] text-[17px] leading-normal text-ink-muted">
        Looks like you got lost. This page doesn&apos;t exist, or it moved.
      </p>
      <Link
        href="/chats"
        className="mt-2 grid h-12 place-items-center rounded-full bg-kamote px-6 text-[15px] font-bold text-white transition-colors hover:bg-kamote-dark"
      >
        Back to your chats
      </Link>
    </main>
  );
};

export default NotFound;
