export const VALIDATION_LIMITS = {
  AUTHOR_NAME_MIN: 2,
  AUTHOR_NAME_MAX: 80,
  ROLE_OR_COMPANY_MAX: 80,
  SERVICE_USED_MAX: 60,
  REVIEW_TITLE_MIN: 3,
  REVIEW_TITLE_MAX: 100,
  REVIEW_COMMENT_MIN: 10,
  REVIEW_COMMENT_MAX: 1000,
  COMMENT_MIN: 2,
  COMMENT_MAX: 800,
  INQUIRY_NAME_MIN: 2,
  INQUIRY_NAME_MAX: 80,
  INQUIRY_EMAIL_MIN: 3,
  INQUIRY_EMAIL_MAX: 120,
  INQUIRY_CATEGORY_MIN: 2,
  INQUIRY_CATEGORY_MAX: 100,
  INQUIRY_URGENCY_MIN: 2,
  INQUIRY_URGENCY_MAX: 60,
  INQUIRY_MESSAGE_MIN: 5,
  INQUIRY_MESSAGE_MAX: 2000,
} as const;

const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizePlainText(input: string, maxLength: number): string {
  return input.replace(CONTROL_CHARS_REGEX, '').trim().slice(0, maxLength);
}

export function normalizeDisplayName(
  rawName: string | null | undefined,
  fallback = 'Verified User'
): string {
  const cleaned = sanitizePlainText(rawName || '', VALIDATION_LIMITS.AUTHOR_NAME_MAX);
  return cleaned.length >= VALIDATION_LIMITS.AUTHOR_NAME_MIN ? cleaned : fallback;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > VALIDATION_LIMITS.INQUIRY_EMAIL_MAX) {
    return false;
  }
  if (/[\s\r\n?&]/.test(trimmed)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isSafeExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  return isSafeExternalUrl(trimmed) ? trimmed : null;
}

export function sanitizeSearchQuery(input: string, maxLength = 120): string {
  return input.replace(CONTROL_CHARS_REGEX, '').slice(0, maxLength);
}

export function parseSavedArticleIds(rawJson: string | null): string[] {
  if (!rawJson) return [];
  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(item))
      .slice(0, 100);
  } catch {
    return [];
  }
}
