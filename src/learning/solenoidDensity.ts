import type { WorkedExample } from "./guides/types";

export const vacuumPermeability = 4 * Math.PI * 1e-7;
export const solenoidDensityTitle = "Bobinde sarım yoğunluğu alanı nasıl değiştirir?";
export const solenoidDensityExampleTitle = "Sarım ve uzunluk birlikte ikiye katlanırsa";
export const solenoidDensityQuestion = "miknatislar-ve-manyetik-alan-q9";
export const solenoidCases = [
  { label: "250 sarım ve 0,20 m", turns: 250, length: .2 },
  { label: "500 sarım ve 0,20 m", turns: 500, length: .2 },
  { label: "500 sarım ve 0,40 m", turns: 500, length: .4 },
] as const;

export function longSolenoidField(turns: number, length: number, current: number) {
  return vacuumPermeability * (turns / length) * current;
}

const example: WorkedExample = {
  title: solenoidDensityExampleTitle,
  prompt: "Hava çekirdekli uzun bobinde 2 A akım, 250 sarım ve 0,20 m uzunluk var. İkinci bobin 500 sarım, 0,40 m ve aynı akımda. Orta bölümdeki alan büyüklükleri nasıl karşılaştırılır?",
  strategy: "Her bobinde önce bir metreye düşen sarım sayısını hesapla.",
  steps: [
    { label: "İlk sarım yoğunluğu", expression: "n₁ = 250/0,20 = 1.250 sarım/m", explanation: "Toplam sarım N’yi sarımların yayıldığı L uzunluğuna böl." },
    { label: "İkinci sarım yoğunluğu", expression: "n₂ = 500/0,40 = 1.250 sarım/m", explanation: "Sarım sayısı ve uzunluk aynı oranda arttı." },
    { label: "Alanları karşılaştır", expression: "B₁ = B₂ ≈ 3,14 mT", explanation: "Ortam ve akım da aynı. İki ideal bobinin orta bölgesindeki alan eşittir.", figureTitle: solenoidDensityExampleTitle },
  ],
  answer: "İki bobinin orta bölgesindeki alan büyüklükleri eşittir.",
  check: "500 sarımı 0,40 yerine 0,20 m boyunca sarsaydın yoğunluk ve alan iki katına çıkardı.",
  pitfall: "N iki kat yazınca L’nin aynı kalıp kalmadığını kontrol et.",
};

export const solenoidDensitySupplement = {
  title: solenoidDensityTitle,
  figureTitle: solenoidDensityTitle,
  paragraphs: [
    "Uzun bobinin uçlarından uzakta alan çizgileri yaklaşık paralel ve eksen boyunca yönlüdür. Dışarıdaki alan, gerçek sonlu bobinde kutuplar arasında döner. Uzun hava çekirdekli modelin orta bölümünde B ≈ μ₀(N/L)I kullanılır.",
    "İkinci durumda sarım sayısı iki kat, uzunluk aynı. Üçüncü durumda ikisi de iki kat. Geometriyi seç ve akımı değiştir. Alandaki değişim N, L ve I’nin birlikte sonucu.",
    "Demir çekirdek alanı değiştirebilir. Model hava çekirdeğine ve yeterince uzun bobinin orta bölümüne aittir. Uçta, kısa bobinde veya farklı çekirdekte bu değeri doğrudan kullanma.",
  ],
  summary: "İç alan uzun bobin modelinde sarım yoğunluğu N/L ve akımla doğru orantılıdır. N ile L aynı ölçüde artarsa, diğer koşullar sabitken alan aynı kalır.",
  examples: [example],
  appendSection: true as const,
};
