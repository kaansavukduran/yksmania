import { divisionChoiceCases, primePairCases } from "../numberConditionCases";
import { A, B, T, mk } from "./biologyFigures060Kit";

export const primePairFigure = mk({
  h: 213,
  caption: "Bir x ve y çifti seç. Birinci ve ikinci eşitlikten ayrı ayrı bulunan z değerlerini karşılaştır.",
  alt: "İki kutu, aynı asal x ve y çifti için iki eşitlikten hesaplanan z değerlerini gösterir. Uyuşma durumu metin olarak da okunur.",
  steps: primePairCases.map(({ x, y }) => `x = ${x}, y = ${y}`),
  draw: (_value, step) => {
    const row = primePairCases[step] ?? primePairCases[0];
    const tone = row.agrees ? "c" : "warn";
    return { els: [
      T(131, 43, "İlk eşitlik", "c", { bold: true }),
      T(401, 43, "İkinci eşitlik", "c", { bold: true }),
      ...B(131, 100, `z = ${row.fromFirst}`, { w: 156, tone, bold: true }),
      ...B(401, 100, `z = ${row.fromSecond}`, { w: 156, tone, bold: true }),
      T(266, 176, row.agrees ? "İki sonuç aynı" : "Sonuçlar farklı", "c", { bold: true }),
    ], readout: [
      `Birinci eşitlik z = ${row.fromFirst}. İkinci eşitlik z = ${row.fromSecond}.`,
      row.agrees ? "İki eşitlik aynı z’yi veriyor. Şimdi asal ve farklı olma koşullarını denetle."
        : "Bu x ve y çifti iki eşitliği birlikte sağlayamaz.",
    ] };
  },
});

export const divisionChoiceFigure = mk({
  h: 209,
  caption: "Bölünen sayının 2 ve 5 koşullarını seç. Eşitliği çözdükten sonra adayı seçtiğin durumda yeniden denetle.",
  alt: "Solda eşitlikten gelen aday sayı, sağda seçilen bölünebilme koşullarına uyup uymadığı var. Aday bulunmayan durumda sonuç ayrıca okunur.",
  steps: divisionChoiceCases.map(({ label }) => label),
  draw: (_value, step) => {
    const row = divisionChoiceCases[step] ?? divisionChoiceCases[0];
    const equation = T(266, 43, "F₂(n) + F₅(n) = 14", "c", { bold: true });
    if (row.candidate === null) return {
      els: [equation, ...B(266, 125, "0 + 0 = 0", { w: 196, bold: true, tone: "warn" })],
      readout: ["İki işlem de sıfır verir. Toplam 14 olamaz."],
    };
    return { els: [
      equation,
      ...B(126, 125, `Aday ${row.candidate}`, { w: 175, bold: true }),
      A(227, 125, 298, 125, "muted"),
      ...B(404, 125, row.works ? "Koşula uyuyor" : "Uygun sayı yok", { w: 184, tone: row.works ? "c" : "warn", bold: true }),
    ], readout: [
      row.works ? `${row.candidate} seçilen koşulu ve eşitliği sağlıyor.` : `${row.candidate} seçilen koşulu sağlamıyor. Yeniden bölünebilirliğine bak.`,
    ] };
  },
});
