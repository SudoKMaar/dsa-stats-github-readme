import { Resend } from "resend";
import { type NextRequest, NextResponse } from "next/server";
import { ContactSubmissionEmail } from "@/components/email-template";
import { contactFormSchema } from "@/lib/contact-schema";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const parsed = contactFormSchema.safeParse(
    await req.json().catch(() => null)
  );
  if (!parsed.success) {
    return new NextResponse("Invalid form data", { status: 400 });
  }
  const { name, email, subject, description } = parsed.data;

  try {
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: process.env.EMAIL || "",
      subject: "New Feedback Received",
      react: ContactSubmissionEmail({
        name,
        email,
        subject,
        description,
      }) as React.ReactElement,
    });

    if (error) {
      return new NextResponse(`Resend Error: ${error.message}`, {
        status: 400,
      });
    }

    return NextResponse.json(data);
  } catch (error) {
    return new NextResponse(`Resend Error: ${error}`, { status: 500 });
  }
}
