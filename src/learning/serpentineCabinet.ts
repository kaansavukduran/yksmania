import type { GuideSection, WorkedExample } from "./guides/types";
import { poly, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const serpentineCabinetTitle = "Ters dönen satırlarda aynı sütunu izle";
export const serpentineCabinetExampleTitle = "Dolabın alt komşusunu bul";

const width = 6;
const displayedRows = [1, 2, 3] as const;

export function serpentineCell(columns: number, row: number, column: number) {
  return row * columns + (row % 2 === 0 ? column + 1 : columns - column);
}

export const serpentineCabinetFigure: FigureDef = {
  caption: "Her satırda numaralandırma yön değiştirir. Seçilen sütunda iki dikey komşunun toplamını karşılaştır.",
  alt: "Altı sütunlu üç görünür satır. Orta sırada sayılar sola yakın 13’ten sağda 18’e artar. Alt ve üst sıra ters yönde. Seçilen sütunun üç sayısı metinde okunur.",
  param: { label: "Sütun", min: 1, max: width, step: 1, init: 3 },
  draw: (column) => {
    const [below, middle, above] = displayedRows.map((row) => serpentineCell(width, row, column - 1));
    return {
      els: displayedRows.flatMap((row) => [
        ...Array.from({ length: width }, (_, x) => {
          const selected = x === column - 1;
          return [
            poly([v(x, row), v(x + 0.91, row), v(x + 0.91, row + 0.9), v(x, row + 0.9)],
              { tone: selected ? "a" : "muted", fill: selected ? "a" : undefined, bold: selected }),
            txt(v(x + 0.46, row + 0.45), String(serpentineCell(width, row, x)), "c", { bold: selected }),
          ];
        }).flat(),
        vec(v(row % 2 === 0 ? 6.04 : 6.76, row + 0.45), v(row % 2 === 0 ? 6.76 : 6.04, row + 0.45), { tone: "muted" }),
      ]),
      readout: [
        `${column}. sütun. Üstte ${above}, ortada ${middle}, altta ${below}.`,
        `Orta ve üst: ${middle} + ${above} = ${middle + above}. Orta ve alt: ${middle} + ${below} = ${middle + below}.`,
      ],
    };
  },
};

const example: WorkedExample = {
  title: serpentineCabinetExampleTitle,
  prompt: "Altı sütunlu dolabın en alt satırı soldan sağa 1’den 6’ya numaralanıyor. Sonra her satırda yön değişiyor. 15 numaralı bölmenin hemen altındaki numarayı bul.",
  strategy: "15’in bulunduğu sıranın sınırlarını bul. Aynı sütunda ters yönde sıralanan alt numarayı oku.",
  steps: [
    { label: "Sınırı bul", explanation: "İkinci satır 7–12, üçüncü satır 13–18. Bu iki satırın birleştiği yerde aynı sütunda 12 ve 13 var.", figureTitle: serpentineCabinetTitle },
    { label: "Aynı sütuna geç", explanation: "Üçüncü satır soldan sağa artıyor. 15 üçüncü sütunda. İkinci satır soldan sağa azalır. Karşı hücre 10’dur.", figureTitle: serpentineCabinetTitle },
    { label: "Toplamla denetle", explanation: "Bir sayı 1 artınca karşı satırdaki 1 azalır. Aynı sütundaki bu iki satırın toplamı 12 + 13 = 25. 25 − 15 = 10." },
  ],
  answer: "15’in altındaki numara 10.",
  check: "Sütunu değiştir. Orta ile altın toplamı her sütunda 25, orta ile üstün toplamı 37.",
  pitfall: "Satır yönünün değiştiğini unutup numarayı sütun sayısı kadar azaltmak. 15 − 6 = 9 üçüncü sütundaki eşleşme değildir.",
};

export const serpentineCabinetSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: serpentineCabinetTitle,
  figureTitle: serpentineCabinetTitle,
  paragraphs: [
    "Yılan düzende bir satır sağa, sonraki sola doğru numaralanır. İki komşu satır aynı sütunda karşılaştırılırken biri artar, diğeri azalır. Bu yüzden aynı iki satırın toplamı her sütunda aynıdır.",
    "Sürgüyle sütunu değiştir. Orta satırın üst komşusuyla ve alt komşusuyla oluşturduğu toplamları ayrı oku. Satır çifti değişince sınır ve ortak toplam da değişir.",
  ],
  summary: "Aynı iki satırın karşılıklı hücre toplamı sabittir. Bir satırın sonu ile ötekinin başlangıcını topla, bilinen hücreyi çıkar.",
  appendSection: true,
  examples: [example],
};
