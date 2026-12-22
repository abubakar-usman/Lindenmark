import { Resend } from "resend";
import { BRAND_CONFIG } from "@/config/brand";

interface InquiryEmailPayload {
  referenceCode: string;
  inquiryType: string;
  fullName: string;
  businessEmail: string;
  organization: string;
  practiceSlug?: string | null;
  urgency: string;
  messageBrief: string;
}

export async function sendInquiryNotifications(payload: InquiryEmailPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || `${BRAND_CONFIG.name} <noreply@${BRAND_CONFIG.domain}>`;
  const notifyTo = process.env.INQUIRY_NOTIFY_EMAIL || BRAND_CONFIG.contact.inquiriesEmail;

  if (!apiKey) {
    console.info("[EmailAdapter:DEV] Skipping external email (RESEND_API_KEY unset).", {
      referenceCode: payload.referenceCode,
      clientTo: payload.businessEmail,
      internalTo: notifyTo,
      inquiryType: payload.inquiryType,
    });
    return { delivered: false, mode: "console" as const };
  }

  const resend = new Resend(apiKey);

  try {
    await Promise.all([
      resend.emails.send({
        from,
        to: payload.businessEmail,
        subject: `[${payload.referenceCode}] Confidential Inquiry Received — ${BRAND_CONFIG.name}`,
        text: [
          `Dear ${payload.fullName},`,
          ``,
          `Thank you for contacting ${BRAND_CONFIG.name}. Your submission has been logged under reference ${payload.referenceCode}.`,
          ``,
          `Mandate Type: ${payload.inquiryType}`,
          `Organization: ${payload.organization}`,
          `Timeline / Urgency: ${payload.urgency}`,
          ``,
          `Note: Submitting an inquiry does not establish a formal advisor-client relationship. Where sensitive deal-room files are involved, a mutual NDA will be circulated prior to substantive document review.`,
          ``,
          `Warm regards,`,
          `${BRAND_CONFIG.founder.name}`,
          `${BRAND_CONFIG.founder.title}`,
          `${BRAND_CONFIG.name}`,
        ].join("\n"),
      }),
      resend.emails.send({
        from,
        to: notifyTo,
        subject: `New ${payload.inquiryType} Mandate [${payload.referenceCode}] — ${payload.organization}`,
        text: [
          `Reference: ${payload.referenceCode}`,
          `Name: ${payload.fullName} (${payload.businessEmail})`,
          `Organization: ${payload.organization}`,
          `Practice: ${payload.practiceSlug || "General"}`,
          `Urgency: ${payload.urgency}`,
          ``,
          `Brief:`,
          payload.messageBrief,
        ].join("\n"),
      }),
    ]);

    return { delivered: true, mode: "resend" as const };
  } catch (err) {
    console.error("[EmailAdapter] Failed to send email via Resend:", err);
    return { delivered: false, mode: "error" as const };
  }
}
