import { coulomb018 } from "./forge018Physics";
import type { WorkedExample } from "./guides/types";

export const chargedPairTitle = "Eşit olmayan yükler, eşit kuvvet okları";
export const chargedPairExampleTitle = "İki kat uzaklıkta iki eşit kuvvet";
export const chargePairs = [
  { label: "İkisi pozitif", chargeK: 2, chargeL: 1 },
  { label: "İkisi negatif", chargeK: -2, chargeL: -1 },
  { label: "Zıt işaretli", chargeK: 2, chargeL: -1 },
] as const;

export function chargedPairAt(pair: number, distanceCm: number) {
  const { chargeK, chargeL } = chargePairs[pair];
  const K = { x: 0, y: 0, microCoulomb: chargeK };
  const L = { x: distanceCm / 100, y: 0, microCoulomb: chargeL };
  const [interaction] = coulomb018([K], L, 1).contributions;
  return { chargeK, chargeL, distanceCm, forceK: interaction.reaction.x, forceL: interaction.force.x };
}

export function chargeTextInMicro(value: number) {
  return `${value < 0 ? "−" : "+"}${Math.abs(value)} μC`;
}

export function formatPairForce(magnitude: number) {
  return Math.abs(magnitude).toLocaleString("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: 4 });
}

const example: WorkedExample = {
  title: chargedPairExampleTitle,
  prompt: "K’nın yükü +2 μC, L’nin yükü −1 μC. Aralarındaki 20 cm uzaklık 40 cm’ye çıkarılırken yükler sabit. K’ye ve L’ye uygulanan kuvvetler nasıl değişir?",
  strategy: "Önce işaretlerden çekme veya itmeye karar ver. Kuvvet büyüklüğü için uzaklık oranının karesini kullan.",
  steps: [
    { label: "Etkilediği cismi seç", explanation: "Zıt işaretli K ve L birbirine doğru kuvvet uygular. Her ok ayrı bir cisme aittir." },
    { label: "Uzaklığın karesini kullan", expression: "F₄₀ = F₂₀ × (20 / 40)² = 0,45 / 4 = 0,1125 N", explanation: "K’nin ve L’nin kuvvet büyüklüğü yine eşit. Oklar birbirlerine doğrudur.", figureTitle: chargedPairExampleTitle },
  ],
  answer: "K ve L üzerindeki iki kuvvet de 0,1125 N olur. Yönler birbirine doğru kalır.",
  check: "20 cm’de her iki kuvvet 0,45 N. Uzaklık iki katına çıktığında ikisi de dörtte bire düşer.",
  pitfall: "Yüklerden biri iki kat diye yalnız onun kuvvet okunu iki kat büyük çizme.",
};

export const chargedPairSupplement = {
  title: chargedPairTitle,
  figureTitle: chargedPairTitle,
  paragraphs: [
    "İki noktasal yükü sağa doğru artan bir eksende karşılaştır. İşaretleri aynı ise itme, zıt ise çekme olur. Her cisim diğerine bir kuvvet uygular. K’nin ve L’nin yükleri farklı büyüklükte olsa da kuvvet oklarının boyu eşit ve yönleri zıttır.",
    "Uzaklığı 20’den 40 cm’ye çıkarınca iki okun boyu birlikte küçülür. Kuvvetin büyüklüğü k|q₁q₂|/d². İşaretler kuvvet yönünü seçmek için kullanılır.",
    "Bir cisim için net kuvveti sorarken öteki cisme uygulanan oku ona ekleme. Yalnız aynı hedefe etkiyen kuvvetler toplanır.",
  ],
  summary: "Aynı işaret iter, zıt işaret çeker. Kuvvetlerin büyüklüğü her iki cisimde eşit, yönleri zıttır.",
  table: {
    headers: ["K ve L arasındaki uzaklık", "K üzerindeki kuvvet", "L üzerindeki kuvvet"],
    rows: [20, 30, 40].map(distance => {
      const state = chargedPairAt(2, distance);
      return [`${distance} cm`, `${formatPairForce(state.forceK)} N sağa`, `${formatPairForce(state.forceL)} N sola`];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
