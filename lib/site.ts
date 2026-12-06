import type { Metadata } from "next";

export const siteName = "DSA Tracker";
export const siteTitle =
  "DSA Tracker: Codolio Coding Stats Card for GitHub README";
export const siteDescription =
  "Track your DSA and problem-solving progress on your GitHub README: a free, open-source stats card with questions solved, contests and awards from Codolio.";
export const repoUrl = "https://github.com/SudoKMaar/dsa-stats-github-readme";
// No trailing slash, so `${siteUrl}/usage` never turns into "//usage".
export const siteUrl = (process.env.NEXT_PUBLIC_URL ?? "").replace(/\/+$/, "");

// One list feeds the visible FAQ, the FAQPage JSON-LD and /llms.txt, so the
// three cannot drift apart. Every answer has to stay true to the code.
export const faqs = [
  {
    question: "What is DSA Tracker?",
    answer:
      "DSA Tracker is a free, open-source tool that turns a public Codolio profile into a stats card (an SVG image) for your GitHub profile README. The card shows three numbers: total questions solved, total contests participated and awards.",
  },
  {
    question: "Which coding platforms does it cover?",
    answer:
      "The numbers come from your Codolio profile. Questions solved and awards are added up across every platform you have linked on Codolio, such as LeetCode, GeeksforGeeks, Codeforces, CodeChef, HackerRank and AtCoder. Contests are counted from LeetCode, CodeChef, Codeforces, GeeksforGeeks, AtCoder, CodeStudio and HackerEarth.",
  },
  {
    question: "How do I add the card to my GitHub README?",
    answer:
      "Enter your Codolio username on the home page, pick a theme and copy the Markdown line it gives you into your README. For a card that refreshes on its own, add the GitHub Actions workflow from the home page (dsaStats.yml) to your profile repository. It saves the card as dsa-stats.svg on a branch named dsaStats.",
  },
  {
    question: "How often does the card update?",
    answer:
      "With the GitHub Actions workflow, the card is fetched again on a daily schedule (00:27 UTC, though GitHub can start scheduled runs late), on every push to the main branch, and whenever you run the workflow by hand.",
  },
  {
    question: "Is DSA Tracker free?",
    answer:
      "Yes. DSA Tracker is free to use and open source under the GPL-3.0 license.",
  },
  {
    question: "Do I need an account or login?",
    answer:
      "No. DSA Tracker has no sign-up or login. You only need the username of a Codolio profile that is set to public.",
  },
  {
    question: "Can I change how the card looks?",
    answer:
      "Yes. There are eight built-in themes (default, dark, light, blue, red, pastel, neon and sunset), and each of the six card colors can be changed with a color picker or a URL parameter.",
  },
];

// A page that sets openGraph replaces the layout's whole openGraph object, so
// the shared fields are repeated here, the share image included (the
// app/opengraph-image.jpg file only reaches pages that set no openGraph of
// their own). og:title and og:description are filled in by Next from title and
// description, and the twitter image from this one.
const ogImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "DSA Stats: showcase your DSA skills on your GitHub",
};

export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title?: string;
  description: string;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_US",
      url: path,
      images: [ogImage],
    },
  };
}
