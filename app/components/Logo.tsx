import { twMerge } from "tailwind-merge";

interface MarkProps {
  className?: string;
}

/** The kamote (sweet potato) mark: a tilted orange oval. */
export const KamoteMark = ({ className }: MarkProps) => (
  <span
    aria-hidden="true"
    className={twMerge(
      "inline-block h-6 w-3.5 rotate-[35deg] rounded-full bg-kamote-light",
      className
    )}
  />
);

interface LogoProps {
  className?: string;
  markClassName?: string;
}

/** The "chika" wordmark with its kamote mark. Size it with a text-* class. */
const Logo = ({ className, markClassName }: LogoProps) => (
  <span
    className={twMerge(
      "inline-flex items-center gap-[0.35em] font-display text-3xl font-extrabold leading-none tracking-[-0.03em] text-white",
      className
    )}
  >
    <KamoteMark className={twMerge("h-[0.8em] w-[0.47em]", markClassName)} />
    chika
  </span>
);

export default Logo;
