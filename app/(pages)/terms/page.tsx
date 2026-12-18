import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

const TermsPage = () => (
  <LegalPage title="Terms of Service" updated="December 18, 2026">
    <p>
      By using Chika (chika.kamote.dev) you agree to these terms. Chika is a
      small portfolio project, provided as is.
    </p>

    <h2>Using Chika</h2>
    <ul>
      <li>Keep your login to yourself and tell us if it is misused.</li>
      <li>
        Don&apos;t use Chika to harass people, send spam, share anything
        illegal, or try to break or overload the service.
      </li>
      <li>
        You are responsible for what you send. We may remove content or
        accounts that break these rules.
      </li>
    </ul>

    <h2>No guarantees</h2>
    <p>
      Chika is provided without warranties. It may change, go down or be shut
      off at any time, and messages may be lost. Don&apos;t use it for anything
      sensitive or important.
    </p>

    <h2>Your data</h2>
    <p>
      How we handle your information is described in the{" "}
      <a className="underline" href="/privacy">
        Privacy Policy
      </a>
      .
    </p>

    <h2>Changes</h2>
    <p>
      We may update these terms. Continuing to use Chika after a change means
      you accept it.
    </p>
  </LegalPage>
);

export default TermsPage;
