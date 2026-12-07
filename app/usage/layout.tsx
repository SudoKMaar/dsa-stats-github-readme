import { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/usage",
  title: "Usage Guide: Add DSA Stats to Your GitHub README",
  description:
    "Step-by-step guide to adding the DSA Tracker stats card to your GitHub profile README and refreshing it with a GitHub Actions workflow.",
});

export default function UsageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
