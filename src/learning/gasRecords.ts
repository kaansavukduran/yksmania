import type { WorkedExample } from "./guides/types";

export const gasRecordsTitle = "Lavoisier’nin üç kaydını karşılaştır";
export const gasSource = "Antoine Lavoisier, Elements of Chemistry, Robert Kerr çevirisi, 1790, I. kısım, VIII. bölüm, s. 83–88.";
export const gasRecords = [
  { id: "I", solid: "Katı yok", grains: 0, gas: false, pages: "83–85" },
  { id: "II", solid: "Odun kömürü", grains: 28, gas: true, pages: "85–86" },
  { id: "III", solid: "Demir", grains: 274, gas: true, pages: "88" },
] as const;

export const gasClaims = [
  "Katı eklenmeyen deneyle kömürlü deneyde gaz sonuçları farklıdır.",
  "Bu yöntemle gaz toplayabilmek için odun kömürü şarttır.",
  "II ile III arasında yalnızca katının türü değişmiştir.",
] as const;
export const verdicts = ["Destekliyor", "Çürütüyor", "Karar verilemez"] as const;
export type Claim = 0 | 1 | 2;
export type Verdict = typeof verdicts[number];

export function gasEvidence(control: boolean, iron: boolean, claim: Claim) {
  const visible = [control, true, iron];
  const rows = gasRecords.filter((_, i) => visible[i]);
  const [, coal, third] = gasRecords;
  const comparison = rows.map(r => r.id + ". " + r.solid + (r.gas ? " ile gaz toplandı." : ". Gaz toplanmadı.")).join(" ");
  let verdict: Verdict = "Karar verilemez";
  let why: string;
  if (claim === 0) {
    if (control) {
      verdict = "Destekliyor";
      why = "I’de ek gaz yok, II’de var. Diğer işlemler aynı. Böylece kömür eklemenin etkisini bu koşullarda karşılaştırabiliyoruz.";
    } else why = "Katı eklenmeyen deneyin sonucu eksik. II’yi bu deneyle karşılaştırmak için I’i aç.";
  } else if (claim === 1) {
    if (rows.some(row => row.id !== coal.id && row.gas)) {
      verdict = "Çürütüyor";
      why = "III’te kömür kullanılmadığı hâlde gaz toplandı. Bu tek karşı örnek, kömürün zorunlu olduğu iddiasını çürütür.";
    } else why = control
      ? "I ile II kömür eklenince sonucun değiştiğini gösterir. Başka bir katıyla da gaz toplanıp toplanamayacağını bu ikisinden anlayamayız."
      : "II’de kömürle gaz toplandı. Kömür olmadan ne olacağını tek kayıttan çıkaramayız.";
  } else if (iron) {
    verdict = "Çürütüyor";
    why = `Katının kütlesi de değişti. Kaynakta kömür ${coal.grains} grain, demir ${third.grains} grain. Bu iki kayıtla katı türünün etkisini tek başına ayıramayız.`;
  } else why = "III’te demir kullanıldığını biliyoruz. Kütlesini karşılaştırmak için III’ü de aç.";
  return { visible, rows, comparison, verdict, why };
}

const example: WorkedExample = {
  title: "Kontrol deneyi ile karşı örneği ayır",
  prompt: "Kömürle gaz toplandığına göre bu yöntemle gaz toplamak için mutlaka kömür mü gerekir?",
  strategy: "Bir etkenin sonucu değiştirmesiyle o etkenin zorunlu olmasını ayrı ayrı incele.",
  steps: [
    { label: "Gözlemi yaz", explanation: "II. kayıtta kömür var ve gaz toplanıyor. Bu tek gözlem başka katılar hakkında bilgi vermiyor." },
    { label: "Kontrolle karşılaştır", explanation: "I. kayıtta tüpe katı eklenmedi ve ek gaz toplanmadı. Aynı işlemlere kömür eklenince sonuç değişti." },
    { label: "Karşı örneği ara", explanation: "III. kayıtta kömür yerine demir var. Yine gaz toplanıyor." },
  ],
  answer: "Kömür zorunlu değildir. Demirli deneyde de gaz toplanmıştır.",
  check: "Demirle kömürün kütleleri farklı. Bu durum III’ün karşı örnek olmasını engellemez, fakat yalnızca katı türünün etkisini ölçmeye izin vermez.",
  pitfall: "Kömürle elde edilen bir sonucun yalnızca kömürle elde edilebileceğini sanmak.",
};

export const gasRecordsSupplement = {
  title: gasRecordsTitle, figureTitle: gasRecordsTitle, appendSection: true as const,
  paragraphs: [
    "Lavoisier, suyun basit bir madde olup olmadığını araştırırken aynı düzenekle yaptığı üç deneyi anlattı. Su buharı soğutulup yeniden sıvıya dönüştüğünde ayrıca gaz toplanıp toplanmadığını kaydetti.",
    "Bilim tarihini okurken önce yazarın ne gözlediğini bul. Sonra değişen koşulları karşılaştır. Bir iddiayı sınamak için hangi kayıt gerekli? Aşağıdaki iddialar, tarihsel anlatımı incelemek için hazırlanan özgün sorulardır.",
    gasSource,
  ],
  examples: [example],
  summary: "I ile II’de diğer işlemler aynı tutulurken kömür eklenince gaz sonucu değişir. III’te demirle de gaz toplanması, kömürün zorunlu olduğu iddiasını çürütür.",
};
