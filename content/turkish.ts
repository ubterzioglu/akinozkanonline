import type { LandingPageContent } from "@/types/page-content";

const MERCEDES_BENZ = "Mercedes-Benz Otomotiv Ticaret ve Hizmetler A.Ş.";
const MB_TECHNOLOGY = "Mercedes-Benz Technology Mühendislik ve Danışmanlık";
const ISTANBUL_TECHNICAL_UNIVERSITY = "İstanbul Teknik Üniversitesi";

export const turkishPageContent: LandingPageContent = {
  seo: {
    title: "Strateji ve Dönüşüm Yöneticisi, İstanbul",
    description:
      "Akın Özkan: otomotiv ve IT alanında 14 yılı aşkın deneyimli strateji ve dönüşüm yöneticisi. OKR, yönetişim ve kurumsal dönüşüm."
  },
  hero: {
    eyebrow: "Strateji ve Dönüşüm Yöneticisi · İstanbul",
    valueProposition:
      "Büyük kurumların stratejiyi ölçülebilir sonuçlara dönüştürmesine yardımcı oluyorum: OKR, net bir yönetişim ve mühendis bakış açısıyla.",
    keywords: ["Strateji", "OKR", "Yönetişim", "Dönüşüm"],
    metrics: [
      { value: "14+", label: "Otomotiv mühendisliği ve küresel IT alanında geçen yıl." },
      { value: "%80", label: "Kurumsal OKR yapısıyla %50'den yükselen OKR tamamlama oranı." },
      { value: "12.000+", label: "Dönüşüm programının büyüdüğü IT organizasyonundaki çalışan." },
      { value: "€500.000", label: "Dönüşüm ekibinin katkı sağladığı yaklaşık ek yerel değer." },
      { value: "€262.500", label: "5,7 milyon €'luk AB projesi için alınan Horizon 2020 hibesi." }
    ]
  },
  profile: {
    eyebrow: "Hakkımda",
    title: "Otobüs tasarımından",
    emphasis: "kurumsal stratejiye",
    paragraphs: [
      "Kariyerime otobüs iç donanımı tasarlayarak başladım. Bugün büyük kurumların stratejiyi nasıl sonuca dönüştürdüğü üzerine çalışıyorum. Yönetim ekiplerine mühendislik disiplini ve sistem düşüncesi getiriyorum.",
      "Üst yönetim, 12 grup yöneticisi ve 40'tan fazla birim yöneticisi için kurumsal bir OKR yapısı kurdum; tamamlama oranı %50'den %80'e çıktı. Gönüllü başlayan yerel bir girişimi, 12.000'den fazla çalışanı olan bir IT organizasyonunda küresel ölçekte tanınan bir dönüşüm programına taşıdım.",
      "Çalışmayı, yeni konular öğrenmeyi ve farklı departmanlardan insanlarla çözüm aramayı severim. Üstlendiğim her işe o işin mini CEO'su gibi yaklaşırım."
    ],
    stationsTitle: "Deneyim",
    stations: [
      { period: "2023'ten beri", role: "Strateji Yöneticisi (IT)", company: MERCEDES_BENZ },
      { period: "2022 – 2023", role: "Yalın Çevik Mükemmeliyet Merkezi Yöneticisi (IT)", company: MERCEDES_BENZ },
      { period: "2018 – 2022", role: "SRM Uzman Süreç Yöneticisi (IT)", company: MERCEDES_BENZ },
      { period: "2016 – 2018", role: "Proje Mühendisi, Otobüs Geliştirme İç Donanım", company: MERCEDES_BENZ },
      { period: "2013 – 2016", role: "Şef Mühendis Yardımcısı ve Takım Lideri", company: MB_TECHNOLOGY },
      { period: "2011 – 2013", role: "Proje Mühendisi", company: MB_TECHNOLOGY }
    ]
  },
  skills: {
    title: "Beceriler",
    groups: [
      {
        title: "Strateji ve dönüşüm",
        items: [
          "Strateji yönetimi",
          "OKR kurulumu",
          "Stratejik yönetişim",
          "Üst yönetim raporlaması",
          "Kurumsal dönüşüm",
          "İşletim modeli tasarımı",
          "Paydaş yönetimi"
        ]
      },
      { title: "Araçlar", items: ["Power BI", "SQL", "Python", "SAP", "Siemens NX", "CATIA V5"] },
      { title: "Diller", items: ["Türkçe (ana dil)", "İngilizce (C1)", "Almanca (B2)"] },
      {
        title: "Sertifikalar",
        items: [
          "Leading SAFe® Agilist",
          "PSPO I",
          "ICP-ACC",
          "ICP-ATF",
          "CBAP",
          "ITIL 4 Managing Professional",
          "ITIL 4 Foundation",
          "SQL for Data Analysis",
          "Python for Data Science"
        ]
      }
    ]
  },
  projects: {
    title: "Öne çıkan çalışmalar",
    items: [
      {
        title: "Kurumsal OKR yapısı",
        text: "Üst yönetimden birim yöneticilerine kadar ortak bir OKR yapısı ve düzenli takip ritmi kurdum. Tamamlama oranı birkaç dönem içinde %50'den %80'e yükseldi."
      },
      {
        title: "Projeden ürüne dönüşüm",
        text: "Türkiye'de 7 kişilik bir ekip kurdum ve ekiplerin işi proje olarak mı ürün olarak mı yöneteceğine karar vermesini sağlayan Product Readiness Assessment yöntemini geliştirdim. Çalışma yaklaşık 500.000 € ek yerel değere katkı sağladı."
      },
      {
        title: "Horizon 2020",
        text: "Çok katmanlı plastiklerin geri dönüşümü için AB başvurusunu yönettim. 5,7 milyon €'luk projede 262.500 € geri ödemesiz destek aldık. Mercedes-Benz Türk otobüs geliştirmenin fon alan ilk AB projesi oldu."
      },
      {
        title: "Patent (2021)",
        text: "Toplu taşıma araçlarında ekran montajı için modüler bağlantı mekanizması. Mercedes-Benz Türk A.Ş."
      }
    ]
  },
  education: {
    title: "Eğitim",
    items: [
      {
        degree: "Doktora adayı, Makine Mühendisliği",
        school: "İstanbul Üniversitesi",
        period: "2016 – 2021",
        detail: "Dersleri tamamladım ve yeterlik sınavını geçtim. Araştırma alanı: teknik inovasyon ve sürdürülebilir mühendislik."
      },
      {
        degree: "Yüksek lisans, Makine Mühendisliği",
        school: ISTANBUL_TECHNICAL_UNIVERSITY,
        period: "2012 – 2015",
        detail: "Tez: şehir içi otobüslerde tekstil hava kanalı tasarımı ve analizi."
      },
      {
        degree: "Lisans, Makine Mühendisliği",
        school: ISTANBUL_TECHNICAL_UNIVERSITY,
        period: "2006 – 2011",
        detail: "Tez: gövde borulu ısı değiştirici tasarımı, analizi ve optimizasyonu."
      },
      {
        degree: "Erasmus, Makine Mühendisliği",
        school: "Hochschule Bremen, Almanya",
        period: "2009 – 2010",
        detail: "Lisans eğitimi sırasında değişim programı."
      }
    ]
  },
  contact: {
    eyebrow: "İletişim",
    title: "Bana doğrudan",
    emphasis: "yazın",
    directText: "LinkedIn veya e-posta üzerinden ulaşabilirsiniz."
  }
};
