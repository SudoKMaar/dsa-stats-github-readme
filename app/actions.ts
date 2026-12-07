"use server";
import { z } from "zod";
import puppeteer from "puppeteer";
import chromium from "@sparticuz/chromium-min";
import { CodolioFormSchema } from "@/components/codolio-form";

type CodolioStats = {
  username: string;
  totalQuestions: number;
  totalContests: number;
  awards: number;
};

// Why there is no card, with the HTTP status the card URL answers with.
type CodolioFailure = { error: string; status: number };

// codolio.com counts contests on these platforms only.
const CONTEST_PLATFORMS = [
  "leetcode",
  "codechef",
  "codeforces",
  "geeksforgeeks",
  "atcoder",
  "codestudio",
  "hackerearth",
];

// The counts are written into the card as they are. Anything but a whole
// number means the response changed shape, so the page is read instead.
const count = (value: unknown) => {
  if (value == null) return 0;
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0)
    throw new Error("Codolio API returned a count that is not a whole number");
  return value;
};

// The endpoint and sums the codolio.com profile page itself uses. Resolves to
// undefined when Codolio says the user does not exist, and throws on any other
// failure so the caller can read the page instead.
async function fetchFromApi(
  username: string
): Promise<CodolioStats | undefined> {
  // The API answers in under a second. The timeout is short so that a hung
  // request still leaves time to read the page within the function limit.
  const res = await fetch(
    `https://api.codolio.com/profile?userKey=${encodeURIComponent(username)}`,
    { cache: "no-store", signal: AbortSignal.timeout(8000) }
  );
  const body = await res.json().catch(() => null);
  // An unknown user comes back as HTTP 400 with status.code 404.
  if (body?.status?.code === 404) return undefined;
  if (!res.ok || !body) throw new Error(`Codolio API responded ${res.status}`);
  const platforms: any[] = body.data.platformProfiles.platformProfiles;

  let totalQuestions = 0;
  let totalContests = 0;
  let awards = 0;
  for (const p of platforms) {
    const contests = p.contestActivityStats;
    totalQuestions += count(p.totalQuestionStats?.totalQuestionCounts);
    if (CONTEST_PLATFORMS.includes(p.platform))
      totalContests += count(contests?.contestActivityList?.length);
    if (p.platform === "codechef")
      totalContests += count(contests?.dsaContestActivityList?.length);
    awards += count(p.badgeStats?.badgeList?.length);
  }
  return { username, totalQuestions, totalContests, awards };
}

// Fallback: read the same three numbers off the rendered profile page.
async function scrapeProfilePage(username: string): Promise<CodolioStats> {
  // The pack must match the installed @sparticuz/chromium-min major (158) and
  // the architecture the function runs on.
  const arch = process.arch === "arm64" ? "arm64" : "x64";
  const browser = await puppeteer.launch({
    args: await puppeteer.defaultArgs({
      args: chromium.args,
      headless: "shell",
    }),
    defaultViewport: {
      deviceScaleFactor: 1,
      hasTouch: false,
      height: 1080,
      isLandscape: true,
      isMobile: false,
      width: 1920,
    },
    executablePath: await chromium.executablePath(
      `https://github.com/Sparticuz/chromium/releases/download/v158.0.0/chromium-v158.0.0-pack.${arch}.tar`
    ),
    headless: "shell",
  });
  try {
    const page = await browser.newPage();
    await page.goto(
      `https://codolio.com/profile/${encodeURIComponent(username)}`,
      { waitUntil: "networkidle2", timeout: 120000 }
    );

    const readCount = async (selector: string) => {
      try {
        await page.waitForSelector(selector, { timeout: 5000 });
        const text = await page.$eval(
          selector,
          (el: Element) => el.textContent ?? ""
        );
        const count = parseInt(text.match(/\d+/)?.[0] ?? "", 10);
        return Number.isNaN(count) ? null : count;
      } catch {
        console.log(`Element '${selector}' not found.`);
        return null;
      }
    };
    const totalQuestions = await readCount("#total_questions");
    const totalContests = await readCount("#contest_description span");
    const awards = await readCount("#badges div span");
    // None of the three means the page did not render a profile: fail rather
    // than return a card full of zeros.
    if (totalQuestions === null && totalContests === null && awards === null)
      throw new Error("Codolio profile page had none of the expected elements");
    return {
      username,
      totalQuestions: totalQuestions ?? 0,
      totalContests: totalContests ?? 0,
      awards: awards ?? 0,
    };
  } finally {
    await browser.close();
  }
}

export async function scrapeCodolio(
  values: z.infer<typeof CodolioFormSchema>
): Promise<CodolioStats | CodolioFailure> {
  const username = values?.username;
  if (typeof username !== "string" || !username.trim()) {
    return { error: "Enter username!", status: 400 };
  }
  console.log("username:", username);

  try {
    return (
      (await fetchFromApi(username)) ?? {
        error: `No Codolio profile found for "${username}". Check the spelling and that the profile is public.`,
        status: 404,
      }
    );
  } catch (error: any) {
    console.log("Codolio API failed, reading the profile page instead:", error);
  }
  try {
    return await scrapeProfilePage(username);
  } catch (error: any) {
    console.log(error);
  }
  return {
    error: "Could not read Codolio right now. Please try again in a minute.",
    status: 502,
  };
}
