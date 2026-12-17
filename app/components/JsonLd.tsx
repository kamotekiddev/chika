import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/libs/site";

const data = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: "SocialNetworkingApplication",
  operatingSystem: "Any",
  inLanguage: "en",
};

/** Tells search engines what Chika is. Static, so safe to inline. */
const JsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);

export default JsonLd;
