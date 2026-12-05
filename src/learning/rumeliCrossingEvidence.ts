import type { WorkedExample } from "./guides/types";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";

export const rumeliCrossingTitle = "Rumeli’ye geçişte kanıtın nereye kadar gittiğini gör";
export const rumeliCrossingCases = [
  {
    label: "Yalnız arazi",
    title: "Metinde yalnız toprak devri var",
    detail: ["Belgede toprağın Osmanlı yönetimine geçtiği yazıyor."],
    result: "Komutanlar, donanma ve karşı kıyı için başka kanıt gerekir.",
    evidence: "land",
  },
  {
    label: "İnsan ve denizcilik",
    title: "Komutanlar ve denizcilik birikimi de belgeli",
    detail: ["Komutanlar Osmanlı hizmetine girmiş, deniz faaliyetleri sürmüştür."],
    result: "İnsan gücü ve denizcilik deneyimi geçiş imkânını güçlendirir. Bir üs için ayrıca yer bilgisi gerekir.",
    evidence: "naval",
  },
  {
    label: "Üs de kayıtta",
    title: "Karşı kıyıda ayrıca Çimpe üssü belgeli",
    detail: ["Çimpe’nin 1353’te üs olarak kullanıldığını OGM Tarih 10 anlatır."],
    result: "Bu kayıt Rumeli’de bir hareket üssünü gösterir. Tüm bölgenin denetimi için daha geniş kanıt gerekir.",
    evidence: "base",
  },
] as const;

const waterBand = [
  seg(v(3.45, 1.1), v(4.28, 1.1), { tone: "b", thin: true }),
  seg(v(5.05, 0.65), v(5.88, 0.65), { tone: "b", thin: true }),
  seg(v(6.6, 1.1), v(7.4, 1.1), { tone: "b", thin: true }),
];
const shores = [
  poly([v(0, 0), v(2.8, 0), v(3.24, 0.4), v(2.72, 0.92), v(2.95, 1.53), v(2.5, 2.0), v(0, 2.0)], { tone: "muted", fill: "muted" }),
  poly([v(10.7, 0), v(7.88, 0), v(7.47, 0.4), v(7.98, 0.93), v(7.65, 1.45), v(8.17, 2.0), v(10.7, 2.0)], { tone: "muted", fill: "muted" }),
  txt(v(1.35, 2.73), "Rumeli", "c", { bold: true }),
  txt(v(9.23, 2.73), "Anadolu", "c", { bold: true }),
  txt(v(5.3, -0.75), "Boğaz", "c"),
];
const raft: El[] = [
  poly([v(4.55, 1.41), v(6.26, 1.41), v(6, 1.19), v(4.83, 1.19)], { tone: "b", fill: "b" }),
  seg(v(5.43, 1.41), v(5.43, 2.57), { tone: "ink", thin: true }),
  poly([v(5.43, 2.52), v(5.99, 1.8), v(5.43, 1.8)], { tone: "b", fill: "b" }),
];
const fort: El[] = [
  poly([v(0.83, 0.45), v(0.83, 1.63), v(1.13, 1.63), v(1.13, 1.32), v(1.43, 1.32), v(1.43, 1.63), v(1.73, 1.63), v(1.73, 1.32), v(2.03, 1.32), v(2.03, 1.63), v(2.3, 1.63), v(2.3, 0.45)], { tone: "a", fill: "a" }),
  txt(v(1.52, -0.75), "Çimpe üssü", "c", { small: true, bold: true }),
];

export const rumeliCrossingFigure: FigureDef = {
  caption: "Temsilî iki kıyıda kayıtları değiştir. Toprak devrini, geçiş imkânını ve üs edinmeyi ayrı kanıtlarla izle.",
  alt: "İki şematik kıyı var. Solda Rumeli, sağda Anadolu. Kayıt seçildikçe boğazda temsili deniz aracı veya Rumeli yakasında Çimpe üssü belirir.",
  source: { label: "OGM Tarih 10 · s. 60 · Rumeli’ye geçiş", url: "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=60" },
  picks: rumeliCrossingCases.map(({ label, title, detail }) => ({ label, title, detail: [...detail] })),
  draw: (_value, _step, pick = -1) => {
    const actual = rumeliCrossingCases[pick] ?? rumeliCrossingCases[0];
    const els: El[] = [...shores, ...waterBand];
    for (const [index, marker] of [
      { x: 9.23, label: "Arazi" },
      { x: 5.3, label: "Denizcilik" },
      { x: 1.35, label: "Üs" },
    ].entries()) {
      els.push(txt(v(marker.x, 3.65), marker.label, "c", {
        pick: index, bold: actual === rumeliCrossingCases[index],
      }));
    }
    if (actual.evidence === "land") {
      els.push(circle(v(9.23, 1.05), 0.3, { tone: "a", fill: "a" }));
    } else {
      els.push(...raft, vec(v(7.45, 2.53), v(6.43, 2.53), { tone: "b", thin: true }));
      if (actual.evidence === "base") els.push(...fort, vec(v(4.16, 2.53), v(3.1, 2.53), { tone: "a", thin: true }));
    }
    return { els, readout: pick < 0 ? [actual.title, actual.result] : [actual.result] };
  },
};

export const rumeliCrossingExample: WorkedExample = {
  title: "Hangi kayıt geçiş imkânını destekler?",
  prompt: "Bir notta yalnız bir beyliğin arazisinin alındığı yazıyor. Bir ikinci not, denizcilik tecrübesi olan komutanların yeni yönetime katıldığını ve deniz faaliyetinin sürdüğünü ekliyor. Bu iki belgeden hangisi geçiş imkânına kanıt sunar? Karşı kıyıdaki üs için ne gerekir?",
  strategy: "Önce kayıtta doğrudan verilen olguyu belirle. Sonra olgunun desteklediği çıkarımın sınırını kontrol et.",
  steps: [
    { label: "Toprak kaydı", explanation: "İlk belge toprak değişikliğini gösterir. Denizcilik ve komutan bilgisi bu metinde bulunmuyor." },
    { label: "Denizcilik eklendiğinde", explanation: "İkinci belge tecrübe ve insan kaynağı ile geçiş imkânının güçlenmesini destekler.", figureTitle: rumeliCrossingTitle },
    { label: "Üs için ayrı kaynak", explanation: "Çimpe’nin elde edildiğini bildiren belge, Rumeli’de bir üs için ayrı kanıttır. Uygun şartlar ve gerçekleşen olay farklı aşamalardır." },
  ],
  answer: "İkinci belge geçiş imkânını destekler. Kalıcı üs için üsse ilişkin ayrı bir kayıt gerekir.",
  check: "Üç durumun her birinde, kaydın gösterdiği şeyi tek cümleyle sınırla.",
  pitfall: "Koşulların güçlenmesini, geçişin veya bütün Rumeli hâkimiyetinin zaten gerçekleştiği şeklinde okumak.",
};
