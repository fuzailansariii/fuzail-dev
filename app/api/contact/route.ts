import { NextRequest } from "next/server";
import { Resend } from "resend";
import { errorResponse, successResponse } from "@/lib/helper/api-response";
import { validateRequest } from "@/lib/helper/validate";
import { contactSchema } from "@/lib/validation/validation.contact";
import { db } from "@/src/db";
import { contact } from "@/src/db/schema";

const FROM = process.env.RESEND_FROM ?? "Portfolio <onboarding@resend.dev>";

export async function POST(req: NextRequest) {
  try {
    const { data, error } = await validateRequest(req, contactSchema);
    if (error || !data) return errorResponse("Please check the form and try again.", 422);

    const { company, ...message } = data;
    // A filled hidden field means a bot: answer OK, save nothing.
    if (company) return successResponse({ ok: true }, 201);

    const [saved] = await db.insert(contact).values(message).returning({ id: contact.id });

    // The message is already saved, so a failed email only gets logged.
    const adminEmail = process.env.ADMIN_EMAIL;
    if (process.env.RESEND_API_KEY && adminEmail) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error: mailError } = await resend.emails.send({
        from: FROM,
        to: adminEmail,
        replyTo: message.email,
        subject: `Portfolio: ${message.subject}`,
        text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
      });
      if (mailError) console.error("POST /api/contact email error:", mailError);
    }

    return successResponse({ id: saved?.id }, 201);
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return errorResponse("Could not send your message. Please try again.", 500);
  }
}
