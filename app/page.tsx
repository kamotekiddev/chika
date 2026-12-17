"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

import Input from "@/components/Input";
import AuthShell from "@/components/auth/AuthShell";
import OAuthButtons from "@/components/auth/OAuthButtons";
import FormAlert from "@/components/auth/FormAlert";
import { toFriendlyAuthError } from "@/libs/authErrors";

interface FieldErrors {
  email?: string;
  password?: string;
}

export default function SignIn() {
  const router = useRouter();
  const { status } = useSession();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (status === "authenticated") router.push("/chats");
  }, [status, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    const errors: FieldErrors = {};
    if (!email.trim()) errors.email = "Enter your email.";
    if (!password) errors.password = "Enter your password.";
    setFieldErrors(errors);
    if (errors.email || errors.password) return;

    setSubmitting(true);
    try {
      const response = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl: "/chats",
      });

      if (!response?.ok || response?.error) {
        setFormError(toFriendlyAuthError(response?.error).message);
        setSubmitting(false);
        return;
      }

      router.replace(response.url || "/chats");
    } catch {
      setFormError(toFriendlyAuthError().message);
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      tagline="Merienda's ready. Ano'ng chika?"
      subline="Catch up with your people, live."
      points={[
        "Chat one-to-one or in groups, in real time.",
        "See who's online and who has read your message.",
        "Sign in with GitHub or Google, or use your email.",
      ]}
    >
      <h1 className="font-display text-[26px] font-extrabold tracking-[-0.01em]">
        Sign in
      </h1>
      <OAuthButtons disabled={submitting} onError={setFormError} />
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          disabled={submitting}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          disabled={submitting}
        />
        {formError && <FormAlert>{formError}</FormAlert>}
        <button
          type="submit"
          disabled={submitting}
          className="mt-1 h-[52px] rounded-full bg-kamote text-base font-bold text-white transition-colors hover:bg-kamote-dark disabled:cursor-default disabled:opacity-70"
        >
          {submitting ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="text-center text-sm text-ink-muted">
        New here?{" "}
        <Link href="/sign-up" className="font-bold text-ube hover:text-ube-dark">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
