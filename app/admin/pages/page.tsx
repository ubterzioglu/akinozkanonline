import type { Route } from "next";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { AdminGate } from "@/app/admin/_components/admin-gate";
import { AdminPageHeader } from "@/app/admin/_components/admin-page-header";
import { AdminDisclosure } from "@/app/admin/_components/admin-panels";
import { FlashBanner } from "@/app/admin/_components/flash-banner";
import { adminDarkButtonClass, adminSecondaryButtonClass } from "@/app/admin/_components/form-classes";
import { PageContentEditor } from "@/app/admin/pages/page-content-editor";
import { pageContentDefaults } from "@/content/page-defaults";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readFormString } from "@/lib/form-data";
import { getPageContent, isPageKey, resetPageContent, savePageContent } from "@/lib/page-content";
import { readSearchParam } from "@/lib/search-params";
import type { ContentNode, PageEditorState, PageKey } from "@/types/page-content";

interface AdminPagesPageProps {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

const pageTabs: readonly { key: PageKey; label: string; path: Route | null }[] = [
  { key: "en", label: "İngilizce sayfa", path: "/" },
  { key: "tr", label: "Türkçe sayfa", path: "/tr" },
  { key: "shared", label: "CV dosyaları", path: null }
];

function refreshPages() {
  for (const path of ["/", "/tr", "/admin/pages"]) {
    revalidatePath(path);
  }
}

export default async function AdminPagesPage({ searchParams }: AdminPagesPageProps) {
  if (!(await isAdminAuthenticated())) {
    return <AdminGate redirectTo="/admin/pages" submitLabel="Giriş yap" />;
  }

  const params = searchParams ? await searchParams : {};
  const requestedKey = readSearchParam(params.page) ?? "en";
  const pageKey: PageKey = isPageKey(requestedKey) ? requestedKey : "en";
  const resetParam = readSearchParam(params.reset);
  const errorParam = readSearchParam(params.error);
  const result = await getPageContent(pageKey);
  const currentTab = pageTabs.find((tab) => tab.key === pageKey);

  async function saveAction(_state: PageEditorState, formData: FormData): Promise<PageEditorState> {
    "use server";

    if (!(await isAdminAuthenticated())) {
      return { status: "error", message: "Oturumunuz sona erdi. Başka bir sekmede yeniden giriş yapın, sonra tekrar kaydedin." };
    }
    const saved = await savePageContent(pageKey, readFormString(formData, "content"));
    if (!saved.ok) {
      return { status: "error", message: saved.errorMessage ?? "Kaydedilemedi." };
    }
    refreshPages();
    return { status: "success", message: "Kaydedildi. Sayfada artık bu metin görünüyor." };
  }

  async function resetAction() {
    "use server";

    if (!(await isAdminAuthenticated())) {
      redirect("/admin/pages" as Route);
    }
    const reset = await resetPageContent(pageKey);
    refreshPages();
    const query = new URLSearchParams({ page: pageKey, ...(reset.ok ? { reset: String(Date.now()) } : { error: reset.errorMessage ?? "Geri alınamadı." }) });
    redirect(`/admin/pages?${query.toString()}` as Route);
  }

  return (
    <>
      <AdminPageHeader
        eyebrow="İçerik"
        title="Sayfa metinleri"
        description="İngilizce ve Türkçe sayfaların metinlerini düzenleyin. Değişiklikler kaydettiğiniz anda yayına girer."
      >
        {currentTab?.path ? (
          <a href={currentTab.path} target="_blank" rel="noopener noreferrer" className={adminSecondaryButtonClass}>
            Sayfayı aç
          </a>
        ) : null}
      </AdminPageHeader>

      <nav aria-label="Düzenlenecek sayfa">
        <ul className="flex flex-wrap gap-2">
          {pageTabs.map((tab) => (
            <li key={tab.key}>
              <a
                href={`/admin/pages?page=${tab.key}`}
                aria-current={tab.key === pageKey ? "page" : undefined}
                className={tab.key === pageKey ? adminDarkButtonClass : adminSecondaryButtonClass}
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {resetParam && <FlashBanner tone="success">İlk metin geri geldi.</FlashBanner>}
      {errorParam && <FlashBanner tone="error">{errorParam}</FlashBanner>}

      {result.source === "error" || result.source === "env-missing" ? (
        <FlashBanner tone="error">
          Kayıtlı metin okunamadı. Üzerine yazılmasın diye düzenleme kapalı. {result.errorMessage}
        </FlashBanner>
      ) : (
        <>
          <PageContentEditor
            key={`${pageKey}-${resetParam ?? "current"}`}
            initialContent={result.content as unknown as ContentNode}
            template={pageContentDefaults[pageKey] as unknown as ContentNode}
            action={saveAction}
          />
          {result.source === "remote" ? (
            <AdminDisclosure title="İlk metne dön" description="Bu sayfada panelden yapılan bütün değişiklikleri siler">
              <form action={resetAction}>
                <button type="submit" className={adminSecondaryButtonClass}>
                  Değişiklikleri sil
                </button>
              </form>
            </AdminDisclosure>
          ) : null}
        </>
      )}
    </>
  );
}
