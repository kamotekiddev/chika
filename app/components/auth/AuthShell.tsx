import { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";

interface Props {
  /** The orange line under the wordmark. */
  tagline: string;
  /** A plain-English line under the tagline. */
  subline?: string;
  /** Short lines about what the app does, shown on wide screens. */
  points?: string[];
  children: ReactNode;
}

/**
 * Ube panel with the wordmark, and a sheet for the form. On phones the
 * sheet slides up under the panel, and both keep to one centred column
 * so the form never strands at the left on tablets; on wide screens the
 * panel and sheet sit side by side.
 */
const AuthShell = ({ tagline, subline, points, children }: Props) => {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-ube lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="mx-auto flex w-full max-w-[440px] flex-col gap-3 px-7 pb-10 pt-14 lg:mx-0 lg:max-w-none lg:justify-center lg:px-16">
        <Logo className="text-[68px] lg:text-[96px]" />
        <p className="mt-2 font-display text-[22px] font-bold text-kamote-peach lg:text-[28px]">
          {tagline}
        </p>
        {subline && (
          <p className="max-w-sm text-base leading-relaxed text-lilac-soft lg:text-lg">
            {subline}
          </p>
        )}
        {points && points.length > 0 && (
          <ul className="mt-6 hidden max-w-sm flex-col gap-3 lg:flex">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-base leading-snug text-lilac-soft"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2.5 w-1.5 shrink-0 rotate-[35deg] rounded-full bg-kamote-light"
                />
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
      <main className="flex flex-1 flex-col items-center rounded-t-[32px] bg-lilac-50 px-6 py-7 lg:justify-center lg:rounded-none lg:px-12">
        <div className="flex w-full max-w-sm flex-col gap-4">{children}</div>
        <p className="mt-6 text-center text-[13px] text-ink-faint">
          <Link href="/privacy" className="underline underline-offset-2">
            Privacy Policy
          </Link>
          {" · "}
          <Link href="/terms" className="underline underline-offset-2">
            Terms of Service
          </Link>
        </p>
      </main>
    </div>
  );
};

export default AuthShell;
