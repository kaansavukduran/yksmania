import type { GuideSection } from "./guides/types";

export const maizeGibberellinTitle = "Dört mısır grubunda giberellin etkisini karşılaştır";
export const gibberellinResultsTitle = "Mesokotil uzunluğu ve çıkış oranını ayrı oku";
export const cytokininBudTitle = "Yaprak koltuğunda bir yan sürgünün gelişimi";
export const waterStressHormoneTitle = "Su kısıtında ABA’nın stoma yanıtı";
export const gibberellinStudyUrl = "https://doi.org/10.3390/cimb45010015";

const results: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Grup", "Mesokotil uzunluğu", "Çıkış oranı"],
  rows: [
    ["Kontrol (CK)", "Karşılaştırma grubu", "Karşılaştırma grubu"],
    ["PP333", "Kontrolden daha kısa", "Ortalama daha düşük. Kontrolden anlamlı fark gösterilmemiş."],
    ["20 mg/L GA₃", "Kontrolden daha uzun", "Kontrolden anlamlı derecede daha yüksek"],
    ["50 mg/L GA₃", "Kontrolden daha uzun", "Ortalama daha yüksek. Kontrolden anlamlı fark gösterilmemiş."],
  ],
};

export const plantHormoneSupplements = [
  {
    title: maizeGibberellinTitle, figureTitle: maizeGibberellinTitle, appendSection: true as const,
    paragraphs: [
      "Araştırmacılar aynı tatlı mısır hattının (Ltx05) tohumlarını yedi gün karanlıkta dört grupta izledi. CK, GA₃ verilmeyen kontrol. PP333, giberellin üretimini baskılayan bir madde. Diğer iki gruba bir giberellin olan GA₃ farklı derişimlerde verilmiş.",
      "Mesokotil, mısır embriyosunda tohum yaprağının bağlandığı düğümle onun üstündeki koruyucu kılıfın tabanı arasında kalan bölümdür. Uzadığında genç sürgünün yukarı taşınmasına katkı verir. Tohumun su alması ve kökçüğün çıkması çimlenmeyle ilgilidir. Fidenin çıkış oranı ayrı bir ölçümdür.",
    ],
    summary: "Aynı mısır hattının dört grubunu ve 5 cm ölçeği karşılaştır. Fotoğrafta bazı fidelerin uzama farkı görülür. Çıkış oranı on deney tekrarından hesaplanmıştır.",
  },
  {
    title: gibberellinResultsTitle, paragraphs: [
      "Şekil 4B’de her ölçümün sütunları kendi ölçeğinde okunur. Aynı ölçümde ortak harfi bulunan iki grup arasında araştırmacılar anlamlı fark göstermemiş. Daha uzun mesokotil, tek başına daha çok fidenin çıktığını göstermez.",
      "Giberellinler bazı türlerde gövde ve yaprak büyümesine, tomurcuklanmaya, çiçeklenmeye veya meyve gelişimine katılır. Genç yapraklar, kökler ve embriyo üretim yerleri arasındadır. Bazı meyve çeşitlerinde uygun uygulama meyveyi büyütebilir veya döllenme olmadan meyve oluşumuna katkı verebilir. Mısır deneyinde bu özellikler ölçülmemiştir.",
    ], table: results, appendSection: true as const,
    summary: "20 ve 50 mg/L GA₃ gruplarının mesokotilleri kontrolden daha uzun. Çıkış oranında kontrolle anlamlı fark yalnız 20 mg/L grubunda gösterilmiş. Daha yüksek doz otomatik olarak daha büyük etki anlamına gelmez.",
  },
  {
    title: cytokininBudTitle, figureTitle: cytokininBudTitle, appendSection: true as const,
    paragraphs: [
      "Fotoğrafta yaprakların gövdeyle birleştiği iki noktaya bak. Birinde koltuk tomurcuğu kapalı, diğerinde yan sürgün gelişmiş. Bu bir dal gözlemidir. Sitokinin verilmiş bir grup, kontrol ya da hormon ölçümü yoktur.",
      "Kökler, embriyo ve gelişen meyve gibi dokular sitokinin üretebilir. Kök kökenli sitokininin yukarı taşınmasında ksilem rol alabilir. Sitokinin uygun dokuda hücre bölünmesine, sürgün gelişimine ve yaraların onarımına katılır. Bazı yapraklarda yaşlanmayı geciktirir ve bazı bağlamlarda besinlerin gelişen dokulara taşınmasını veya çimlenmeyi etkileyebilir.",
    ],
    summary: "Koltuk tomurcuğu yaprağın gövdeye bağlandığı yerde bulunur. Bu fotoğrafta hormon ölçümü yoktur. Sitokininin etkisini sınamak için aynı koşullarda yetiştirilen karşılaştırma grupları gerekir.",
  },
  {
    title: waterStressHormoneTitle, figureTitle: waterStressHormoneTitle, appendSection: true as const,
    paragraphs: [
      "Absisik asit (ABA) çeşitli dokularda üretilir ve ksilem ya da floemle taşınabilir. Su stresi altında stomanın kapanmasına katkı sağlar. İyon ve su kaybeden bekçi hücrelerinin turgoru düştüğünde açıklık daralır ve yapraktan su kaybı azalabilir.",
      "Dormansi, tohumun veya tomurcuğun büyümeye geçmediği dinlenme durumudur. ABA bu durumun oluşmasına ve sürmesine katkı verir. Bazı türlerde mevsim ve çevre koşulları değiştikçe ABA ve giberelline verilen yanıt da değişir. Bir tohumun çimlenmesini tek bir hormona veya su alımına bağlamak yeterli değildir.",
    ],
    summary: "Su stresinde ABA stoma açıklığının daralmasına katkı verir. Tohumda ABA dormansiyi destekler. Giberellin bazı koşullarda bu sürecin sona ermesine katkı verir.",
  },
];
