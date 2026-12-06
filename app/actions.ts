"use server";
import { z } from "zod";
import puppeteer from "puppeteer";
import chromium from "@sparticuz/chromium-min";
import { CodolioFormSchema } from "@/components/codolio-form";

export async function scrapeCodolio(values: z.infer<typeof CodolioFormSchema>) {
  const username = values.username;
  if (!username) {
    return { error: "Enter username!" };
  }
  console.log("username:", username);

  try {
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
    const page = await browser.newPage();
    await page.goto(`https://codolio.com/profile/${username}`, {
      waitUntil: "networkidle2",
      timeout: 120000,
    });

    let totalQuestions = 0;
    let totalContests = 0;
    let awards = 0;

    try {
      await page.waitForSelector("#total_questions", { timeout: 5000 });
      const totalQuestionsText = await page.$eval(
        "#total_questions",
        (el: Element) => el.textContent ?? ""
      );
      totalQuestions = parseInt(totalQuestionsText.match(/\d+/)?.[0] ?? "", 10);
    } catch (e) {
      console.log("Element '#total_questions' not found.");
    }

    try {
      await page.waitForSelector("#contest_description span", {
        timeout: 5000,
      });
      const totalContestsText = await page.$eval(
        "#contest_description span",
        (el: HTMLSpanElement) => el.textContent ?? ""
      );
      totalContests = parseInt(totalContestsText.match(/\d+/)?.[0] || "", 10);
    } catch (e) {
      console.log("Element '#contest_description span' not found.");
    }

    try {
      await page.waitForSelector("#badges div span", { timeout: 5000 });
      const awardsText = await page.$eval(
        "#badges div span",
        (el: HTMLSpanElement) => el.textContent ?? ""
      );
      awards = parseInt(awardsText.match(/\d+/)?.[0] || "", 10);
    } catch (e) {
      console.log("Element '#badges div span' not found.");
    }

    await browser.close();
    const codolioStats = {
      username,
      totalQuestions,
      totalContests,
      awards,
    };
    // console.log(codolioStats);
    return codolioStats;
  } catch (error: any) {
    console.log(error);
  }
}
