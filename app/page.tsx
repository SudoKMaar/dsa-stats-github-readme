import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRightIcon } from "lucide-react";
import CodolioForm from "@/components/codolio-form";
import DisplayCard from "@/components/display-card";
import CodeDisplay from "@/components/code-display";
import AnimatedShinyText from "@/components/ui/shiny-text";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { GithubActionMarkdownCode } from "@/lib/github-action-markdown-code";
import {
  faqs,
  pageMetadata,
  repoUrl,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  description: siteDescription,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      alternateName: "DSA Stats",
      url: siteUrl,
    },
    {
      "@type": "WebApplication",
      "@id": `${siteUrl}/#app`,
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      license: "https://www.gnu.org/licenses/gpl-3.0.html",
      sameAs: [repoUrl],
      author: {
        "@type": "Person",
        name: "Abhishek Kumar",
        url: "https://kmaar.vercel.app",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main className="container items-center justify-center mx-auto mt-4 shadow-sm rounded-2xl mb-4 pb-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="text-center transition-all ease-in group">
        <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
          <span>✨ Showcase your DSA Skills on your GitHub</span>
          <ArrowRightIcon className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
        </AnimatedShinyText>
        <h1>
          <span className="sr-only">
            DSA Stats: a coding stats card for your GitHub README
          </span>
          <span aria-hidden="true" className="block">
            <TextHoverEffect text="DSA STATS" />
          </span>
        </h1>
      </div>

      <div className="items-center justify-center w-full px-2 mx-auto">
        <CodolioForm />
      </div>
      <div className="items-center justify-center w-full px-2 mx-auto">
        <DisplayCard />
      </div>
      <div className="items-center justify-center w-full px-2 mx-auto mt-2 sm:container">
        <CodeDisplay
          fileName="GitHub Actions Workflow (YAML)"
          language="yaml"
          code={GithubActionMarkdownCode}
          name="dsaStats"
          extension="yml"
        />
      </div>
      <section
        aria-labelledby="about-dsa-tracker"
        className="w-full px-2 mx-auto mt-12 sm:container"
      >
        <h2
          id="about-dsa-tracker"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          About <span className="text-brand">DSA Tracker</span>
        </h2>
        <div className="grid mt-6 gap-x-12 gap-y-6 md:grid-cols-2">
          {faqs.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="font-semibold">{question}</h3>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                {answer}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Step-by-step setup is in the{" "}
          <Link
            href="/usage"
            className="underline underline-offset-2 hover:text-brand"
          >
            usage guide
          </Link>
          . The source code is on{" "}
          <Link
            href={repoUrl}
            className="underline underline-offset-2 hover:text-brand"
          >
            GitHub
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
