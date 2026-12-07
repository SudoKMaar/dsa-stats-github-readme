import { Metadata } from "next";
import { pageMetadata, siteUrl } from "@/lib/site";
import { usageSteps } from "@/lib/usage-steps";

const title = "Usage Guide: Add DSA Stats to Your GitHub README";
const description =
  "Step-by-step guide to adding the DSA Tracker stats card to your GitHub profile README and refreshing it with a GitHub Actions workflow.";

export const metadata: Metadata = pageMetadata({
  path: "/usage",
  title,
  description,
});

const { username, workflow, version } = usageSteps;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${siteUrl}/usage#howto`,
  name: title,
  description,
  url: `${siteUrl}/usage`,
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: username.name,
      text: username.text,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: workflow.name,
      text: workflow.text,
      itemListElement: workflow.directions.map((direction, index) => ({
        "@type": "HowToDirection",
        position: index + 1,
        name: direction.name,
        text: direction.afterCode
          ? `${direction.text} ${direction.afterCode}`
          : direction.text,
      })),
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: version.name,
      text: version.text,
      itemListElement: [version.fixed, version.variable].map(
        (direction, index) => ({
          "@type": "HowToDirection",
          position: index + 1,
          name: direction.name,
          text: direction.text,
        }),
      ),
    },
  ],
};

export default function UsageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
