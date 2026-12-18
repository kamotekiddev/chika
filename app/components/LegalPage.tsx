import { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";

interface Props {
  title: string;
  updated: string;
  children: ReactNode;
}

/** A plain reading page for the privacy policy and terms. */
const LegalPage = ({ title, updated, children }: Props) => (
  <div className="min-h-[100dvh] bg-lilac-50 text-ink">
    <header className="bg-ube px-6 py-8">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between">
        <Link href="/" aria-label="Chika home">
          <Logo className="text-[44px]" />
        </Link>
        <Link href="/" className="text-sm font-semibold text-lilac-soft underline">
          Back to sign in
        </Link>
      </div>
    </header>
    <main className="mx-auto w-full max-w-2xl px-6 py-10">
      <h1 className="font-display text-[30px] font-extrabold tracking-[-0.01em]">
        {title}
      </h1>
      <p className="mt-1 text-sm text-ink-faint">Last updated {updated}</p>
      <div className="mt-6 flex flex-col gap-4 text-[16px] leading-relaxed [&_h2]:mt-4 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1">
        {children}
      </div>
    </main>
  </div>
);

export default LegalPage;
