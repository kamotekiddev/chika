import { InputHTMLAttributes, ReactNode } from "react";
import { FiAlertCircle } from "react-icons/fi";
import { twMerge } from "tailwind-merge";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** Shown under the field in the danger colour; also marks the field invalid. */
  error?: ReactNode;
}

const Input = ({ label, name, id, error, className, ...props }: Props) => {
  const inputId = id || name;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-ink">
          {label}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        aria-invalid={!!error || undefined}
        aria-describedby={errorId}
        className={twMerge(
          "h-12 w-full rounded-full border border-lilac-400 bg-white px-[18px] text-[15px] text-ink transition-colors focus:border-2 focus:border-ube focus:px-[17px] focus:ring-0 disabled:opacity-60",
          !!error && "border-2 border-danger px-[17px] focus:border-danger",
          className
        )}
        {...props}
      />
      {error && (
        <p
          id={errorId}
          className="flex items-start gap-1.5 text-[13px] font-medium text-danger"
        >
          <FiAlertCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

export default Input;
