import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { readSearchParam } from "@/lib/search-params";
import { readFormString } from "@/lib/form-data";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminGate } from "@/app/admin/_components/admin-gate";
import { AdminPageHeader } from "@/app/admin/_components/admin-page-header";
import { FlashBanner } from "@/app/admin/_components/flash-banner";
import { PublishableRow } from "@/app/admin/_components/publishable-row";
import { AdminBadge, AdminDisclosure, AdminListPanel } from "@/app/admin/_components/admin-panels";
import {
  adminInputClass,
  adminPrimaryButtonClass,
  adminSmallButtonClass
} from "@/app/admin/_components/form-classes";
import {
  getAllBlogPostsAdmin,
  getBlogPostByIdAdmin,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost
} from "@/lib/blog-posts";

interface AdminBlogPageProps {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

function buildBlogErrorUrl(message?: string, editId?: string): string {
  const params = new URLSearchParams({ error: message || "İşlem başarısız oldu." });
  if (editId) {
    params.set("edit", editId);
  }
  return `/admin/blog?${params.toString()}`;
}

export default async function AdminBlogPage({ searchParams }: AdminBlogPageProps) {
  const params = searchParams ? await searchParams : {};
  const hasAccess = await isAdminAuthenticated();

  if (!hasAccess) {
    return <AdminGate redirectTo="/admin/blog" submitLabel="Giriş yap" />;
  }

  const blogResult = await getAllBlogPostsAdmin();
  const createdParam = readSearchParam(params.created);
  const updatedParam = readSearchParam(params.updated);
  const errorParam = readSearchParam(params.error);
  const editId = readSearchParam(params.edit);
  const editing = editId ? await getBlogPostByIdAdmin(editId) : null;

  async function createAction(formData: FormData) {
    "use server";
    if (!(await isAdminAuthenticated())) {
      redirect("/admin/blog" as Parameters<typeof redirect>[0]);
    }
    const title = readFormString(formData, "title");
    const slug = readFormString(formData, "slug");
    const summary = readFormString(formData, "summary");
    const content = readFormString(formData, "content");
    const coverImageUrl = readFormString(formData, "coverImageUrl");
    const isPublished = formData.get("isPublished") === "on";

    const result = await createBlogPost({
      title,
      slug: slug.trim() || undefined,
      summary,
      content,
      coverImageUrl: coverImageUrl.trim() || null,
      isPublished
    });

    if (!result.ok) {
      redirect(buildBlogErrorUrl(result.errorMessage) as Parameters<typeof redirect>[0]);
    }

    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    redirect("/admin/blog?created=1" as Parameters<typeof redirect>[0]);
  }

  async function updateAction(formData: FormData) {
    "use server";
    if (!(await isAdminAuthenticated())) {
      redirect("/admin/blog" as Parameters<typeof redirect>[0]);
    }
    const id = readFormString(formData, "id");
    if (!id) {
      redirect("/admin/blog" as Parameters<typeof redirect>[0]);
    }
    const title = readFormString(formData, "title");
    const slug = readFormString(formData, "slug");
    const summary = readFormString(formData, "summary");
    const content = readFormString(formData, "content");
    const coverImageUrl = readFormString(formData, "coverImageUrl");
    const isPublished = formData.get("isPublished") === "on";

    const result = await updateBlogPost(id, {
      title,
      slug: slug.trim() || undefined,
      summary,
      content,
      coverImageUrl: coverImageUrl.trim() || null,
      isPublished
    });

    if (!result.ok) {
      redirect(buildBlogErrorUrl(result.errorMessage, id) as Parameters<typeof redirect>[0]);
    }

    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    redirect("/admin/blog?updated=1" as Parameters<typeof redirect>[0]);
  }

  async function togglePublishAction(formData: FormData) {
    "use server";
    if (!(await isAdminAuthenticated())) {
      redirect("/admin/blog" as Parameters<typeof redirect>[0]);
    }
    const id = readFormString(formData, "id");
    const current = formData.get("isPublished") === "true";
    if (id) {
      const result = await updateBlogPost(id, { isPublished: !current });
      if (!result.ok) {
        redirect(buildBlogErrorUrl(result.errorMessage) as Parameters<typeof redirect>[0]);
      }
    }
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    redirect("/admin/blog" as Parameters<typeof redirect>[0]);
  }

  async function deleteAction(formData: FormData) {
    "use server";
    if (!(await isAdminAuthenticated())) {
      redirect("/admin/blog" as Parameters<typeof redirect>[0]);
    }
    const id = readFormString(formData, "id");
    if (id) {
      const result = await deleteBlogPost(id);
      if (!result.ok) {
        redirect(buildBlogErrorUrl(result.errorMessage) as Parameters<typeof redirect>[0]);
      }
    }
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    redirect("/admin/blog" as Parameters<typeof redirect>[0]);
  }

  return (
    <>
      <AdminPageHeader
        eyebrow="İçerik"
        title="Blog"
        description="akinozkan.online/blog adresinde yayınlanan yazılar. Metinler Markdown ile yazılır."
      />

      {createdParam === "1" && (
        <FlashBanner tone="success">Yazı eklendi.</FlashBanner>
      )}
      {updatedParam === "1" && (
        <FlashBanner tone="success">Yazı güncellendi.</FlashBanner>
      )}
      {errorParam && <FlashBanner tone="error">{errorParam}</FlashBanner>}

      <AdminDisclosure
        key={editing?.id ?? "new"}
        title={editing ? `Yazıyı düzenle: ${editing.title}` : "Yeni yazı ekle"}
        description={editing ? `/blog/${editing.slug}` : "Markdown ile yeni bir yazı yazın"}
        defaultOpen={Boolean(editing) || blogResult.items.length === 0}
      >
        {editing ? (
          <div className="mb-4 flex justify-end">
            <a href="/admin/blog" className={adminSmallButtonClass}>
              Düzenlemeyi bırak
            </a>
          </div>
        ) : null}
        <form
          action={editing ? updateAction : createAction}
          className="space-y-4"
        >
          {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-ink">
                Başlık <span className="text-accent">*</span>
              </span>
              <input
                type="text"
                name="title"
                required
                minLength={2}
                maxLength={200}
                defaultValue={editing?.title ?? ""}
                placeholder="ör. OKR'lar neden yarıda kalır?"
                className={adminInputClass}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">
                Adres kısmı <span className="text-ink/45">(isteğe bağlı)</span>
              </span>
              <input
                type="text"
                name="slug"
                maxLength={120}
                defaultValue={editing?.slug ?? ""}
                placeholder="boş bırakılırsa başlıktan oluşur"
                className={adminInputClass}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Kapak görseli bağlantısı</span>
              <input
                type="text"
                name="coverImageUrl"
                defaultValue={editing?.coverImageUrl ?? ""}
                placeholder="https://..."
                className={adminInputClass}
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-ink">
                Özet <span className="text-accent">*</span>
              </span>
              <textarea
                name="summary"
                required
                minLength={5}
                maxLength={500}
                rows={2}
                defaultValue={editing?.summary ?? ""}
                placeholder="Blog listesinde görünen kısa açıklama."
                className={adminInputClass}
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-ink">
                Metin (Markdown) <span className="text-accent">*</span>
              </span>
              <textarea
                name="content"
                required
                minLength={1}
                rows={14}
                defaultValue={editing?.content ?? ""}
                placeholder={"# Başlık\n\nYazının metnini **Markdown** ile yazın. Liste, bağlantı, tablo ve kod blokları kullanılabilir."}
                className={`${adminInputClass} font-mono`}
              />
            </label>
            <div className="flex items-center gap-3 self-end pb-3">
              <input
                type="checkbox"
                name="isPublished"
                id="isPublished"
                defaultChecked={editing?.isPublished ?? false}
                className="h-4 w-4 rounded border-line/80 accent-accent"
              />
              <label htmlFor="isPublished" className="text-sm font-medium text-ink">
                Yayında (/blog sayfasında görünür)
              </label>
            </div>
          </div>
          <button type="submit" className={adminPrimaryButtonClass}>
            {editing ? "Değişiklikleri kaydet" : "Yazıyı ekle"}
          </button>
        </form>
      </AdminDisclosure>

      <AdminListPanel
        title="Bütün yazılar"
        count={blogResult.items.length}
        emptyMessage="Henüz yazı yok. İlk yazıyı yukarıdaki formla ekleyin."
      >
        {blogResult.items.map((item) => (
          <PublishableRow
            key={item.id}
            id={item.id}
            title={item.title}
            summary={item.summary}
            isPublished={item.isPublished}
            badges={<AdminBadge>/{item.slug}</AdminBadge>}
            details={
              <p className="mt-1 text-xs text-ink/50">
                Bağlantı:{" "}
                <a
                  href={`/blog/${item.slug}`}
                  className="text-accent hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  /blog/{item.slug}
                </a>
              </p>
            }
            leadingActions={
              <a href={`/admin/blog?edit=${item.id}`} className={adminSmallButtonClass}>
                Düzenle
              </a>
            }
            togglePublishAction={togglePublishAction}
            deleteAction={deleteAction}
          />
        ))}
      </AdminListPanel>
    </>
  );
}
