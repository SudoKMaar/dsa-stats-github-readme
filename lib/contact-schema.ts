import * as z from "zod";

// One schema for the contact form and for /api/contact, so the server checks
// exactly what the form checks.
export const contactFormSchema = z.object({
  name: z
    .string({ error: "Your Name is required" })
    .min(2, {
      message: "Name must be at least 2 characters",
    })
    .max(50, {
      message: "Name cannot be more than 50 characters",
    }),
  email: z.email({ error: "Please enter a valid email address" }),
  subject: z
    .string({ error: "Subject is required" })
    .min(2, { message: "Subject must be at least 2 characters" })
    .max(100, { message: "Subject cannot be more than 100 characters" }),
  description: z
    .string({ error: "Description is required" })
    .min(10, { message: "Description must be at least 10 characters" })
    .max(500, { message: "Description cannot be more than 500 characters" }),
});
