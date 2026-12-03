import type { GuideSection, WorkedExample } from "./guides/types";

export const phaseApplicationsTitle = "Dört uygulamada hâl değişiminin amacı";
export const phaseApplications = [
  { label: "LPG", initial: "Gaz ağırlıklı karışım", final: "Sıvı ağırlıklı karışım", process: "Basınçla sıvılaşma", initialState: "gas", finalState: "liquid", detail: "LPG çoğunlukla propan ve bütan içerir. Sıvılaştırma aynı miktarın daha az yer kaplamasına yardım eder. Karışımın bileşimi koşula göre değişir." },
  { label: "LNG", initial: "Metanca zengin gaz", final: "Metanca zengin sıvı", process: "Soğutma ile sıvılaşma", initialState: "gas", finalState: "liquid", detail: "LNG, sıvılaştırılmış doğal gazdır. Yaklaşık −162 °C, normal basınca yakın koşullarda kullanılan örnek sıcaklıktır. Doğal gazın bileşimi sabit değildir." },
  { label: "İtici gaz", initial: "Kapta sıvı ve buhar", final: "Çıkışta genişleyen gaz", process: "Basınç farkı ve genleşme", initialState: "mixed", finalState: "gas", detail: "Bazı ürünlerde sıvılaştırılmış itici madde kapta buharla birlikte bulunur, çıkışta genişler. Başka ürünlerde sıkıştırılmış gaz da kullanılabilir." },
  { label: "Soğutucu akışkan", initial: "Sıvı ağırlıklı akışkan", final: "Buhar", process: "Enerji alarak buharlaşma", initialState: "liquid", finalState: "gas", detail: "İç ortamdan enerji alan soğutucu buharlaşır. Çevrimin başka bölümünde yoğuşurken enerjiyi dış ortama verir." },
] as const;

const table: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Uygulama", "Temel hâl değişimi", "Amaç ve koşul"],
  rows: phaseApplications.map(({ label, process, detail }) => [label, process, detail]),
};

const worked: WorkedExample = {
  title: "LPG ile LNG’nin adındaki benzerliği çöz",
  prompt: "A örneğinde propan ve bütan karışımı basınç altında sıvı. B örneğinde metanca zengin doğal gaz soğutularak sıvılaştırılmış. A ile B hangi adlarla anılır? Somut farkı yaz.",
  strategy: "Önce bileşime, sonra sıvılaştırmada öne çıkan koşula bak.",
  steps: [
    { label: "A’nın bileşimini oku", explanation: "Propan ve bütan ağırlıklı sıvılaştırılmış petrol gazı LPG’dir." },
    { label: "B’nin bileşimini oku", explanation: "Soğutularak sıvılaştırılan metanca zengin doğal gaz LNG’dir. Şemadaki iki sıvılaştırmayı karşılaştır.", figureTitle: phaseApplicationsTitle },
  ],
  answer: "A LPG, B LNG. İkisi sıvılaştırılmış karışımdır. Bileşimleri ve öne çıkan sıvılaştırma koşulları ayrıdır.",
  check: "LPG’de petrol gazı, LNG’de doğal gaz ifadesi adı hatırlatır.",
  pitfall: "Benzer kısaltmalardan aynı bileşimi veya aynı taşıma koşulunu çıkarmak.",
};

export const phaseApplicationsSupplement = {
  title: phaseApplicationsTitle,
  figureTitle: phaseApplicationsTitle,
  paragraphs: [
    "Dört uygulamayı sıra sıra seç. LPG ve LNG’de amaç daha az hacimde taşınabilen sıvı elde etmektir. Püskürtmede itici maddenin genleşmesi, soğutmada ise akışkanın enerji alarak buharlaşması kullanılır.",
    "LNG, doğal gazın sıvı taşıma biçimidir. Boru hatlarında çoğunlukla gaz fazındaki doğal gaz taşınır. LPG ve LNG’nin yüzdeleri bileşime göre değişir. Soğutucu madde seçimi verim, malzeme uyumu ve çevresel özellikler açısından koşula bağlıdır.",
  ],
  summary: "LPG’de basınç, LNG’de soğutma öne çıkar. İtici maddede genleşme, soğutucu akışkanda iç ortamdan enerji alarak buharlaşma kullanılır.",
  appendSection: true as const,
  table,
  examples: [worked],
};
