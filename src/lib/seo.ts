export const DEFAULT_DESCRIPTION =
  "WEB Space is a Dublin-based technical team building and looking after WordPress sites, booking systems and digital products.";

const MAX_LENGTH = 155;

// Turns CMS text (which may contain HTML) into a meta description
export function toMetaDescription(text?: string | null): string | undefined {
  const plain = text
    ?.replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

  if (!plain) return undefined;
  if (plain.length <= MAX_LENGTH) return plain;

  const cut = plain.slice(0, MAX_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:–—-]+$/, "")}…`;
}
