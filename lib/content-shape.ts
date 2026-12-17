import type { ContentNode } from "@/types/page-content";

const OPTIONAL_FIELDS: ReadonlySet<string> = new Set([
  "keywords",
  "closingPoints",
  "skillNotes",
  "origins"
]);
const OPTIONAL_TEXTS: ReadonlySet<string> = new Set(["stage", "englishUrl", "turkishUrl"]);
const MAX_TEXT_LENGTH = 3000;
const MAX_LIST_LENGTH = 40;

type ContentRecord = { [key: string]: ContentNode };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function blankContent(template: ContentNode): ContentNode {
  if (typeof template === "string") {
    return "";
  }
  if (Array.isArray(template)) {
    return template.length > 0 ? [blankContent(template[0])] : [];
  }
  return Object.fromEntries(Object.entries(template).map(([key, value]) => [key, blankContent(value)]));
}

function fitContent(template: ContentNode, fallback: ContentNode, value: unknown): ContentNode {
  if (typeof template === "string") {
    return typeof value === "string" ? value : fallback;
  }
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) {
      return fallback;
    }
    const itemTemplate = template[0];
    if (itemTemplate === undefined) {
      return [];
    }
    const itemIsText = typeof itemTemplate === "string";
    const itemFallback = blankContent(itemTemplate);
    return value
      .filter((item: unknown) => (itemIsText ? typeof item === "string" : isRecord(item)))
      .map((item: unknown) => fitContent(itemTemplate, itemFallback, item));
  }
  const source = isRecord(value) ? value : {};
  const fallbackRecord = fallback as ContentRecord;
  return Object.fromEntries(
    Object.entries(template).map(([key, child]) => [
      key,
      fitContent(child, fallbackRecord[key], Object.hasOwn(source, key) ? source[key] : undefined)
    ])
  );
}

export function mergeContent(defaults: ContentNode, value: unknown): ContentNode {
  return fitContent(defaults, defaults, value);
}

export function humanizeField(key: string): string {
  const spaced = key.replace(/([A-Z])/g, " $1").toLowerCase();
  const label = spaced.charAt(0).toUpperCase() + spaced.slice(1);
  return label.replace(/\burl\b/i, "URL").replace(/^Seo$/, "SEO").replace(/^Href$/, "Link").replace(/^Cv\b/, "CV");
}

export function isLinkField(key: string): boolean {
  return key === "href" || key.endsWith("Url");
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function normalizeContent(node: ContentNode): ContentNode {
  if (typeof node === "string") {
    return node.trim();
  }
  if (Array.isArray(node)) {
    return node.map(normalizeContent);
  }
  return Object.fromEntries(Object.entries(node).map(([key, value]) => [key, normalizeContent(value)]));
}

export function findContentProblem(node: ContentNode, key = "", path: readonly string[] = []): string | null {
  const label = path.join(" / ");

  if (typeof node === "string") {
    if (node.length === 0) return OPTIONAL_TEXTS.has(key) ? null : `${label}: this field is empty.`;
    if (node.length > MAX_TEXT_LENGTH) return `${label}: en fazla ${MAX_TEXT_LENGTH} karakter olabilir.`;
    if (isLinkField(key) && !isHttpsUrl(node)) return `${label}: https:// ile başlayan tam bir adres girin.`;
    return null;
  }
  if (Array.isArray(node)) {
    if (node.length === 0 && !OPTIONAL_FIELDS.has(key)) return `${label}: en az bir öğe ekleyin.`;
    if (node.length > MAX_LIST_LENGTH) return `${label}: en fazla ${MAX_LIST_LENGTH} öğe olabilir.`;
    for (const [index, item] of node.entries()) {
      const problem = findContentProblem(item, key, [...path, `item ${index + 1}`]);
      if (problem) return problem;
    }
    return null;
  }
  for (const [childKey, child] of Object.entries(node)) {
    const problem = findContentProblem(child, childKey, [...path, humanizeField(childKey)]);
    if (problem) return problem;
  }
  return null;
}
