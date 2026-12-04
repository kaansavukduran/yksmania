import type { GuideSection, WorkedExample } from "./guides/types";

export const snellReverseTitle = "Işının aynı yoldan geri dönmesi";
export const snellReverseSolutionTitle = "Suda 22 dereceyle geri başlayan ışın";

export const snellReverseSection: GuideSection = {
  title: snellReverseTitle,
  figureTitle: snellReverseTitle,
  paragraphs: [
    "Bir ışın havadan suya geçerken izlediği kırılma yolunu ters yönde de izleyebilir. Sudan çıkacak ışını, önceki su içi yoluna tam ters doğrultuda gönder. Bu kez sudaki eski kırılma açısı yeni geliş açısıdır.",
    "Yüzeye değme noktası ve normal aynı kalır. n₁ sin i = n₂ sin r bağıntısından, açılar sıfırdan farklıysa sin i/sin r = n₂/n₁ gelir. Yön değişince hem geliş–kırılma açıları hem iki ortamın indisleri yer değiştirir. Sıfır açıda sin 0’a bölmeden ilk bağıntıyı kullan.",
    "600 nm dalga boylu görünür ışık havadan suya girince aynı frekansta daha kısa dalga boyu taşır. Renk kimliğini yalnız ortam içindeki dalga boyunu okuyarak değiştirme. Havada yaklaşık 600 nm, n ≈ 4/3 suda yaklaşık 450 nm aynı frekanstaki ışığa karşılık gelir.",
  ],
  table: {
    layout: "table",
    headers: ["Yol", "Birinci ortam", "İkinci ortam", "Bağıl indis n₂/n₁"],
    rows: [
      ["Hava → su", "n₁ ≈ 1", "n₂ ≈ 4/3", "4/3"],
      ["Su → hava", "n₁ ≈ 4/3", "n₂ ≈ 1", "3/4"],
    ],
  },
};

export const snellReverseExample: WorkedExample = {
  title: "Sudan aynı yoldan havaya dön",
  prompt: "Havadan suya 30° ile giren bir ışın suda yaklaşık 22° ile ilerliyor. Işın suda tam ters yönde aynı sınır noktasına gönderilirse havaya hangi açıyla çıkar? Açılar normalden ölçülüyor.",
  strategy: "Aynı yolu tersten oku. Sudaki eski kırılma açısı yeni geliş açısıdır.",
  steps: [
    { label: "Sudan geliş", expression: "i ≈ 22°", explanation: "Yeni gelen ışın, önce suda giden ışının tam tersidir." },
    { label: "Havaya çıkış", expression: "(4/3) sin 22° ≈ sin 30°", explanation: "Hava tarafında normalden yaklaşık 30° ile çıkar.", figureTitle: snellReverseSolutionTitle },
  ],
  answer: "Havaya normalden yaklaşık 30° ile çıkar.",
  check: "Ters yönde suyun indisi 1. ortamda ve havanın indisi 2. ortamdadır.",
  pitfall: "30°’yi sudaki yeni geliş açısı sanmak.",
};
