import type { WorkedExample } from "./guides/types";

export const ionizationGateTitle = "Hangi atom ilk elektronunu bırakabilir?";

// Ground-state neutral gaseous atoms; PubChem, first ionization energy in millielectronvolts.
export const atomThresholds = {
  Na: { name: "Sodyum", mev: 5139 },
  Mg: { name: "Magnezyum", mev: 7646 },
  Al: { name: "Alüminyum", mev: 5986 },
  Si: { name: "Silisyum", mev: 8152 },
  P: { name: "Fosfor", mev: 10487 },
  S: { name: "Kükürt", mev: 10360 },
  Cl: { name: "Klor", mev: 12968 },
  Ar: { name: "Argon", mev: 15760 },
  Be: { name: "Berilyum", mev: 9323 },
  Ca: { name: "Kalsiyum", mev: 6113 },
  Sr: { name: "Stronsiyum", mev: 5695 },
};
export type AtomSymbol = keyof typeof atomThresholds;
export const walks = {
  period: ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"],
  group: ["Be", "Mg", "Ca", "Sr"],
} as const;
export type Walk = keyof typeof walks;

export function ev(mev: number) {
  return (mev / 1000).toLocaleString("tr-TR", { maximumFractionDigits: 3 });
}
export function gatePair(
  walk: Walk,
  index: number,
): readonly [AtomSymbol, AtomSymbol] {
  const path = walks[walk];
  if (!Number.isInteger(index) || index < 0 || index + 1 >= path.length)
    throw new RangeError("Yan yana iki atom seç.");
  return [path[index], path[index + 1]];
}
export function admits(symbol: AtomSymbol, photonMev: number) {
  return photonMev >= atomThresholds[symbol].mev;
}
export function pairTrial(walk: Walk, index: number) {
  const [a, b] = gatePair(walk, index);
  // Round to the nearest slider position (0.01 eV).
  return Math.round((atomThresholds[a].mev + atomThresholds[b].mev) / 20) * 10;
}
export function gateExplanation(walk: Walk, first: AtomSymbol) {
  if (walk === "group")
    return "Grupta aşağıya indiğinde dış elektron daha uzaktadır ve iç elektronların perdelemesi artar. Seçili iki atomda alttakinin ilk elektronu daha az enerjiyle ayrılabilir.";
  if (first === "Mg")
    return "Al’de ilk ayrılan elektron 3p alt kabuğundadır. Mg’nin 3s elektronuna göre daha yüksek enerjidedir ve daha kolay ayrılır. Sağa gidildiği hâlde eşik düşer.";
  if (first === "P")
    return "Fosforda üç 3p orbitalinin her birinde birer elektron vardır. Kükürtte bunlardan birinde iki elektron eşleşir. Eşleşen elektronlar arasındaki itme, ilk elektronun ayrılmasını kolaylaştırır.";
  return "Aynı periyotta proton sayısı artarken dış elektron aynı ana katmanda kalır. Bu komşu çiftte çekirdeğin etkin çekimi artar ve ilk elektronu ayırmak daha fazla enerji ister.";
}

const worked: WorkedExample = {
  title: "Fosfor ve kükürde aynı enerjiyi ver",
  prompt:
    "Birer nötr gaz atomu için foton başına enerji 10,42 eV. P’nin ilk iyonlaşma eşiği 10,487 eV, S’ninki 10,360 eV. Hangi atomun ilk elektronunun ayrılması mümkün?",
  strategy:
    "Tek fotonun enerjisini her gaz atomunun kendi eşiğiyle ayrı ayrı karşılaştır.",
  steps: [
    {
      label: "Fosforun eşiğini oku",
      expression: "10,420 < 10,487 eV",
      explanation: "Fotonun enerjisi fosfordan elektron ayırmaya yetmez.",
    },
    {
      label: "Kükürdün eşiğini oku",
      expression: "10,420 > 10,360 eV",
      explanation:
        "Kükürt için bir elektronun ayrılması enerji bakımından mümkündür.",
    },
    {
      label: "Düşüşün nedenini bul",
      expression: "P: 3p³ · S: 3p⁴",
      explanation:
        "Fosforda üç p orbitali birer elektron taşır. Kükürtte aynı orbitalde eşleşen elektronlar birbirini iter.",
    },
  ],
  answer:
    "Bu enerjide sadece kükürt atomunun ilk elektronunu ayırmak mümkündür.",
  check:
    "Enerjiyi 10,50 eV’ye getirdiğinde iki atomun da ilk iyonlaşma eşiği aşılır.",
  pitfall:
    "Periyotta sağdaki elementin ilk iyonlaşma enerjisinin her zaman yüksek olduğunu varsaymak.",
};
export const ionizationGateSupplement = {
  title: ionizationGateTitle,
  figureTitle: ionizationGateTitle,
  appendSection: true as const,
  paragraphs: [
    "Birinci iyonlaşma enerjisi, gaz hâlindeki nötr bir atomun temel hâlinden ilk elektronu ayırmak için gereken en küçük enerjidir. eV (elektronvolt), burada tek bir atom ve tek bir foton için kullandığımız enerji birimidir.",
    "İki bölmeye farklı gaz atomları yerleştir. Her biri aynı enerjide tek fotonla karşılaşsın. Işığın enerjisini iki eşik arasına getirerek hangi atomdan elektron ayrılabileceğini karşılaştır. Her ayar yeni nötr atomları gösterir.",
  ],
  summary:
    "Üçüncü periyotta ilk iyonlaşma enerjisi genellikle artar. Mg’den Al’ye ve P’den S’ye geçişte düşer. İkinci grupta Be’den Sr’ye inildikçe ilk elektron daha düşük enerjiyle ayrılabilir.",
  examples: [worked],
};
