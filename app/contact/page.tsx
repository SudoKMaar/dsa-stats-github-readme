import { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "Send a question, a bug report or feedback about DSA Tracker to its maintainer through the contact form.",
});

export default function ContactPage() {
  return (
    <main className="container items-center justify-center mx-auto mt-4 shadow-sm rounded-2xl mb-4 pb-4">
      <ContactForm />
    </main>
  );
}
