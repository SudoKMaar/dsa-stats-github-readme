import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { pageMetadata, repoUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About",
  description:
    "What DSA Stats is and who made it: a free, open-source stats card that shows your Codolio coding totals on your GitHub profile README.",
});

export default function AboutPage() {
  return (
    <main className="container items-center justify-center mx-auto mt-4 shadow-sm rounded-2xl mb-4 pb-4">
      <div className="my-4 flex-col flex lg:grid lg:grid-cols-12 sm:mx-4 lg:mx-0">
        <div className="text-muted-foreground col-span-4">
          <h1 className="mb-8 lg:pl-8 tracking-tighter text-4xl sm:text-5xl xl:text-6xl">
            About <span className="text-brand">DSA Stats</span>
          </h1>
        </div>
        <div className="lg:col-start-5 lg:col-span-8 xl:col-start-6 xl:col-span-5 text-lg sm:text-xl xl:text-2xl leading-[130%] text-muted-foreground font-medium space-y-7">
          <p className="space-y-4 flex flex-col">
            <span>
              DSA Stats makes a stats card for your GitHub profile README from
              your public Codolio profile. The card is an SVG image with three
              numbers: total questions solved, total contests participated and
              awards.
            </span>
            <span>
              <span className="text-brand">Questions solved:</span> added up
              across every platform you have linked on Codolio, such as
              LeetCode, GeeksforGeeks, Codeforces, CodeChef, HackerRank,
              InterviewBit and AtCoder.
            </span>
            <span>
              <span className="text-brand">Contests:</span> counted on LeetCode,
              CodeChef, Codeforces, GeeksforGeeks, AtCoder, CodeStudio and
              HackerEarth.
            </span>
            <span>
              <span className="text-brand">Awards:</span> the badges Codolio
              lists for your linked platforms.
            </span>
            <span>
              <span className="text-brand">Themes:</span> eight built-in
              themes, and each of the six card colors can be changed with a
              color picker or a URL parameter.
            </span>
            <span>
              <span className="text-brand">Updates:</span> a GitHub Actions
              workflow fetches the card once a day and saves it in your profile
              repository. Setup steps are in the{" "}
              <Link
                href="/usage"
                className="underline underline-offset-2 hover:text-brand"
              >
                usage guide
              </Link>
              .
            </span>
            <span>
              DSA Stats is free, open source under the GPL-3.0 license and has
              no sign-up. It is not affiliated with Codolio. The source code is
              on{" "}
              <Link
                href={repoUrl}
                className="underline underline-offset-2 hover:text-brand"
              >
                GitHub
              </Link>
              .
            </span>
            <span>
              Thank you to Pranjal Pratap Singh, whose project inspired this
              one, and to Codolio for putting the stats from each coding
              platform in one public profile.
            </span>
          </p>
          <div className="flex items-center gap-x-3">
            <div className="">
              <Image
                width={50}
                height={50}
                className="h-10 w-10 rounded-full"
                src="/KMaar.png"
                alt="Profile Headshot of Abhishek KMaar Kumar"
              />
            </div>
            <div className="text-black dark:text-white text-base xl:text-xl 2xl:text-2xl font-medium flex flex-col">
              <p className="leading-tight">Abhishek Kumar</p>
              <span className="">
                <Link
                  className="inline-block py-3 -my-3 leading-tight text-muted-foreground font-normal cursor-pointer hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://kmaar.vercel.app/"
                >
                  KMaar.vercel.app
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
