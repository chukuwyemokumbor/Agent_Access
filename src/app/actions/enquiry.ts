"use server";

import { readEnquiry, validateEnquiry, type EnquiryState } from "@/lib/enquiry";
import { saveEnquiry } from "@/lib/server/enquiries";

export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Hidden "company" field: people never fill it in, spam bots usually do.
  if (String(form.get("company") ?? "")) return { status: "success", message: "Thanks! We'll be in touch soon." };

  const values = readEnquiry(form);
  const errors = validateEnquiry(values);
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  await saveEnquiry(values);
  const first = values.name.split(" ")[0];
  return {
    status: "success",
    message: `Thank you, ${first}! An agent will call you on ${values.phone} within one working day.`,
  };
}
