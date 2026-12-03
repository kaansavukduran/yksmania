import type { GuideSection } from "./guides/types";

export const transpirationConditionsTitle = "Yedi etkenin terleme grafiklerini karşılaştır";
const checkpoints = ["Çok düşük", "Düşük", "Orta", "Yüksek", "Çok yüksek"] as const;
type RelativeSeries = [number, number, number, number, number];
type TranspirationCase = {
  axis: string;
  levels: RelativeSeries;
  condition: string;
  relation: string;
};

export const transpirationCases: TranspirationCase[] = [
  {
    axis: "Hava sıcaklığı", levels: [0.19, 0.4, 0.68, 0.87, 0.52],
    condition: "Örnekte yaprak ilk aralıkta daha fazla su kaybediyor. Çok sıcak koşullarda su stresi stomayı daraltıyor.",
    relation: "Önce artış, su stresi gelişirse düşüş.",
  },
  {
    axis: "Rüzgâr", levels: [0.22, 0.51, 0.79, 0.88, 0.61],
    condition: "Ilımlı rüzgâr yaprak çevresindeki nemli hava tabakasını inceltiyor. En güçlü koşulda bitkinin su kaybına verdiği kapanma tepkisi devreye giriyor.",
    relation: "Hafif ve ılımlı akımda artış, güçlü kapanma tepkisinde düşüş.",
  },
  {
    axis: "Havanın nemi", levels: [0.88, 0.68, 0.48, 0.28, 0.08],
    condition: "Yaprak ve hava sıcaklığı ile açıklık sabit. Dış hava nemlendikçe yaprak ile hava arasındaki su buharı farkı daralıyor.",
    relation: "Diğer koşullar aynıyken nem artışıyla azalır.",
  },
  {
    axis: "Işık şiddeti", levels: [0.23, 0.49, 0.81, 0.86, 0.54],
    condition: "Karanlıkta dar olan stomalar ışıkla açılıyor. Son aralıkta yoğun ışığa eşlik eden ısınma ve su stresi açıklığı azaltıyor.",
    relation: "Açılma aralığında artış, su stresi eşlik ederse düşüş.",
  },
  {
    axis: "Dış ortamdaki CO₂", levels: [0.83, 0.76, 0.58, 0.43, 0.39],
    condition: "Sabit ışık, nem ve yaprak sıcaklığında, dış CO₂ artışıyla gözeneklerin daraldığı tipik bir yanıt örnekleniyor.",
    relation: "Stomalar daralırsa terleme azalabilir.",
  },
  {
    axis: "Yaprak içi CO₂", levels: [0.86, 0.77, 0.56, 0.38, 0.23],
    condition: "Bu eksen yaprak içindeki hava boşlukları için kullanılıyor. Çizimde artan iç CO₂, stomaların daralmasına eşlik ediyor.",
    relation: "Bu örnekte iç CO₂ artarken açıklık ve terleme azalır.",
  },
  {
    axis: "Toprakta kullanılabilir su", levels: [0.15, 0.42, 0.72, 0.82, 0.82],
    condition: "Kuru topraktan yeterli suya doğru, stomalar daha açık kalabiliyor. Toprak suyu sınırlayıcı olmaktan çıkınca diğer etkenler hızı belirliyor.",
    relation: "Kuraklıktan yeterli suya artış, ardından yataylaşma.",
  },
];

const caseTable: GuideSection["table"] = {
  layout: "table", rowHeaders: true, headers: ["Etken", "Üzerinde düşünmen gereken koşul", "Örnek eğilim"],
  rows: transpirationCases.map(({ axis, condition, relation }) => [axis, condition, relation]),
};

export const conditionAt = (value: number) => checkpoints[value - 1];

export const transpirationConditionsSupplement = {
  title: transpirationConditionsTitle, figureTitle: transpirationConditionsTitle, table: caseTable, appendSection: true as const,
  paragraphs: [
    "Bir grafiği yorumlarken önce yatay ekseni ve değiştirilmeyen koşulları oku. Dikey eksen göreli terleme hızıdır. Çizgiler ölçülmüş sayılar veya kesin eşikler vermez. Her adım başlıktaki etken için bir durum örnekler.",
    "Terleme, su buharı için itici fark ile yapraktan havaya geçişi birlikte gerektirir. Aynı nemde yaprak ısınırsa buhar farkı artabilir. Rüzgâr sınır tabakasını ve yaprak sıcaklığını değiştirebilir. Bitkinin stomayı daraltması veya topraktaki suyun azalması görülen toplam eğilimi değiştirebilir.",
    "Havadaki, yaprağın hava boşluklarındaki ve bekçi hücresindeki CO₂ farklı yerlerde ölçülür. İkinci CO₂ eğrisi, yaprağın hava boşluklarındaki düzeyi örnekler. Dış CO₂’nin yükselmesi terlemeyi otomatik olarak artırmaz. Birçok bitkide yükselen CO₂’ye stomanın daralması eşlik edebilir. Çok nemli hava da her durumda gutasyon olduğunu göstermez.",
  ],
  summary: "Koşulu sabitle, tek etkeni izle. Artış, azalış veya yataylaşma ancak grafikte verilen senaryo için geçerlidir.",
};
