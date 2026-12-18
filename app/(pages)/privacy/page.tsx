import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

const PrivacyPage = () => (
  <LegalPage title="Privacy Policy" updated="December 18, 2026">
    <p>
      Chika (chika.kamote.dev) is a small chat app built by its developer as a
      portfolio project. This page explains what it stores about you and why.
    </p>

    <h2>What we collect</h2>
    <ul>
      <li>
        <strong>Account details:</strong> your name, email address and profile
        photo. If you sign in with Google, we receive these from Google (the
        openid, email and profile scopes). If you sign up with email, we store
        your email and a hashed (never plain-text) password.
      </li>
      <li>
        <strong>Your chats:</strong> the conversations you take part in, the
        messages and images you send, and whether a message has been seen.
      </li>
      <li>
        <strong>Online status:</strong> whether you are online, so your
        contacts can see it.
      </li>
    </ul>

    <h2>How we use it</h2>
    <p>
      Only to run the app: to sign you in, show your profile to other users,
      deliver and display messages in real time, and show who has read them. We
      do not sell your data, show ads, or use it for anything else.
    </p>

    <h2>Google user data</h2>
    <p>
      Chika uses your Google name, email and profile photo only to create and
      sign in to your Chika account. We don&apos;t request any other Google
      data, and we don&apos;t share it with anyone except the services below
      that run the app. Chika&apos;s use of information received from Google
      follows the{" "}
      <a
        className="underline"
        href="https://developers.google.com/terms/api-services-user-data-policy"
      >
        Google API Services User Data Policy
      </a>
      , including its Limited Use requirements.
    </p>

    <h2>Who else handles it</h2>
    <ul>
      <li>Vercel hosts the app.</li>
      <li>Neon stores the database.</li>
      <li>Pusher delivers real-time message events.</li>
      <li>Google handles Google sign-in.</li>
    </ul>

    <h2>Keeping and deleting your data</h2>
    <p>
      We keep your account and messages until you ask us to delete them. To
      have your account and data deleted, contact the developer through{" "}
      <a className="underline" href="https://www.kamote.dev">
        kamote.dev
      </a>
      . You can also revoke Chika&apos;s access to your Google account at any
      time from your Google account&apos;s security settings.
    </p>

    <h2>Changes</h2>
    <p>
      If this policy changes, the date above will change with it.
    </p>
  </LegalPage>
);

export default PrivacyPage;
