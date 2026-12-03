export const pressureFlowTitle = "Basınç akışı nasıl kurulur?";

export const phloemPressureStages = [
  {
    title: "Şeker yükleme",
    detail: "Olgun kaynak yapraktan gelen sakkaroz bu örnekte arkadaş hücresi üzerinden kalburlu boruya girer.",
  },
  {
    title: "Suyun floeme girişi",
    detail: "Floemde çözünmüş şeker arttığında su potansiyeli düşebilir. Ksilemden su girişi kaynak bölgesindeki turgor basıncını artırabilir.",
  },
  {
    title: "Yüksek basınçtan düşüğe",
    detail: "Kaynak ucu ile havuz ucu arasındaki basınç farkı kalburlu boruda sulu çözeltinin birlikte akmasını sağlar.",
  },
  {
    title: "Havuzda boşaltma",
    detail: "Bu örnekte şeker kalburlu borudan arkadaş hücreleri yakınındaki dokuya çıkar. Havuz şekeri kullanabilir veya nişasta olarak depolayabilir.",
  },
  {
    title: "Suyun ksileme dönüşü",
    detail: "Havuzda şekerin boşaltılması ve suyun çevreye çıkması basınç farkının korunmasına katkı verebilir. Şemada su ksileme dönüyor.",
  },
];

const pressureParagraphs = [
  "Kaynak, floeme net olarak organik madde verir. Havuz, bu maddeleri tüketir ya da depolar. Olgun bir yaprak kaynak olabilir. Kök ucu, büyüyen sürgün ve meyve havuz örnekleridir. Depo organı mevsim değişince yeniden kaynak hâline gelebilir.",
  "Kalburlu borunun kaynak tarafında şeker yüklenmesi su girişini ve basıncı artırabilir. Uzak uçtaki boşaltma ve su çıkışı daha düşük basınçla ilişkilidir. Sıvı, borunun yüksek basınçlı ucundan düşük basınçlı ucuna doğru hareket eder. Bu açıklama Münch basınç akış modeli olarak bilinir.",
  "Yükleme ve boşaltmada taşıyıcılar enerji kullanabilir. Bazı bitkilerde şeker hücrelerin arasındaki plazmodezmlerden de geçebilir. Borunun içindeki uzun mesafe akışın doğrudan nedeni basınç farkıdır. Ayrı borular farklı havuzlara doğru akış taşıyabilir.",
];

export const phloemPressureFigureSupplement = {
  title: pressureFlowTitle, figureTitle: pressureFlowTitle, paragraphs: [], summary: "",
};

export const phloemPressureTransportSupplement = {
  title: pressureFlowTitle, figureTitle: pressureFlowTitle, paragraphs: pressureParagraphs, appendSection: true as const,
  summary: "Kaynakta şeker yükleme → su girişi → basınç farkıyla toplu akış → havuzda şeker boşaltma → örnekte suyun ksileme dönüşü.",
};
