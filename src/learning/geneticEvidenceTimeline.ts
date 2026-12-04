import type { GuideSection } from "./guides/types";

export const geneticEvidenceTitle = "Kanıt hangi soruyu cevaplıyor?";

export const geneticEvidenceCases = [
  {
    year: "1869",
    author: "Miescher",
    question: "Çekirdekte yeni bir madde var mı?",
    evidence: "Fosforca zengin\nçekirdek maddesi",
    conclusion: "Yeni bir madde\nayırt edildi",
    detail: "Miescher fosforca zengin bir madde ayırdı. Bu maddeye nüklein dedi. Maddenin bulunması, kalıtımdaki işlevinin gösterilmesinden önce gelir.",
  },
  {
    year: "1928",
    author: "Griffith",
    question: "Bir özellik başka bir hücreye geçebilir mi?",
    evidence: "Kalıcı özellik\ndeğişimi",
    conclusion: "Bir özellik\naktarılabilir",
    detail: "Araştırma bir özelliğin aktarılabildiğini gösterdi. Bu sonucun hangi kimyasal maddeye bağlı olduğu henüz belirlenmemişti.",
  },
  {
    year: "1944",
    author: "Avery, MacLeod, McCarty",
    question: "Aktarımda hangi molekül gerekli?",
    evidence: "DNA bütünlüğüne\nbağlı sonuç",
    conclusion: "DNA’nın rolü için\nkimyasal kanıt",
    detail: "Ekip aynı özelliğin aktarılmasında DNA bütünlüğünün gerekli olduğunu gösteren sonuçlar elde etti. Böylece olguyu açıklayabilecek kimyasal bileşen belirginleşti.",
  },
  {
    year: "1952",
    author: "Hershey ve Chase",
    question: "Kalıtımda DNA mı, kılıf mı izleniyor?",
    evidence: "Hücreyle birlikte\nizlenen DNA işareti",
    conclusion: "Faj örneğinde DNA\nkalıtsal bilgi taşır",
    detail: "İzlenen DNA işaretinin büyük bölümü hücrelerle birlikte bulundu. Protein kılıfı işaretinin büyük bölümü başka kısımdaydı. Bu fark, çalışılan örnekte kalıtsal bilginin DNA ile ilişkisini destekledi.",
  },
  {
    year: "1953",
    author: "Franklin, Gosling ve DNA modeli",
    question: "DNA hangi üç boyutlu düzene sahip?",
    evidence: "Kırınım ve\nbaz bileşimi",
    conclusion: "Çift sarmal\nmodeli",
    detail: "Franklin ve Gosling’in X ışını kırınımı verisi düzen ve boyut hakkında ipucu verdi. Chargaff’ın baz bileşimi bulguları eşleşme modelini destekledi. Watson ve Crick iki iplikli bir yapı önerdi.",
  },
] as const;

const geneticEvidenceTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Yıl ve araştırmacı", "Soru", "Kanıtın taşıdığı sonuç"],
  rows: geneticEvidenceCases.map(item => [`${item.year} · ${item.author}`, item.question, item.conclusion.replace("\n", " ")]),
};

export const geneticEvidenceSupplement = {
  title: geneticEvidenceTitle,
  figureTitle: geneticEvidenceTitle,
  appendSection: true as const,
  table: geneticEvidenceTable,
  paragraphs: ["Her adımda önce soruyu, sonra gözlemi oku. Bir maddenin bulunması, bir özelliğin taşınması, taşıyıcının kimliği ve molekülün yapısı farklı türde kanıt ister. Sonraki çalışma önceki sonucun açık bıraktığı bir soruya yeni veri ekleyebilir."],
  summary: "Gözlemden yalnız eldeki verinin desteklediği sonucu çıkar. Maddenin kimliği, işlevi ve yapısı ayrı sorulardır.",
};
