import { ReactNode } from "react";
import { FiAlertCircle } from "react-icons/fi";

const FormAlert = ({ children }: { children: ReactNode }) => (
  <div
    role="alert"
    className="flex items-start gap-2 rounded-2xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger"
  >
    <FiAlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
    <span>{children}</span>
  </div>
);

export default FormAlert;
