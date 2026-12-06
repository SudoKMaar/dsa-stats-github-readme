import { faqs, repoUrl, siteDescription, siteName, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// Plain-text summary for AI assistants, in the llmstxt.org layout.
export function GET() {
  const lines = [
    `# ${siteName}`,
    "",
    `> ${siteDescription}`,
    "",
    ...faqs.flatMap(({ question, answer }) => [
      `### ${question}`,
      "",
      answer,
      "",
    ]),
    "## Pages",
    "",
    `- [Home](${siteUrl}/): enter a Codolio username, pick a theme and copy the card link`,
    `- [Usage guide](${siteUrl}/usage): step-by-step setup with GitHub Actions`,
    `- [About](${siteUrl}/about): what the project is and who made it`,
    `- [Privacy policy](${siteUrl}/privacy-policy)`,
    `- [Contact](${siteUrl}/contact)`,
    "",
    "## Source",
    "",
    `- [GitHub repository](${repoUrl}): source code, GPL-3.0 license`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
