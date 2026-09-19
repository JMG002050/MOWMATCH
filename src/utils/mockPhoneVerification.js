import { getDigits } from "./validation";

export const MOCK_VERIFICATION_CODE = "123456";
export const VERIFICATION_CODE_EXPIRES_MS = 10 * 60 * 1000;
export const VERIFICATION_RESEND_COOLDOWN_MS = 30 * 1000;

export function maskPhoneNumber(phone) {
  const digits = getDigits(phone);
  const last4 = digits.slice(-4) || "0000";

  return `(***) ***-${last4}`;
}

export function isVerificationExpired(sentAt, now = Date.now()) {
  if (!sentAt) return true;

  return now - new Date(sentAt).getTime() > VERIFICATION_CODE_EXPIRES_MS;
}

export function getResendSecondsRemaining(sentAt, now = Date.now()) {
  if (!sentAt) return 0;

  const elapsed = now - new Date(sentAt).getTime();
  const remaining = VERIFICATION_RESEND_COOLDOWN_MS - elapsed;

  return Math.max(0, Math.ceil(remaining / 1000));
}
