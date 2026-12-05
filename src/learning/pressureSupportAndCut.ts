import type { WorkedExample } from "./guides/types";

export const upperBrickTitle = "Üst tuğla dönerken zemindeki kuvvet";
export const hollowPressureTitle = "Silindirin içi çıkarılınca basınç";
export const prismHeightPressureTitle = "Aynı maddede yükseklik ve basınç";

const lowerWeight = 40;
const upperWeight = 20;
export const lowerContactArea = .02;
export const upperBrickModes = [
  { label: "Dik duruş", angle: 0, contact: "dar" },
  { label: "Yatay duruş", angle: 90, contact: "geniş" },
  { label: "K’ye dayalı eğik duruş", angle: 28, contact: "dayanaklı" },
] as const;

export function stackedPressure(upperLoad = upperWeight) {
  return { lowerWeight, upperLoad, force: lowerWeight + upperLoad, area: lowerContactArea, pressure: (lowerWeight + upperLoad) / lowerContactArea };
}

const fullArea = .04;
export const materialDensity = 2400;
const g = 10;

export function sectionPressure(area: number, height: number) {
  const force = materialDensity * area * height * g;
  return { area, height, force, pressure: materialDensity * height * g };
}

export function cutPressure(corePercent: number, height: number) {
  const core = corePercent / 100 * fullArea;
  return {
    full: sectionPressure(fullArea, height),
    core: sectionPressure(core, height),
    ring: sectionPressure(fullArea - core, height),
  };
}

const example: WorkedExample = {
  title: "İçi çıkarılan silindir daha hafifken basıncı nasıl aynı kalır?",
  prompt: "Yoğunluğu 2400 kg/m³, yüksekliği 0,25 m ve taban alanı 0,04 m² olan silindirin merkezinden aynı yüksekliğe sahip bir parça çıkarılıyor. Çekirdeğin alanı 0,01 m². Silindir ve kalan halkanın yatay zemindeki ortalama basınçları nedir? g = 10 m/s².",
  strategy: "Her cisim için zemine değen alanı ve taşınan ağırlığı birlikte güncelle.",
  steps: [
    { label: "Tam silindirin yükünü bul", expression: "2400 · 0,04 · 0,25 · 10 = 240 N", explanation: "Tabanın bütünü yere değiyor.", figureTitle: hollowPressureTitle },
    { label: "Halkada ağırlık ve alan", expression: "A = 0,04 − 0,01 = 0,03 m², G = 180 N", explanation: "Dikey çekirdek çıkınca aynı yükseklikte hem hacim hem taban alanı azalıyor." },
    { label: "Üç sonucu sınayarak bitir", expression: "240 / 0,04 = 180 / 0,03 = 60 / 0,01 = 6000 Pa", explanation: "Halka ve çıkarılan çekirdek ayrı ayrı kendi tabanlarının üzerinde. Ağırlık ve alan aynı oranda değişir." },
  ],
  answer: "Tam silindir, kalan halka ve çıkarılan çekirdek için 6000 Pa.",
  check: "ρgh = 2400 · 10 · 0,25 = 6000 Pa. Ortak malzeme ve yükseklikle sonuç aynı.",
  pitfall: "Halkaya tam dairenin alanını yazma. Zemine değmeyen boşluk, kuvveti taşıyan alana dahil değildir.",
};

export const pressureSupportSupplements = [
  {
    title: upperBrickTitle,
    figureTitle: upperBrickTitle,
    paragraphs: [
      "K tuğlası, üç modelde de zemine aynı yüzüyle oturuyor. L tuğlası ve varsa kütlesiz küçük dayanağı K tarafından taşınıyor. Sistem durgun, dışarıdan düşey destek yok.",
      "L’nin K’ye değdiği alan değişebilir. Zemini ise iki tuğlanın toplam ağırlığı ve K’nin taban alanı ilgilendirir. K ile L arasındaki temas ile K ile zemin arasındaki teması ayrı düşün.",
    ],
    summary: "K zemine aynı yüzüyle oturuyorsa ve L’nin bütün yükünü taşıyorsa, L döndüğünde zemindeki toplam dik kuvvet ve ortalama basınç aynı kalır.",
    appendSection: true as const,
  },
  {
    title: hollowPressureTitle,
    figureTitle: hollowPressureTitle,
    paragraphs: [
      "Homojen cismin içinden düşey bir çekirdek çıkarıldığında yüksekliği değişmez. Zeminde boş kalan daire artık destek kuvveti almaz. Kütle ve yere değen alan düşer.",
      "Tam daire, halka ve çıkarılan çekirdek ayrı ayrı kendi tabanlarında durduğunda ortalama P = ρgh. Bu sonuç, düzgün kesitli homojen cisimlerde yalnız kendi ağırlığı altında geçerlidir.",
    ],
    summary: "Düşey kesitte alan ve ağırlık birlikte azalır. Halka ve çekirdek, aynı malzeme ve yükseklikte aynı ortalama basıncı yapar.",
    examples: [example],
    appendSection: true as const,
  },
  {
    title: prismHeightPressureTitle,
    figureTitle: prismHeightPressureTitle,
    paragraphs: [
      "Aynı maddeden yapılmış iki düzgün prizmanın taban biçimi farklı olabilir. Yatay zeminde yalnız kendi ağırlıklarıyla durduklarında ortalama basınç kesit alanına değil, yüksekliğe bağlıdır.",
      "P = ρgh olduğundan h yerine 2h gelirse basınç 2P olur. Dizilmiş cisimlerin her biri ayrı destekleniyorsa yalnız o cismin yüksekliğini ve yükünü kullan.",
    ],
    summary: "Yatay ve durgun düzgün prizma veya silindir için aynı yoğunlukta yüksekliği iki katına çıkarınca ortalama P iki katına çıkar.",
    appendSection: true as const,
  },
];
