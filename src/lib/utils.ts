/**
 * Lightweight class-name joiner (no clsx / tailwind-merge dependency).
 * Supports conditional and nested values.
 */
export type ClassValue = string | number | null | false | undefined | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];
  const walk = (value: ClassValue): void => {
    if (value === null || value === undefined || value === false) return;
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    const str = String(value).trim();
    if (str) out.push(str);
  };
  inputs.forEach(walk);
  return out.join(" ");
}

/** True for absolute http(s), mailto: and tel: links. */
export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

/** Opens in a new tab only for web URLs (not mailto/tel). */
export function opensNewTab(href: string): boolean {
  return /^(https?:)?\/\//.test(href);
}
