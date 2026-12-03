import type { GuideSection } from "./guides/types";

export const stomaClosureTitle = "İyon çıkışından stomanın kapanmasına";
export const sunkenPoreTitle = "Yaprak kesitinde gömülü stomayı bul";
export const transpirationFactorsTitle = "Terlemede yapıyı çevre koşulundan ayır";

export const stomaClosureSteps = [
  {
    title: "Açık gözenek", opening: 1,
    detail: "Başlangıçta bekçi hücrelerinde turgor var ve aradaki gözenek açık.",
  },
  {
    title: "İyon çıkışı", opening: 1,
    detail: "Su stresiyle ilişkili bir ABA sinyali, bekçi hücrelerinde iyon çıkışını başlatabilir. Modelde açıklık başlangıçta korunur.",
  },
  {
    title: "Su çıkışı", opening: 0.45,
    detail: "İyon kaybı hücre içindeki çözünenlerin su potansiyeline katkısını daha az negatif yapar. Su dışarı çıkabilir ve turgor düşer.",
  },
  {
    title: "Kapalı gözenek", opening: 0,
    detail: "Bekçi hücrelerinin iç çeperleri modelde birbirine değer. Gözenek kapandığında bu yoldan su buharı çıkışı sınırlanır.",
  },
];

const contextFactors: GuideSection["table"] = {
  layout: "table", rowHeaders: true, headers: ["Etken", "Örnek", "Karşılaştırmada denetle"],
  rows: [
    ["Yapı", "Kütikula, tüyler, yaprak alanı, stomanın yoğunluğu ve yeri.", "Bitki türü, yaprak yaşı ve o anda açık olan stoma miktarı."],
    ["Çevre", "Işık, sıcaklık, nem, rüzgâr, CO₂ ve topraktaki kullanılabilir su.", "Tek bir etkeni değiştir ve diğerlerini aynı tutmaya çalış."],
  ],
};

export const stomaClosureSupplements = [
  {
    title: stomaClosureTitle, figureTitle: stomaClosureTitle, appendSection: true as const,
    paragraphs: [
      "Kuraklıkta etkili olabilen absisik asit, kısaca ABA, bir bitki hormonudur. Bekçi hücresinde sinyal yolları ve iyon kanalları üzerinden çalışır. Kapanmayı yalnız hücrenin asitleşmesiyle açıklamak doğru olmaz. İyon ve su kaybı turgoru düşürünce gözenek daralabilir.",
      "Birçok türde karanlık veya yaprak içi CO₂ artışı da açıklığı azaltabilir. Yeterli ışıkta mezofil fotosentezi yaprak içi CO₂’yi düşürebilir. Işık aynı zamanda bekçi hücresinde doğrudan algılanabilir. Nişasta ve şeker metabolizması çözünenlerin ayarlanmasına katkı yapar. Kapanma için tek neden olarak nişastayı seçme.",
      "Sıcaklık artınca terlemenin ne olacağını belirlemek için yaprak sıcaklığı, nem ve su durumu da gerekir. Çok sıcak havada bazı bitkiler su kaybını azaltacak biçimde stomayı kapatabilir. CAM bitkilerinin gece açılabilen stomaları, ışık ve karanlık ilişkisinin bütün türlerde aynı olmadığını gösterir.",
    ],
    summary: "Bazı koşullarda ABA, iyon çıkışına ve ardından su çıkışına yol açar. Turgor azalınca gözenek daralır.",
  },
  {
    title: sunkenPoreTitle, figureTitle: sunkenPoreTitle, appendSection: true as const,
    paragraphs: [
      "Bu 400× enine kesit zakkum yaprağının alt yüzüne ait. Yüzeyin içine doğru uzanan açık renkli bir boşluk ve onu döşeyen hücreler seçiliyor. Stomalar bu çöküntünün iç yüzünde bulunabilir. Bazı tüyler boşluğun içine uzanır.",
      "Gömülü konum, gözenek ile dış hava arasındaki yolu değiştirir. Su buharı farkına, tüylerin yerleşimine ve gözenek açıklığına bağlı olarak etkisi değişebilir. Kesit bize yeri gösterir, tek başına bir terleme hızı vermez.",
    ],
    summary: "Alt epidermisi izle ve yüzeyin içine doğru açılan çöküntüyü bul. Stomaların yeri, buharın dış havaya izleyeceği yolu etkileyebilir.",
  },
  {
    title: transpirationFactorsTitle, table: contextFactors, appendSection: true as const,
    paragraphs: [
      "Kütikula yaprak yüzeyinden su kaybına karşı bir engeldir. Bazı yaprak tüyleri yüzeydeki hava tabakasını değiştirir. Büyük yaprak alanı, çok stoma veya fazla emici tüy her koşulda aynı oranda daha çok terleme demek değildir.",
    ],
    summary: "Önce bitkiye ait yapıyı gözle, sonra ölçüm anındaki çevreyi belirt. Aynı anda değişen iki etkenin etkisini ayrı ayrı çıkaramazsın.",
  },
];
