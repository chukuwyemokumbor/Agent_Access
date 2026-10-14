import { AREAS } from "@/data/options";

export const INTERESTS = ["Renting", "Buying", "Selling or letting", "Property management", "Something else"] as const;

export interface EnquiryValues {
  name: string;
  phone: string;
  email: string;
  interest: string;
  area: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export interface EnquiryState {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: EnquiryErrors;
  /** Echoed back so the form keeps what the user typed after a validation error. */
  values?: EnquiryValues;
}

/** Nigerian numbers: 080… / 070… / 090… / 081…, or the same with +234 instead of 0. */
const NG_PHONE = /^(?:\+?234|0)[789][01]\d{8}$/;

export function readEnquiry(form: FormData): EnquiryValues {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  return {
    name: get("name"),
    phone: get("phone"),
    email: get("email"),
    interest: get("interest"),
    area: get("area"),
    message: get("message"),
  };
}

export function validateEnquiry(v: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (v.name.length < 2) errors.name = "Please tell us your name.";
  if (!NG_PHONE.test(v.phone.replace(/[\s-]/g, ""))) errors.phone = "Enter a Nigerian phone number, e.g. 0803 123 4567.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "That email address doesn't look right.";
  if (!(INTERESTS as readonly string[]).includes(v.interest)) errors.interest = "Choose what you need help with.";
  if (v.area && !(AREAS as readonly string[]).includes(v.area)) errors.area = "Choose an area from the list.";
  if (v.message.length > 1000) errors.message = "Please keep your message under 1,000 characters.";
  return errors;
}
