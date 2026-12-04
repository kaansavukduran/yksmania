import type { WorkedExample } from "./guides/types";

export const forceResultantTitle = "İki kuvvetten tek bileşkeye";
export const forceResultantSolutionTitle = "Eşit ve zıt kuvvetlerde bileşke";
export const forceResultantModes = ["İki kuvvet de sağa", "Kuvvetler zıt yönlü"];
export const fixedRightForce = 8;
const blockMass = 2;

export function forceResultantAt(otherForce: number, opposite: boolean) {
  const secondForce = otherForce * (opposite ? -1 : 1);
  const net = fixedRightForce + secondForce;
  return { secondForce, net, acceleration: net / blockMass };
}

const example: WorkedExample = {
  title: "Hareketli kutuda kuvvetler dengelenirse",
  prompt: "Sürtünmesiz yatay yolda sağa 3 m/s hızla kayan 2 kg kutuya iki yatay kuvvet uygulanıyor. Biri sağa 8 N, diğeri sola 8 N. Kutu daha sonra nasıl hareket eder?",
  strategy: "Yalnız kutuya etki eden kuvvetleri topla. Net kuvvetten hızın kendisini değil, değişimini belirle.",
  steps: [
    { label: "Yönler için işaret seç", expression: "Sağ +, sol −", explanation: "İki kuvvet de aynı kutuya uygulanıyor. Yatay doğrultudaki işaretleri zıt." },
    { label: "Bileşkeyi bul", expression: "ΣF = 8 − 8 = 0 N", explanation: "İki kuvvetin toplamında yatay ok kalmaz. Düşeyde zemin ve ağırlık zaten dengede.", figureTitle: forceResultantSolutionTitle },
    { label: "Başlangıç hızını koru", expression: "a = 0, v = +3 m/s", explanation: "Hız değişmediği için kutu aynı doğrultuda aynı hızla gitmeye devam eder." },
  ],
  answer: "Kutu sağa 3 m/s sabit hızla gider.",
  check: "Aynı kuvvetler başlangıçta duran kutuya uygulansaydı kutu yerinde kalırdı.",
  pitfall: "Sıfır net kuvveti sıfır hızla karıştırmak.",
};

export const forceResultantSupplement = {
  title: forceResultantTitle,
  figureTitle: forceResultantTitle,
  paragraphs: [
    "Önce kuvvetlerin hedefini tek belirle. Üst çizimdeki iki kuvvet de 2 kg kutuya uygulanıyor. Alt çizimde bunların yerine yalnız toplam etkiyi, yani bileşkeyi göster.",
    "Sağı artı alırsan aynı yönlü büyüklükler toplanır. Zıt yönlü kuvvetlerde küçük büyüklük büyükten çıkar; yön büyük kuvvetin yönüdür. Eşit ve zıt kuvvetlerde net sıfır olur.",
    "Net kuvvet varsa ivme vardır. Net kuvvet sıfır olduğunda mevcut hız değişmez. Zıt yönde net kuvvet, hareketli cismi durana dek yavaşlatır. Kuvvet sürerse hareket tersine dönebilir.",
  ],
  summary: "Aynı hedefin işaretli kuvvetleri toplanır. Bileşke ivmenin yönünü verir.",
  examples: [example],
  appendSection: true as const,
};
