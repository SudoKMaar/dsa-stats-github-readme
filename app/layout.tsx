import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/toaster";
import { SidebarLayout } from "@/components/sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import BlindContextProvider from "@/lib/blind-context-provider";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { siteDescription, siteName, siteTitle } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(`${process.env.NEXT_PUBLIC_URL}`),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  openGraph: { type: "website", siteName, locale: "en_US" },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "w3roI87t-dIyKe7ReAdSWUVpWCe7K1pP_EXUidsZ3xI",
    me: "KMaar",
  },
  authors: [{ name: "Abhishek Kumar", url: "https://kmaar.vercel.app" }],
  keywords: [
    "DSA tracker",
    "DSA stats",
    "coding stats tracker",
    "problem solving tracker",
    "competitive programming stats",
    "GitHub README stats card",
    "GitHub profile README",
    "Codolio",
    "LeetCode",
    "Codeforces",
    "CodeChef",
    "GeeksforGeeks",
    "HackerRank",
    "AtCoder",
    "GitHub Actions",
    "Abhishek Kumar",
    "KMaar",
    "KMaar Miscellaneous Studio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <BlindContextProvider>
            <div className="flex flex-col flex-1 w-full h-dvh mx-auto md:flex-row max-w-(--breakpoint-2xl)">
              <SidebarLayout />
              <div className="flex flex-1 min-w-0">
                <BackgroundBeamsWithCollision>
                  <div className="flex flex-col flex-1 w-full h-full gap-2 p-2 border md:p-10 rounded-tl-2xl border-brand/50 dark:border-neutral-700 bg-background overflow-auto">
                    {children}
                    <Footer />
                  </div>
                </BackgroundBeamsWithCollision>
              </div>
            </div>
          </BlindContextProvider>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
