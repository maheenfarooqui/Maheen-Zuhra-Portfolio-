import { site } from "@/lib/constants/site";

/**
 * Person/ProfilePage JSON-LD, rendered once in the root layout.
 * Helps search engines understand this is a person's professional
 * site rather than a generic business page.
 */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: site.email,
    jobTitle: "Full-Stack Developer",
    sameAs: [site.github, site.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
