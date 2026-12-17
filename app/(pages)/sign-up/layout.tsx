import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create account",
  description: "Join Chika and catch up with your people, live.",
  alternates: { canonical: "/sign-up" },
  openGraph: { url: "/sign-up", title: "Create account · Chika" },
};

const SignUpLayout = ({ children }: { children: React.ReactNode }) => children;

export default SignUpLayout;
