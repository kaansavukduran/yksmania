import type { GuideSection, WorkedExample } from "./guides/types";
import { fmt, poly, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";
import { pressureFirstPrediction } from "./sourcePressureRecall";

export const pressureRatioTitle = "Kuvvet ile alan birlikte değişirse";
const ratios = [
  { name: "Kuvvet üç, alan iki kat", force: 3, area: 2 },
  { name: "Kuvvet aynı, alan iki kat", force: 1, area: 2 },
  { name: "Kuvvet ve alan yarıya iner", force: 0.5, area: 0.5 },
];

export function pressureRatioParts(step: number) {
  const { force, area } = ratios[step];
  return { force, area, pressure: force / area };
}

export const pressureRatioFigure: FigureDef = {
  caption: "Cisimler aynı derinlikte. Çizimde temas genişliği alanla, kuvvet okunun boyu kuvvetle orantılıdır.",
  alt: "Solda ilk, sağda yeni durum. Adımlar zemine aktarılan kuvveti ve temas alanını değiştirir. Her adım için basınç oranı metinle verilir.",
  steps: ratios.map(({ name }) => name),
  draw: (_, step) => {
    const { force, area, pressure } = pressureRatioParts(step);
    const blocks = [
      { x: 2.2, width: 1.4, load: 1, name: "İlk" },
      { x: 6.4, width: 1.4 * area, load: force, name: "Yeni" },
    ];
    return {
      els: [
        seg(v(0, 0), v(8.6, 0), { tone: "muted", bold: true }),
        ...blocks.flatMap(({ x, width, load, name }) => {
          const left = x - width / 2;
          const right = x + width / 2;
          const arrowTop = 1.7 + 0.53 * load;
          return [
            poly([v(left, 0), v(right, 0), v(right, 1.35), v(left, 1.35)], { fill: "b", tone: "b" }),
            vec(v(x, arrowTop), v(x, 1.7), { tone: "a", bold: true }),
            txt(v(x, arrowTop + 0.25), `${fmt(load)}F`, "n", { small: true }),
            txt(v(x, -0.28), `${name} · ${fmt(width / 1.4)}A`, "s", { small: true }),
          ];
        }),
      ],
      readout: [`Kuvvet ${fmt(force)} kat, alan ${fmt(area)} kat.`, `P₂ / P₁ = ${fmt(force)} ÷ ${fmt(area)} = ${fmt(pressure)}.`],
    };
  },
};

export const pressureQuickMethods: GuideSection = {
  title: "Basınç sorusunda önce neye bakmalısın?",
  prediction: pressureFirstPrediction,
  paragraphs: [
    "İstenen büyüklüğün birimini yaz. Basınç paskalla (Pa), yüzeye dik kuvvet newtonla (N) ölçülür. Aynı basınç daha geniş bir yüzeyde daha büyük kuvvet oluşturur.",
    "Duruma uyan satırı seç. Bir düzenekte birden fazla adım gerekebilir. Örneğin yağla suyun ayrı katkılarını topla, ardından taban alanıyla çarparak kuvveti bul.",
  ],
  table: {
    layout: "table",
    headers: ["Durum", "İlk adım", "Koşulu kontrol et"],
    rows: [
      ["Katıda yük veya alan", "P = F⊥ / A", "Her durum için dik kuvveti ve gerçek temas alanını ayrı yaz."],
      ["İp veya destek", "Düşey kuvvetlerden N’yi bul", "Denge ve temas sürüyorsa P = N / A. Temas kesilirse N = 0."],
      ["Durgun sıvı", "P = P₀ + ρgh", "P₀ yüzey basıncı, h düşey derinlik. Sıvı katkısı için yalnız ρgh yaz."],
      ["İki sıvılı U borusu", "İki koldan aynı seviyeye in", "Seçtiğin iki nokta aynı bağlı durgun sıvıda olmalı. Her katmanın yoğunluğunu ayrı kullan."],
      ["İdeal hidrolik", "F₁/A₁ = F₂/A₂", "Pistonlar aynı seviyedeyse kuvvetleri karşılaştır. Yol için A₁x₁ = A₂x₂ yaz."],
      ["Taban ve duvar kuvveti", "Basıncı alanla ilişkilendir", "Yatay tabanda basınç sabit. Düşey yüzeyde derinlikle değiştiği için uygun ortalamayı al."],
      ["Manometre veya barometre", "Bir sıvı yüzeyini referans al", "Aşağı inerken ρgΔh ekle. Açık uç atmosferi, vakum yaklaşık sıfırı verir."],
      ["Sabit miktarda ideal gaz", "P₁V₁/T₁ = P₂V₂/T₂", "Mutlak basınç, kelvin ve sabit gaz miktarı gerekir. Rijit kapta V sabittir."],
      ["Yatay ideal akış", "Önce Av sabit", "Statik basınç için aynı akım çizgisi ve yükseklik, kararlı yaklaşık sıkıştırılamaz akış, ihmal edilebilir kayıp ve pompasız yol gerekir."],
    ],
  },
};

export const pressureMethodLimits: GuideSection = {
  title: "Bir koşul değişince aynı yöntemi kullanabilir misin?",
  figureTitle: pressureRatioTitle,
  paragraphs: [
    "Bir cismi daha geniş yüzüne yatırdığında önce zemine aktarılan kuvvetin aynı kalıp kalmadığını düşün. Emin değilsen iki durumu ayrı ayrı F/A ile hesapla.",
    "Aynı seviyedeki noktalar konusunda yüzeyden aşağı inerek başla. Gazda düzeneğin sınırını, grafikte eksenleri ve birimleri oku. Basınç–derinlik grafiğinin biçimi basınç–hacim grafiğine taşınamaz.",
  ],
  table: {
    layout: "table",
    headers: ["Karşılaştırma", "Geçerli örnek", "Koşul değişirse"],
    rows: [
      ["Katıda oran", "Aynı kuvvet 3A yerine A’ya yayılırsa basınç üç katına çıkar. Bir makinenin ayaklarını genişletmek de aynı ilişkiyi kullanır.", "Kuvvet ve alan birlikte yarıya inerse basınç sabit kalır."],
      ["Sıvıda derinlik", "Aynı sıvıda ve aynı yüzey basıncında barajdaki eş derinlikli ölçüm deliklerinin basıncı eşittir.", "Su ile yağın özkütlesi farklıysa derinliğin eşit olması yeterli değildir. Yüzey basınçları farklıysa bu farkı da ekle."],
      ["Gazda sıcaklık", "Rijit, kapalı bir kapta 300 K → 600 K basıncı iki katına çıkarır.", "30 °C → 60 °C yaklaşık 303 K → 333 K’dir. 27 °C → 54 °C ise 327/300 ≈ 1,09 kat yapar. Esnek balonda hacim değişebilir."],
      ["Akışta sürat", "Aynı yatay ideal boruda dar kesitte sürat artar. Ölçüm borusundaki sıvı daha az yükselir, statik basınç daha düşüktür.", "İki nokta arasındaki pompa akışkana enerji aktarır. Yalnız sürati bilerek statik basınç sırasını kuramazsın."],
    ],
  },
};

export const pressureRatioExample: WorkedExample = {
  title: "Aynı oranı iki yoldan bul",
  scopeNote: "Ek pratik",
  prompt: "Bir blokta zemine aktarılan dik kuvvet üç, gerçek temas alanı iki katına çıkıyor. Son basınç ilk basıncın kaç katıdır?",
  strategy: "Kuvvet ve alanın değişimini karşılaştır. Birini sabit sayma.",
  steps: [
    { label: "İki durumu yaz", explanation: "Başlangıç kuvvetine F, alana A de.", expression: "P₁ = F/A, P₂ = 3F/(2A)" },
    { label: "Sonucu ilk duruma böl", explanation: "Ortak F/A çarpanı sadeleşir.", expression: "P₂/P₁ = [3F/(2A)] ÷ [F/A] = 3/2" },
    { label: "Kısa oranla denetle", explanation: "Kuvvetin çarpanını alanın çarpanına böl.", expression: "(F₂/F₁) ÷ (A₂/A₁) = 3 ÷ 2 = 1,5", figureTitle: pressureRatioTitle },
  ],
  answer: "Basınç ilk değerin 1,5 katı olur.",
  check: "Kuvvet alanın büyüdüğünden daha büyük bir oranda arttığı için sonuç 1’den büyük.",
  pitfall: "Alan iki katına çıktı diye F’nin de değiştiğini unutma.",
};
