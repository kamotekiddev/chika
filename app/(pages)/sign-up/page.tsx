"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";

import Input from "@/components/Input";
import AuthShell from "@/components/auth/AuthShell";
import OAuthButtons from "@/components/auth/OAuthButtons";
import FormAlert from "@/components/auth/FormAlert";
import { toFriendlyAuthError } from "@/libs/authErrors";

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
}

export default function SignUp() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [emailTaken, setEmailTaken] = useState(false);
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");
    setEmailTaken(false);

    const errors: FieldErrors = {};
    if (!name.trim()) errors.name = "Enter your name.";
    if (!email.trim()) errors.email = "Enter your email.";
    if (!password) errors.password = "Choose a password.";
    setFieldErrors(errors);
    if (errors.name || errors.email || errors.password) return;

    setSubmitting(true);
    try {
      await axios.post("/api/register", { email, name, password });
      router.replace("/");
    } catch (error) {
      const raw =
        error instanceof AxiosError ? (error.response?.data as string) : undefined;
      const friendly = toFriendlyAuthError(raw);
      if (friendly.field === "email") {
        setEmailTaken(!!friendly.suggestSignIn);
        setFieldErrors({ email: friendly.message });
      } else {
        setFormError(friendly.message);
      }
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      tagline="Join the merienda table."
      subline="Make an account to start catching up with your people."
    >
      <h1 className="font-display text-[26px] font-extrabold tracking-[-0.01em]">
        Create your account
      </h1>
      <OAuthButtons disabled={submitting} onError={setFormError} />
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="Name"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={fieldErrors.name}
          disabled={submitting}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={
            fieldErrors.email &&
            (emailTaken ? (
              <>
                {fieldErrors.email}{" "}
                <Link href="/" className="font-bold underline underline-offset-2">
                  Sign in instead
                </Link>
              </>
            ) : (
              fieldErrors.email
            ))
          }
          disabled={submitting}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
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
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="text-center text-sm text-ink-muted">
        Already have one?{" "}
        <Link href="/" className="font-bold text-ube hover:text-ube-dark">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
