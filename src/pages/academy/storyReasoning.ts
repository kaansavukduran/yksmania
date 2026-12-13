import type { Episode } from "./course";

export function reasoningFor(
  episode: Episode,
  options: Episode["challenge"]["answers"],
) {
  const { challenge, method } = episode;
  // Never derive answer positions from the original array. Each retry shuffles the visible options.
  const correct = options.find((item) => item.correct);
  if (!correct) throw new Error("Görevin yanıtı eksik.");
  const negative =
    /(?:değildir|çıkarılamaz|ulaşılamaz|olamaz|yanlıştır|söylenemez|beklenmez|göstermez)\s*\?$/iu.test(
      challenge.question,
    );
  const hint = negative
    ? "Soru olumsuz bir koşul arıyor. İki seçenek seç. Hangisi verilen bilgiyle çelişiyor veya bilgiden çıkarılamıyor?"
    : challenge.table
      ? "Önce satır başlığını, sonra sütun başlığını oku. İki seçeneği sınamak için hangi hücreleri karşılaştırman gerekiyor?"
      : challenge.figure
        ? "Şekilde sorulan büyüklüğü ya da ilişkiyi bul. İki seçenek seç. Hangisini şeklin üzerindeki bir işaretle sınayabilirsin?"
        : "İki seçeneği yan yana koy. Aralarında değişen ifadeyi bul. Sorunun hangi koşulu bu farkı önemli kılıyor?";
  return {
    hint,
    choices: options.map((o) => o.label),
    rule: method,
    branches: [...options.filter((o) => !o.correct), correct].map(
      ({ label, feedback, correct }) => ({
        label,
        feedback,
        verdict: correct ? "Koşula uyuyor" : "Bu seçenek elenir",
      }),
    ),
  };
}
