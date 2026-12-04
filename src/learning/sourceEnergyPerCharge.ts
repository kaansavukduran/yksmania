import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement } from "./ohmFixedResistance";

export const sourceEnergyTitle = "Üreteç her coulomb için ne kadar enerji verir?";
export const sourceEnergyExampleTitle = "1,5 V’luk pilde 3 C yük";
export const idealSourceVoltage = 1.5;

export function sourceEnergyPerCharge(requestedCharge: number, closed: boolean) {
  const charge = closed ? requestedCharge : 0;
  return { volts: idealSourceVoltage, charge, joules: idealSourceVoltage * charge };
}

const format = formatOhmMeasurement;
const example: WorkedExample = {
  title: sourceEnergyExampleTitle,
  prompt: "İdeal 1,5 V pilin bağlı olduğu kapalı devrenin bir kesitinden 3 C yük geçiyor. Pil devreye kaç joule enerji aktarır?",
  strategy: "Voltu joule/coulomb olarak oku. Bir coulomb başına verilen enerjiyi toplam yükle çarp.",
  steps: [
    { label: "Voltun birimini aç", expression: "1,5 V = 1,5 J/C", explanation: "Her 1 C yük başına 1,5 J enerji aktarılır." },
    { label: "Geçen yükle çarp", expression: "W = 1,5 J/C × 3 C = 4,5 J", explanation: "Coulomb birimleri sadeleşir. Toplam enerji joule cinsinden kalır.", figureTitle: sourceEnergyExampleTitle },
  ],
  answer: "4,5 J.",
  check: "4,5 J / 3 C = 1,5 J/C. Bu oran pilin gerilimiyle eşleşir.",
  pitfall: "Gerilimi tek başına toplam enerji sanma. Geçen yük bilinmeden toplam enerji bulunamaz.",
};

export const sourceEnergySupplement = {
  title: sourceEnergyTitle,
  figureTitle: sourceEnergyTitle,
  paragraphs: [
    "Üreteç, başka bir enerji biçiminden devreye enerji aktarır. Elektromotor kuvvet, kısaca EMK, birim yük başına aktarılan enerjidir. ε ile gösterilir ve birimi volttur. 1 V, yükün her coulomb’u başına 1 joule demektir.",
    "İdeal 1,5 V pilin uçları arasında anahtar açıkken de gerilim kalır. Devre yolu açık olduğunda bu modelde sürekli akım ve devreye enerji aktarımı yoktur. Anahtarı kapatıp geçen yükü değiştir. Her ek coulomb aynı miktarda enerji taşır.",
    "Kapalı devrenin metal tellerinde elektronların net hareketi pilin eksi ucundan artı ucuna doğrudur. Geleneksel akım oku dış devrede artı uçtan eksi uca gider. İki ok aynı geçişin yönlerini farklı işaret tanımlarıyla gösterir.",
  ],
  summary: "İdeal üreteç için W = ε × Q. J/C × C = J. Açık devre modelinde geçen yük 0 C ve aktarılan enerji 0 J.",
  table: {
    headers: ["Anahtar", "Pil uçları", "Geçen yük", "Aktarılan enerji"],
    rows: [false, true].map(closed => {
      const state = sourceEnergyPerCharge(3, closed);
      return [closed ? "Kapalı" : "Açık", `${format(state.volts)} V`, `${state.charge} C`, `${format(state.joules)} J`];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
