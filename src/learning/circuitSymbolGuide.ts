import type { WorkedExample } from "./guides/types";

export const circuitSymbolsTitle = "Devre elemanlarının simgeleri";
export const circuitSwitchExampleTitle = "Açık anahtarda akım yolu";

export const circuitSymbols = [
  { id: "wire", name: "İletken tel", shape: "Düz bir çizgi", role: "Devrenin iki noktasını bağlar." },
  { id: "closed", name: "Kapalı anahtar", shape: "İki temas ucu birleşmiş", role: "Akımın geçebileceği kesintisiz yol sağlar." },
  { id: "open", name: "Açık anahtar", shape: "İki temas ucu ayrı, kol yukarıda", role: "Akım yolunu keser." },
  { id: "lamp", name: "Ampul", shape: "Çember içinde çarpı", role: "Elektrik enerjisinin bir bölümünü ışığa, bir bölümünü ısıl enerjiye dönüştürür." },
  { id: "cell", name: "Pil", shape: "Bir kısa ve bir uzun paralel çizgi", role: "Potansiyel farkı sağlar. Uzun çizgi artı ucu gösterir." },
  { id: "resistor", name: "Direnç", shape: "Zikzak tel simgesi", role: "Verilen gerilimde akımın büyüklüğünü belirleyen elemanlardan biridir." },
  { id: "rheostat", name: "Reosta", shape: "Dirence yönelen sürgü oku", role: "Devrenin kullandığı direnç değerini değiştirir." },
  { id: "ammeter", name: "Ampermetre", shape: "Çember içinde A", role: "Seri bağlanır ve koldan geçen akımı ölçer." },
  { id: "voltmeter", name: "Voltmetre", shape: "Çember içinde V", role: "İki noktaya paralel bağlanır ve aralarındaki potansiyel farkını ölçer." },
  { id: "battery", name: "Batarya", shape: "Art arda kısa ve uzun çizgi çiftleri", role: "Birden fazla hücrenin birlikte gösterimidir." },
] as const;

const example: WorkedExample = {
  title: circuitSwitchExampleTitle,
  prompt: "Tek kapalı devre yolu olan bir pil ve ampul devresinde anahtarın çiziminde kol ikinci uçtan ayrılmış. Bu durumda ampul yanar mı?",
  strategy: "Simgede elektrik bağlantısının nerede kesildiğini izle. Anahtar açıldığında devrede alternatif kol bulunmuyor.",
  steps: [
    { label: "Simgedeki boşluğu bul", explanation: "Kolu izleyince uçlar birbirine değmiyor. Bu açık anahtar çizimidir.", figureTitle: circuitSwitchExampleTitle },
    { label: "Akım yolunu izle", expression: "Kararlı akım = 0", explanation: "Tek yol anahtarda kesildi. Ampulden kapalı bir yol üzerinden akım geçmez." },
  ],
  answer: "Ampul yanmaz.",
  check: "Anahtar kapanır ve pil çalışırsa kesintisiz yol sağlanır.",
  pitfall: "Açık anahtarı ‘cihaz açık’ ifadesiyle karıştırıp devrenin çalıştığını düşünme.",
};

export const circuitSymbolSupplement = {
  title: circuitSymbolsTitle,
  figureTitle: circuitSymbolsTitle,
  paragraphs: [
    "Devre çizimi elemanların dış görünüşü yerine bağlantı uçlarını gösterir. Açık anahtarın kolu ikinci uca değmez. Kapalı anahtarda temas vardır. Pilde uzun çizgi artı, kısa çizgi eksi uçtur.",
    "Ölçücüler çember içindeki harfle ayrılır. Ampermetre akım yoluna seri, voltmetre ölçülen iki noktaya paralel bağlanır. Simgeleri bu görevle birlikte oku.",
    "Bir devrenin aynı bağlantısı farklı konumlarda çizilebilir. Her telin hangi iki uca gittiğini takip ettiğinde bağlantı türü değişmez.",
  ],
  table: {
    headers: ["Eleman", "Simgedeki ayırt edici işaret", "İşi"],
    rows: circuitSymbols.map(({ name, shape, role }) => [name, shape, role]),
  },
  summary: "Önce simgeyi tanı ve uçlarını takip et. Açık anahtar yolu keser. Voltmetre iki noktayı, ampermetre bir koldaki akımı ölçer.",
  examples: [example],
  appendSection: true as const,
};
