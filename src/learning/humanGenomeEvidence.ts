import type { GuideSection } from "./guides/types";

export const genomeProjectTitle = "Genom projesi neyi haritalar?";
export const modelOrganismTitle = "Model organizmayı neden seçeriz?";

export const humanGenomeProjectSource = {
  label: "NHGRI · İnsan Genom Projesi ve referans diziler",
  url: "https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genome-project",
};

export const genomeMilestones = [
  {
    year: 1990, label: "Proje başladı", kind: "Proje başlangıcı",
    evidence: "Uluslararası ekipler insan genomunun haritasını ve bir referans diziyi oluşturmak için çalışmaya başladı.",
  },
  {
    year: 2000, label: "Çalışma taslağı", kind: "İlk taslak",
    evidence: "Açıklanan taslak genomun yaklaşık %90’ını kapsıyordu. Dizide 150 binden fazla boşluk vardı.",
  },
  {
    year: 2003, label: "Proje tamamlandı", kind: "Daha kapsamlı referans",
    evidence: "NHGRI’nin karşılaştırmasında kapsama yaklaşık %92’ye çıktı. Boşluk sayısı 400’ün altına indi. Zor bölgeler sonraki çalışmalara kaldı.",
  },
  {
    year: 2022, label: "T2T referansı", kind: "Daha önce boş kalan bölgeler",
    evidence: "T2T-CHM13, model aldığı genomdaki otozomların ve X kromozomunun dizisini bir araya getirdi. Bu referansta Y kromozomu yoktu.",
  },
  {
    year: 2023, label: "Tam Y dizisi", kind: "Ayrı Y kromozomu çalışması",
    evidence: "T2T ekibi ayrı bir örnekten insan Y kromozomunun ilk tam dizisini yayımladı. Referanslar insan topluluklarındaki bütün çeşitliliği tek başına temsil etmez.",
  },
] as const;

const modelOrganisms: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Model", "Hangi soru için?", "Yorumu ne sınırlar?"],
  rows: [
    ["Maya · Saccharomyces cerevisiae", "Hücre döngüsünün ortak özellikleri", "Tek hücrelidir. İnsan organlarının etkileşimini göstermez."],
    ["Meyve sineği · Drosophila melanogaster", "Vücut planının gelişimi ve kalıtım ilişkileri", "Bir omurgalının bütün gelişimini temsil etmez."],
    ["Arabidopsis thaliana", "Bir çiçekli bitkide gelişim ve gen işlevi", "Sonucu başka bir bitki türüne aktarırken yeniden sınamak gerekir."],
  ],
};

const classicalExamples: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Örnek", "Neyden yararlanılır?", "Gözlenen sonuç"],
  rows: [
    ["Yoğurt üretimi", "Bakterilerin olağan metabolizması", "Süt asitlenir ve kıvamı değişir."],
    ["Yapay seçilim", "Bireyler arasındaki kalıtsal farklar", "Seçilen özelliğin görülme sıklığı nesiller boyunca değişebilir."],
    ["Melezleme", "İki ebeveynin yavruya aktardığı gen çeşitleri", "Yavrular yeni özellik birleşimleri gösterebilir."],
  ],
};

export const humanGenomeSupplements = [
  {
    title: "Klasik uygulama ve kontrollü seçim",
    paragraphs: [],
    table: classicalExamples,
    summary: "Yoğurtta gözlenen değişim üretim sırasında gerçekleşir. Yapay seçilim kalıtsal özelliklerin görülme sıklığını nesiller içinde etkiler.",
  },
  {
    title: modelOrganismTitle,
    paragraphs: [],
    table: modelOrganisms,
    summary: "Önce araştırma sorusunu belirle. Sonra bu soruyu hangi canlının hangi özelliğinin açıklayabildiğini düşün.",
  },
  {
    title: genomeProjectTitle,
    figureTitle: genomeProjectTitle,
    paragraphs: [],
    summary: "1990’da başlayan proje 2003’te tamamlandı. 2022 ve 2023 çalışmaları bazı dizileme boşluklarını daha sonra kapattı. Referans dizi bir karşılaştırma temelidir.",
  },
];
