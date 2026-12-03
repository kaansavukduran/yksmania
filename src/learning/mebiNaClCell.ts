import type { GuideSection, WorkedExample } from "./guides/types";

export const naclCellTitle = "NaCl’de örgü, birim hücre ve 1:1 oran";
export const naclShareTitle = "Küpün sınırındaki iyonların payını say";

const coordinates = [-1, 0, 1] as const;
export const naclSites = coordinates.flatMap((x) => coordinates.flatMap((y) => coordinates.map((z) => {
  const position = [x, y, z] as const;
  const sharedBorders = position.filter((coordinate) => coordinate !== 0).length;
  const ion = sharedBorders % 2 === 0 ? "Na⁺" : "Cl⁻";
  return { position, ion, sharedBorders, share: 2 ** -sharedBorders };
})));

const placeNames = ["Gövde merkezi", "Yüz ortası", "Kenar ortası", "Köşe"] as const;
export const naclCellGroups = placeNames.map((name, sharedBorders) => {
  const sites = naclSites.filter((site) => site.sharedBorders === sharedBorders);
  const { ion, share } = sites[0];
  return { name, count: sites.length, ion, share, contribution: sites.length * share };
});

function totalFor(ion: (typeof naclSites)[number]["ion"]) {
  return naclCellGroups.filter((group) => group.ion === ion).reduce((total, group) => total + group.contribution, 0);
}

export const naclCellTotals = { sodium: totalFor("Na⁺"), chloride: totalFor("Cl⁻") };

const cellTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Yer", "Tür", "Görülen", "Hücredeki pay", "Toplam katkı"],
  rows: naclCellGroups.map(({ name, ion, count, share, contribution }) =>
    [name, ion, String(count), share === 1 ? "1" : `1/${1 / share}`, String(contribution)]),
};

const cellExample: WorkedExample = {
  title: "Kübik NaCl hücresindeki iyon payını bul",
  scopeNote: "Bu sayım seçilen geleneksel küp içindir. Çizim iyonların gerçek büyüklüklerini ölçmez.",
  prompt: "Küpün köşe ve yüz ortalarındaki Cl⁻ ile kenar ortası ve merkezindeki Na⁺ iyonlarını say. Sınırdaki iyonların komşu hücrelerle ortak olduğunu hesaba kat.",
  strategy: "Örgüde gördüğün her konumu bir kez işaretle. Sonra konumun kaç küp tarafından paylaşıldığına göre aritmetik payı yaz.",
  steps: [
    { label: "Cl⁻ katkısını say", explanation: "Sekiz köşe sekizer, altı yüz ortası ikişer hücreye aittir.", expression: `8×(1/8) + 6×(1/2) = ${naclCellTotals.chloride}` },
    { label: "Na⁺ katkısını say", explanation: "On iki kenar ortası dörder hücreye aittir. Gövde merkezindeki iyonun tamamı bu küpe düşer.", expression: `12×(1/4) + 1 = ${naclCellTotals.sodium}`, figureTitle: naclShareTitle },
  ],
  answer: `Bu kübe ${naclCellTotals.sodium} Na⁺ ve ${naclCellTotals.chloride} Cl⁻ düşer. En sade oran 1:1, yani NaCl formül birimidir.`,
  check: "Artı ve eksi iyon payları eşit. Aynı küpte dört NaCl formül biriminin bileşimi bulunur.",
  pitfall: "Sınırdaki iyonların hepsini seçilen hücreye tam birer iyon diye yazmak.",
};

export const naclCellSupplement = {
  title: naclCellTitle,
  figureTitle: naclCellTitle,
  paragraphs: [
    "NaCl kristali üç boyutta tekrar eder. Seçili geleneksel küpte merkezdeki Na⁺’ın sağ, sol, ön, arka, üst ve alt komşuları Cl⁻’tir.",
    "Birim hücre geometrik tekrar parçasıdır. Hücrenin sınırındaki konumlar komşu hücrelerle paylaşılır. Formül birimi, iyon türlerinin en sade tam sayı oranını verir.",
  ],
  summary: "NaCl’nin geleneksel küpünde 4 Na⁺ ve 4 Cl⁻ payı vardır. Sade oran Na:Cl = 1:1. Merkezdeki Na⁺ altı Cl⁻ ile komşudur.",
  table: cellTable,
  appendSection: true as const,
  examples: [cellExample],
};
