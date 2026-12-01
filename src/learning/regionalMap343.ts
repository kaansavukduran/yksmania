import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, poly, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const regionalMapTitle = "1947 planını, 1949 ateşkesini ve 1967’deki değişimi karşılaştır";

const locations = [
  { name: "Kudüs", x: 6.8, y: 5.1 },
  { name: "Batı Şeria", x: 7.3, y: 6.6 },
  { name: "Gazze Şeridi", x: 4.9, y: 4.5 },
  { name: "Sina", x: 3.1, y: 1.4 },
  { name: "Golan", x: 8.9, y: 8.2 },
] as const;

const periods = [
  {
    title: "1947 · BM planı",
    places: ["Kudüs"],
    note: "BM Genel Kurulu’nun 181 sayılı kararı bir Arap devleti ve bir Yahudi devleti önerdi. Kudüs için uluslararası bir yönetim öngördü. Haritadaki nokta planın Kudüs’e ilişkin önerisini gösterir.",
    evidence: "Taksim önerisi",
    control: "Kudüs için uluslararası yönetim öngörülüyordu.",
  },
  {
    title: "1949 · Ateşkes sonrası",
    places: ["Kudüs", "Batı Şeria", "Gazze Şeridi"],
    note: "1948 savaşını 1949 ateşkes anlaşmaları izledi. Batı Şeria ile Doğu Kudüs Ürdün’ün, Gazze Şeridi Mısır’ın denetimindeydi. Kudüs ikiye ayrılmıştı. Ateşkes hatları nihai sınırlar olarak kabul edilmedi.",
    evidence: "Ateşkes hatları ve denetim",
    control: "Batı Şeria ve Doğu Kudüs: Ürdün. Gazze Şeridi: Mısır.",
  },
  {
    title: "1967 · Savaş sonrası",
    places: ["Kudüs", "Batı Şeria", "Gazze Şeridi", "Sina", "Golan"],
    note: "1967 savaşı sonunda İsrail Doğu Kudüs, Batı Şeria, Gazze, Sina ve Golan üzerinde askerî denetim kurdu. Kudüs noktası kent içindeki Doğu Kudüs’e işaret eder. Bu şema 1967’deki değişimi anlatır.",
    evidence: "Savaş sonrası askerî denetim",
    control: "Doğu Kudüs, Batı Şeria, Gazze, Sina ve Golan: İsrail askerî denetimi.",
  },
] as const;

export const regionalMapFigure: FigureDef = {
  alt: "Akdeniz’in doğusunda kuzeyi yukarıda olan konum şeması. Gazze kıyıda, Kudüs ve Batı Şeria daha doğuda, Golan kuzeyde, Sina güneybatıda. Dönemi seçince ilgili yerler numaralarıyla vurgulanır. Tarihsel denetim bilgisi metin ve tabloda okunur.",
  caption: "Konum şeması yaklaşık yönleri gösterir. Noktalar alanın sınırını veya büyüklüğünü vermez. Numaraların karşılığı alttadır.",
  steps: periods.map(({ title }) => title),
  draw: (_value, step) => {
    const period = periods[step];
    const active: readonly string[] = period.places;
    return {
      els: [
        poly([v(1, 0.2), v(2.2, 0.2), v(4.4, 1.1), v(5.9, 0.5), v(7.3, 1.7), v(9.8, 1.1),
          v(9.8, 9.25), v(8.2, 9.25), v(7.4, 7.85), v(6.3, 6.85), v(5.6, 5.8),
          v(4.6, 4.55), v(2.8, 4.45), v(1.65, 3.8), v(1, 3.85)], { tone: "muted", fill: "b", thin: true }),
        txt(v(2.65, 6.4), "Akdeniz", "c", { small: true }),
        ...locations.flatMap((place, index) => {
          const current = active.includes(place.name);
          const tone = current ? "a" : "muted";
          return [
            ball(v(place.x, place.y), current ? 0.25 : 0.17, tone),
            txt(v(place.x + (index === 0 ? -0.48 : 0.45), place.y + 0.25), String(index + 1), "c", { tone, bold: current }),
          ];
        }),
        txt(v(0.5, -0.15), "", "c"),
        txt(v(10.25, 9.75), "", "c"),
      ],
      readout: [period.note, locations.map(({ name }, index) => `${index + 1} ${name}`).join(" · ")],
    };
  },
};

const table: GuideSection["table"] = {
  layout: "table",
  headers: ["Dönem", "Belgenin veya olayın türü", "Yerle ilişkisi"],
  rows: periods.map(({ title, evidence, control }) => [title, evidence, control]),
};

const example: WorkedExample = {
  title: "Önerilen yönetim ile gerçekleşen denetimi ayır",
  prompt: "Bir belgede Kudüs için uluslararası yönetim öneriliyor. Daha sonraki bir belgede ise Doğu Kudüs’ün savaş sonrası askerî denetimi anlatılıyor. Belgeler arasındaki fark nedir?",
  strategy: "Önce tarih ve belge türünü, sonra yerin adını kontrol et.",
  steps: [
    { label: "Planı oku", explanation: "1947 kararı Kudüs için uluslararası yönetim önerdi. Öneri, kentte o yönetimin kurulduğunu göstermez.", figureTitle: regionalMapTitle },
    { label: "Denetim değişimini oku", explanation: "1967 savaşı sonunda İsrail Doğu Kudüs’te askerî denetim kurdu. Bu, 1947 planının uygulandığı anlamına gelmez." },
  ],
  answer: "1947’de bir yönetim önerisi, 1967’de savaş sonrasında gerçekleşen askerî denetim anlatılıyor.",
  check: "1949 ateşkes sonrası ara dönemi de farklı bir başlığa yerleştirebilirsin.",
  pitfall: "Savaş sonrası askerî denetimi, kesinleşmiş bir hukukî sınır olarak okuma.",
};

export const regionalMapSupplement = {
  title: regionalMapTitle,
  figureTitle: regionalMapTitle,
  paragraphs: [
    "Aynı yer, üç tarihli belgede farklı bir ilişkiyle gösterilebilir. 1947’de BM’nin taksim önerisinde Kudüs için uluslararası yönetim öngörüldü. 1949’daki ateşkes hatları 1948 savaşından sonra ortaya çıkan denetimi okumaya yardımcı olur. Hatlar kesin siyasî sınır olarak kabul edilmedi.",
    "1967’de savaş sahadaki askerî denetimi değiştirdi. Şemada dönem seçerek Kudüs, Gazze, Batı Şeria, Sina ve Golan’ın göreli konumlarını karşılaştır. Tablodan her dönemde verilen bilginin öneri, ateşkes hattı veya askerî denetim olup olmadığını kontrol et.",
  ],
  summary: "1947 bir öneri, 1949 ateşkes sonrası denetim, 1967 savaş sonrası denetim değişimidir.",
  appendSection: true as const,
  table,
  examples: [example],
};
