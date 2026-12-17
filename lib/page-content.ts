import "server-only";

import { cache } from "react";

import { pageContentDefaults } from "@/content/page-defaults";
import { findContentProblem, mergeContent, normalizeContent } from "@/lib/content-shape";
import { toErrorMessage } from "@/lib/error-message";
import { createAnonClient, createServiceClient, SERVICE_CREDENTIALS_MISSING } from "@/lib/supabase-server";
import type { ContentNode, PageContentMap, PageKey } from "@/types/page-content";
import type { SourceState } from "@/types/source-state";

interface SupabasePageContentRow {
  content: unknown;
  updated_at: string;
}

export interface PageContentResult<K extends PageKey> {
  source: SourceState;
  errorMessage?: string;
  content: PageContentMap[K];
  updatedAt: string | null;
}

export interface PageContentMutationResult {
  ok: boolean;
  errorMessage?: string;
}

function toPageContent<K extends PageKey>(key: K, value: unknown): PageContentMap[K] {
  const defaults = pageContentDefaults[key] as unknown as ContentNode;
  return mergeContent(defaults, value) as unknown as PageContentMap[K];
}

async function loadPageContent<K extends PageKey>(key: K): Promise<PageContentResult<K>> {
  const fallback = { content: pageContentDefaults[key], updatedAt: null };

  try {
    const supabase = createAnonClient();
    if (!supabase) return { source: "env-missing", ...fallback };

    const { data, error } = await supabase
      .from("page_contents")
      .select("content, updated_at")
      .eq("page_key", key)
      .maybeSingle();
    if (error) throw error;
    if (!data) return { source: "empty", ...fallback };

    const row = data as SupabasePageContentRow;
    return { source: "remote", content: toPageContent(key, row.content), updatedAt: row.updated_at };
  } catch (error) {
    console.error(`Loading page content "${key}" failed:`, error);
    return { source: "error", errorMessage: toErrorMessage(error, "Unknown page content error"), ...fallback };
  }
}

export const getPageContent = cache(loadPageContent) as typeof loadPageContent;

export function isPageKey(value: string): value is PageKey {
  return Object.hasOwn(pageContentDefaults, value);
}

export async function savePageContent(key: PageKey, rawContent: string): Promise<PageContentMutationResult> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawContent);
  } catch {
    return { ok: false, errorMessage: "The form data could not be read. Reload the page and try again." };
  }

  const content = normalizeContent(toPageContent(key, parsed) as unknown as ContentNode);
  const problem = findContentProblem(content);
  if (problem) return { ok: false, errorMessage: problem };

  const supabase = createServiceClient();
  if (!supabase) return { ok: false, errorMessage: SERVICE_CREDENTIALS_MISSING };
  try {
    const { error } = await supabase
      .from("page_contents")
      .upsert({ page_key: key, content, updated_at: new Date().toISOString() });
    if (error) throw error;
    return { ok: true };
  } catch (error) {
    return { ok: false, errorMessage: toErrorMessage(error, "Save failed.") };
  }
}

export async function resetPageContent(key: PageKey): Promise<PageContentMutationResult> {
  const supabase = createServiceClient();
  if (!supabase) return { ok: false, errorMessage: SERVICE_CREDENTIALS_MISSING };
  try {
    const { error } = await supabase.from("page_contents").delete().eq("page_key", key);
    if (error) throw error;
    return { ok: true };
  } catch (error) {
    return { ok: false, errorMessage: toErrorMessage(error, "Reset failed.") };
  }
}
