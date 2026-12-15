// Turns the API's raw error strings into copy a person can act on.

export type AuthErrorField = "email" | "password" | "name" | "form";

export interface FriendlyError {
  field: AuthErrorField;
  message: string;
  /** Offer a link to the sign-in page next to the message. */
  suggestSignIn?: boolean;
}

export const GENERIC_ERROR = "Something went wrong on our side. Try again.";

export const toFriendlyAuthError = (raw?: string | null): FriendlyError => {
  const text = (raw || "").toLowerCase();

  if (text.includes("invalid credentials") || text.includes("credentialssignin"))
    return { field: "form", message: "That email and password don't match." };

  if (text.includes("already been taken"))
    return {
      field: "email",
      message: "That email already has an account.",
      suggestSignIn: true,
    };

  if (text.includes("missing information"))
    return { field: "form", message: "Fill in every field to continue." };

  return { field: "form", message: GENERIC_ERROR };
};
