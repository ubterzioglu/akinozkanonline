import type { ReactNode } from "react";

import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminGate } from "@/app/admin/_components/admin-gate";
import { AdminPageHeader } from "@/app/admin/_components/admin-page-header";
import { adminPanelClass } from "@/app/admin/_components/form-classes";

interface GuideSection {
  id: string;
  title: string;
  body: ReactNode;
}

const linkClass = "font-semibold text-accent underline underline-offset-2";

function Steps({ items }: Readonly<{ items: readonly ReactNode[] }>) {
  return (
    <ol className="list-decimal space-y-1.5 pl-5">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ol>
  );
}

function Points({ items }: Readonly<{ items: readonly ReactNode[] }>) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

const SECTIONS: readonly GuideSection[] = [
  {
    id: "giris",
    title: "Giriş ve çıkış",
    body: (
      <Points
        items={[
          <>
            <strong>Google ile giriş yap</strong> butonuna basıp kendi Google hesabınızı seçin. Yalnızca yönetici
            olarak tanımlı adresler girebilir.
          </>,
          "Oturum 8 saat açık kalır, sonra yeniden giriş istenir.",
          <>
            Ortak bir bilgisayardaysanız işiniz bitince sol alttaki <strong>Çıkış yap</strong> ile çıkın.
          </>,
          "Yönetici eklemek ya da çıkarmak sunucu ayarlarından yapılır. Bunun için siteyi kuran kişiye yazın."
        ]}
      />
    )
  },
  {
    id: "metinler",
    title: "Sayfa metinlerini değiştirmek",
    body: (
      <>
        <Steps
          items={[
            <>
              Menüden <a className={linkClass} href="/admin/pages">Sayfa metinleri</a>&apos;ni açın.
            </>,
            <>
              Üstten sayfayı seçin: <strong>İngilizce sayfa</strong> (akinozkan.online) ya da{" "}
              <strong>Türkçe sayfa</strong> (akinozkan.online/tr). İkisi ayrı ayrı kaydedilir; birini değiştirmek
              ötekini değiştirmez.
            </>,
            "Değiştirmek istediğiniz bölümün başlığına tıklayın, bölüm açılır. Örneğin Giriş bölümü sayfanın en üstüdür.",
            "Metni kutunun içinde düzeltin.",
            <>
              Alttaki <strong>Kaydet ve yayınla</strong> butonuna basın. Değişiklik o anda sitede görünür.
            </>
          ]}
        />
        <Points
          items={[
            <>
              Listelerde (deneyimler, beceriler, rakamlar…) her öğenin yanında <strong>Yukarı</strong>,{" "}
              <strong>Aşağı</strong> ve <strong>Kaldır</strong> düğmeleri vardır. Yeni satır için{" "}
              <strong>Öğe ekle</strong>&apos;ye basın.
            </>,
            "Bağlantı kutularına https:// ile başlayan tam adres yazın.",
            "Kaydetmeden sayfadan çıkmaya çalışırsanız tarayıcı uyarır.",
            <>
              Yaptığınız değişikliklerden vazgeçmek isterseniz sayfanın en altındaki <strong>İlk metne dön</strong>{" "}
              bölümünü kullanın. O sayfada panelden yapılan bütün değişiklikler silinir.
            </>
          ]}
        />
      </>
    )
  },
  {
    id: "cv",
    title: "CV dosyalarını eklemek",
    body: (
      <>
        <p>
          Sitede CV indirme butonu ancak bir bağlantı girildiğinde görünür. PDF dosyası bu panele yüklenmez; başka bir
          yerde durur ve buraya yalnızca bağlantısı yazılır.
        </p>
        <Steps
          items={[
            "CV'nin telefon numarası olmayan PDF'ini hazırlayın. Site herkese açık; dosyayı herkes indirebilir.",
            <>
              PDF&apos;i örneğin Google Drive&apos;a yükleyin. Paylaş ayarında <strong>Bağlantıya sahip olan herkes</strong>{" "}
              seçeneğini açın ve bağlantıyı kopyalayın.
            </>,
            <>
              <a className={linkClass} href="/admin/pages?page=shared">Sayfa metinleri → CV dosyaları</a>&apos;nda
              İngilizce ve Türkçe CV bağlantılarını yapıştırın.
            </>,
            <>
              <strong>Kaydet ve yayınla</strong>&apos;ya basın. Butonlar iki sayfada da görünür.
            </>
          ]}
        />
      </>
    )
  },
  {
    id: "randevu-saatleri",
    title: "Randevu saatleri açmak",
    body: (
      <>
        <p>
          Ziyaretçiler yalnızca sizin açtığınız saatler için randevu isteyebilir. Randevu bölümü yalnızca İngilizce ana sayfada
          (akinozkan.online) vardır ve yayında ileri tarihli bir saat yoksa hiç görünmez.
        </p>
        <Steps
          items={[
            <>
              <a className={linkClass} href="/admin/slots">Randevu saatleri</a>&apos;nda{" "}
              <strong>Yeni randevu saati</strong>&apos;ne basın.
            </>,
            "Başlık (ör. Tanışma görüşmesi), yer (ör. Google Meet), tarih, başlangıç saati ve süreyi girin.",
            <>
              <strong>İngilizce ana sayfadaki randevu bölümünde yayınla</strong> işaretli kalsın, sonra <strong>Ekle</strong>&apos;ye
              basın.
            </>
          ]}
        />
        <Points
          items={[
            "Bir saati değiştirmek ya da silmek için listede üzerine tıklayın.",
            "Biri o saat için talep gönderince saat Dolu olur ve başkasına gösterilmez. Talebi iptal ederseniz saat yeniden açılır.",
            "Yayından kaldırdığınız (Gizli) saatler listede kalır ama sitede görünmez."
          ]}
        />
      </>
    )
  },
  {
    id: "talepler",
    title: "Randevu taleplerini yönetmek",
    body: (
      <>
        <p>
          Gelen talepler <a className={linkClass} href="/admin/appointments">Randevu talepleri</a>&apos;nde en yenisi
          üstte listelenir. Kişinin adı, e-postası, şirketi ve notu orada görünür.
        </p>
        <Points
          items={[
            <>
              <strong>Bekliyor</strong>: yeni gelen talep. Karar verilmedi.
            </>,
            <>
              <strong>Onaylandı</strong>: görüşme yapılacak. Kişiye e-postayla siz dönersiniz; panel otomatik e-posta
              göndermez.
            </>,
            <>
              <strong>Tamamlandı</strong>: görüşme yapıldı.
            </>,
            <>
              <strong>İptal edildi</strong>: görüşme olmayacak. Randevu saati yeniden boşa çıkar.
            </>,
            "Durumu değiştirmek için satırdaki listeden yeni durumu seçip Kaydet'e basın.",
            "Yeni talepler için şu an e-posta bildirimi gelmiyor. Talepleri ara ara Genel bakış ya da bu sayfadan kontrol edin."
          ]}
        />
      </>
    )
  },
  {
    id: "blog",
    title: "Blog yazısı yayınlamak",
    body: (
      <>
        <Steps
          items={[
            <>
              <a className={linkClass} href="/admin/blog">Blog</a>&apos;da <strong>Yeni yazı ekle</strong>&apos;yi açın.
            </>,
            "Başlık, kısa bir özet ve yazının metnini girin. Adres kısmını boş bırakırsanız başlıktan oluşur.",
            <>
              Hemen yayınlamak için <strong>Yayında</strong> kutusunu işaretleyin. İşaretlemezseniz yazı taslak olarak
              kalır ve yalnızca panelde görünür.
            </>,
            <>
              <strong>Yazıyı ekle</strong>&apos;ye basın.
            </>
          ]}
        />
        <p>Yazı metni Markdown ile yazılır:</p>
        <pre className="overflow-x-auto rounded-lg border border-line/80 bg-paper px-4 py-3 font-mono text-xs leading-6 text-ink/80">
          {"## Ara başlık\n\nNormal paragraf. **Kalın** ve *italik* yazı.\n\n- Madde\n- Madde\n\n[Bağlantı metni](https://ornek.com)"}
        </pre>
        <Points
          items={[
            "Listede her yazının yanında Düzenle, Yayınla / Yayından kaldır ve Sil düğmeleri vardır.",
            "Blog sayfası (akinozkan.online/blog) sitenin menüsünde yer almaz; yazının bağlantısını paylaşarak duyurabilirsiniz."
          ]}
        />
      </>
    )
  },
  {
    id: "sorun",
    title: "Bir sorun olursa",
    body: (
      <Points
        items={[
          "Kaydederken kırmızı bir uyarı çıkarsa uyarının metnini okuyun; genellikle eksik ya da hatalı bir alanı söyler.",
          "“Oturumunuz sona erdi” uyarısında yeni bir sekmede giriş yapın, sonra ilk sekmede tekrar Kaydet'e basın. Yazdıklarınız kaybolmaz.",
          "Sayfada beklediğiniz değişikliği görmüyorsanız sitedeki sayfayı yenileyin.",
          "Çözemediğiniz bir şeyde ekran görüntüsüyle siteyi kuran kişiye yazın."
        ]}
      />
    )
  }
];

export default async function AdminHelpPage() {
  if (!(await isAdminAuthenticated())) {
    return <AdminGate redirectTo="/admin/help" />;
  }

  return (
    <>
      <AdminPageHeader
        eyebrow="Yardım"
        title="Kullanım kılavuzu"
        description="Panelde neyin nerede olduğu ve sık yapılan işlerin adımları."
      />

      <nav aria-label="Kılavuz bölümleri" className={`${adminPanelClass} px-5 py-4`}>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">Bu sayfada</p>
        <ul className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-ink/80 hover:text-accent">
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {SECTIONS.map((section) => (
        <section key={section.id} id={section.id} className={`${adminPanelClass} scroll-mt-20 px-5 py-5 sm:px-6`}>
          <h2 className="text-base font-semibold text-ink">{section.title}</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-ink/75">{section.body}</div>
        </section>
      ))}
    </>
  );
}
