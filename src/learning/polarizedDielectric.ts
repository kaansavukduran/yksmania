import type { WorkedExample } from "./guides/types";

export const polarizedDielectricTitle = "Kutuplanan kâğıt neden tarağa çekilir?";
export const polarizedDielectricExampleTitle = "Dört ve altı santimetrede iki kuvvet";
export const dipoleSeparationCm = 2;
const rodCharge = 10e-9;
const poleCharge = 2e-9;
const coulombConstant = 9e9;

export function polarizedDielectricForces(nearCm: number) {
  const farCm = nearCm + dipoleSeparationCm;
  const forceInMillinewtons = (distanceCm: number) => 1000 * coulombConstant * rodCharge * poleCharge / (distanceCm / 100) ** 2;
  const attraction = forceInMillinewtons(nearCm);
  const repulsion = forceInMillinewtons(farCm);
  return { nearCm, farCm, attraction, repulsion, netAttraction: attraction - repulsion };
}

const sample = polarizedDielectricForces(4);
export const formatDipoleForce = (value: number) => value.toLocaleString("tr-TR", { minimumFractionDigits: 4, maximumFractionDigits: 4 });

const example: WorkedExample = {
  title: polarizedDielectricExampleTitle,
  prompt: "Kâğıdı temsil eden nötr kutup çiftinde tarağa yakın uç 4 cm, uzak uç 6 cm mesafede. Uç yükleri eşit büyüklükte ve zıt işaretli. Çekim 0,1125 mN ve itme 0,0500 mN ölçülse çift hangi yöne çekilir?",
  strategy: "Tarağa doğru yönü pozitif seç. Kâğıdın iki ucuna uygulanan kuvvetleri aynı eksende topla.",
  steps: [
    { label: "İki okun yönünü izle", explanation: "Zıt işaretli yakın kutup tarağa çekilir. Aynı işaretli uzak kutup taraktan uzağa itilir." },
    { label: "Küçük oku büyükten çıkar", expression: `${formatDipoleForce(sample.attraction)} − ${formatDipoleForce(sample.repulsion)} = ${formatDipoleForce(sample.netAttraction)} mN`, explanation: "Net kuvvet tarağa doğrudur. Açılan modeldeki uzaklık 4 cm iken okları ve sonucu karşılaştır.", figureTitle: polarizedDielectricExampleTitle },
  ],
  answer: "Net kuvvet 0,0625 mN ve tarağa doğrudur.",
  check: "Çiftin toplam yükü sıfır. Dış kaynak iki kutba farklı uzaklıkta olduğundan kuvvetleri birbirini dengelemez.",
  pitfall: "Zıt yük işaretlerinin toplamı sıfır diye kuvvetleri de sıfır sayma.",
};

export const polarizedDielectricSupplement = {
  title: polarizedDielectricTitle,
  figureTitle: polarizedDielectricTitle,
  paragraphs: [
    "Negatif yüklenmiş tarak nötr kâğıda değmeden yaklaşır. Kâğıttaki bağlı yüklerin dağılımı biraz kayar veya moleküller yönlenir. Tarağın yakınında pozitif, uzak tarafında negatif bölge ağırlık kazanır. Kâğıdın net yükü sıfır kalır.",
    "Tarak yakın bölgeyi çeker, uzak bölgeyi iter. Elektriksel kuvvet uzaklığın karesiyle azaldığı için yakın tarafın çekimi baskın gelir. Benzer kutuplanma yünle sürtülmüş balonun duvara çekilmesine katkıda bulunabilir.",
    "Çizim bir kâğıt parçasının tamamı yerine zıt işaretli iki eşit yükten oluşan tek bir kutup çifti gösteriyor. Sayılar öğretim örneğidir. Gerçek yalıtkanda kutuplanmanın büyüklüğü alan ve malzemeyle değişir.",
  ],
  summary: "Net yük sıfır kalabilir. Eşit büyüklükteki iki zıt kutuptan yakın olan daha güçlü çekilir.",
  table: {
    headers: ["Yakın uç", "Uzak uç", "Çekim", "İtme", "Tarağa net"],
    rows: [4, 6, 8].map(distance => {
      const result = polarizedDielectricForces(distance);
      return [`${result.nearCm} cm`, `${result.farCm} cm`, ...[result.attraction, result.repulsion, result.netAttraction].map(value => `${formatDipoleForce(value)} mN`)];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
