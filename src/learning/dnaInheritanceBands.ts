export const inheritanceBandsTitle = "Üç DNA eşlenme modelini bantlardan ayır";

export const bandModels = ["Korunumlu", "Yarı korunumlu", "Dağınık"] as const;

export function inheritanceBands(model: number, generation: number) {
  if (generation === 0) return [{ heavyShare: 1, moleculeShare: 1 }];
  const retained = 2 ** -generation;
  if (model === 0) return [{ heavyShare: 0, moleculeShare: 1 - retained }, { heavyShare: 1, moleculeShare: retained }];
  if (model === 2) return [{ heavyShare: retained, moleculeShare: 1 }];
  const mixed = 2 * retained;
  return mixed === 1 ? [{ heavyShare: 0.5, moleculeShare: 1 }] : [{ heavyShare: 0, moleculeShare: 1 - mixed }, { heavyShare: 0.5, moleculeShare: mixed }];
}

export const inheritanceBandsSupplement = {
  title: inheritanceBandsTitle,
  figureTitle: inheritanceBandsTitle,
  appendSection: true as const,
  paragraphs: [
    "Ağır ve hafif terimleri DNA bantlarının göreli yoğunluğunu anlatır. Aynı ağır başlangıçtan üç eşlenme varsayımının ne beklediğini karşılaştır. Bant konumu ağır bileşenin payına, bant kalınlığı o gruptaki DNA moleküllerinin payına karşılık gelir.",
    "İlk kuşakta ara yoğunlukta tek bant gözlendi. İkinci kuşakta ara ve hafif iki ayrı bant görüldü. İlk sonuç başta hafif ve ağır iki bant bekleyen korunumlu varsayımla uyuşmaz. İkinci sonuç bütün moleküller için tek ara bant bekleyen dağınık varsayımla uyuşmaz. İki gözlem birlikte yarı korunumlu modeli destekler.",
  ],
  summary: "Yarı korunumlu modelde yeni DNA’nın her çift zinciri bir önceki ipliği korur. İlk kuşaktaki tek ara bant ve ikinci kuşaktaki iki bant birlikte yorumlanır.",
};
