import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { EnquiryValues } from "@/lib/enquiry";

const FILE = path.join(process.cwd(), "data", "enquiries.jsonl");

/**
 * Keeps each enquiry as one JSON line in data/enquiries.jsonl.
 * Fine for running locally; for a live site, send an email or save to a database here instead.
 */
export async function saveEnquiry(values: EnquiryValues) {
  const record = { ...values, receivedAt: new Date().toISOString() };
  console.info("New enquiry:", record);
  try {
    await mkdir(path.dirname(FILE), { recursive: true });
    await appendFile(FILE, JSON.stringify(record) + "\n");
  } catch (err) {
    // Read-only hosting (e.g. serverless) can't write files; the log line above still records it.
    console.warn("Could not write enquiry to disk:", err);
  }
}
