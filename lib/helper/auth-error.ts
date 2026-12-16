import { isClerkAPIResponseError } from "@clerk/nextjs/errors";

const MESSAGES: Record<string, string> = {
  form_identifier_not_found: "No admin account uses this email.",
  form_code_incorrect: "Wrong code. Try again.",
  verification_expired: "This code has expired. Send a new one.",
  verification_failed: "Too many wrong codes. Send a new one.",
  too_many_requests: "Too many tries. Wait a minute and try again.",
  form_param_format_invalid: "Enter a valid email address.",
  session_exists: "You are already signed in.",
};

// Turns a Clerk error into one short line for the user.
export function authErrorMessage(err: unknown): string {
  if (isClerkAPIResponseError(err)) {
    if (err.status === 429) return MESSAGES.too_many_requests;
    const first = err.errors[0];
    if (first) return MESSAGES[first.code] ?? first.longMessage ?? first.message;
  }
  return "Something went wrong. Try again.";
}
