import type { WorkedExample } from "./guides/types";

export const coinAlloyTitle = "Madeni paranın alaşımı ve kütlesi";
export const wheelAlloyTitle = "Jantın geometrisi ve malzemesi";
export const aircraftCompositeTitle = "Uçak gövdesinde kompozit";
export const equalVolumeMetalsTitle = "Eşit hacimli iki metalin kütlesi";
export const preciousMetalsSolutionTitle = "Altın ve gümüşte kütle farkı";

export const preciousMetals = [
  { name: "Altın", density: 19.3, tone: "warn" as const },
  { name: "Gümüş", density: 10.5, tone: "b" as const },
];

const metalsExample: WorkedExample = {
  title: "Eşit hacimde hangi metal daha ağır gelir?",
  prompt: "Saf altın ve saf gümüşten iki parça 2 cm³ hacimli. Örnek özkütleleri 19,3 ve 10,5 g/cm³. Kütleleri ve aralarındaki fark nedir?",
  strategy: "İki örnek aynı hacimde. Her özkütleyi ortak hacimle çarp, sonra kütle farkını al.",
  steps: [
    { label: "Kütleleri hesapla", expression: "m = ρV · Altın 38,6 g · Gümüş 21 g", explanation: "Her iki örnekte hacim 2 cm³. Özkütlesi yüksek olanın kütlesi de büyüktür.", figureTitle: preciousMetalsSolutionTitle },
    { label: "Farkı hesapla", expression: "38,6 − 21 = 17,6 g", explanation: "Sonuç iki cismin kütle farkıdır. Ağırlık kuvveti istenirse yerel çekim ivmesiyle ayrıca çarpılır." },
  ],
  answer: "Altın 38,6 g, gümüş 21 g. Fark 17,6 g.",
  check: "Özkütle farkı 8,8 g/cm³. 2 cm³ ile çarptığında yine 17,6 g.",
  pitfall: "Özkütle farkının sayısını kütle farkı olarak aynı birimle yazmak.",
};

export const equalVolumeMetalsSupplement = {
  title: equalVolumeMetalsTitle,
  figureTitle: equalVolumeMetalsTitle,
  paragraphs: [
    "Arşimet’in kaldırma ilkesi, bir cismin yer değiştirdiği sıvı hacmi ile kaldırma kuvvetini ilişkilendirir. Aynı hacimli iki homojen metal aynı sıvıya tam batırılırsa aynı hacimde sıvı yer değiştirir. Metallerin kütleleri farklı olabilir. Şemada iki örnek için aynı hacmi değiştir ve kütleleri karşılaştır.",
    "Örnek değerleri saf metaller için yaklaşık verilmiştir. Bir madeni para birden çok metalden oluşabilir. Renginden saf metal olduğunu çıkarma. Kütle ve hacim ölçümleri birlikte özkütle hesabını sağlar.",
  ],
  summary: "Hacim sabitse m = ρV bağıntısıyla kütle, özkütleyle doğru orantılıdır.",
  appendSection: true as const,
  examples: [metalsExample],
};

export const densityMaterialSupplements = [
  {
    title: coinAlloyTitle,
    figureTitle: coinAlloyTitle,
    paragraphs: [
      "Fotoğraftaki 2005 ABD 10 sent parası bakır çekirdekli, bakır-nikel dış katmanlı dolaşım parası örneğidir. Paranın nominal kütlesi 2,268 g. Metal oranı ve kütle bilgisi üreticinin teknik kaydından okunur.",
      "Paranın görünüşü tek başına metal bileşimini göstermez. Alaşım oranları değiştiğinde kütle, sertlik ve aşınmaya tepki de değişebilir.",
    ],
    summary: "2005 ABD 10 senti bakır çekirdekli ve bakır-nikel kaplamalı. Nominal kütle 2,268 g.",
    appendSection: true as const,
  },
  {
    title: wheelAlloyTitle,
    figureTitle: wheelAlloyTitle,
    paragraphs: [
      "Fotoğraf alüminyum alaşımlı bir jant örneği. Aynı miktarda malzeme hacminde düşük özkütle, düşük kütle verir. Bir jant seçilirken şekli, malzemenin dayanımı ve üretim yöntemi de değerlendirilir.",
    ],
    summary: "Bir jantın kütlesi malzemenin özkütlesine ve kullanılan malzemenin toplam hacmine bağlıdır.",
    appendSection: true as const,
  },
  {
    title: aircraftCompositeTitle,
    figureTitle: aircraftCompositeTitle,
    paragraphs: [
      "Fotoğrafta uçuş sırasında bir Boeing 787-8’in gövdesi ve kanatları görülür. Üreticinin teknik açıklamasında 787 gövde ve taşıyıcı yapısında kompozitlerin kütlece payı yaklaşık %50. Bu bileşim fotoğrafa bakılarak ölçülmez.",
      "Hafiflik, dayanım ve bakım gereksinimi birlikte değerlendirilir. Bir malzemenin daha düşük özkütleye sahip olması yalnız başına aynı gövdeyi güvenle taşıyabileceğini göstermez.",
    ],
    summary: "Kompozitlerin 787 yapısındaki kütle payı yaklaşık %50. Özkütle ile taşıma kapasitesi ayrı özelliklerdir.",
    appendSection: true as const,
  },
];
