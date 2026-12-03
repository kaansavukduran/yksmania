import type { WorkedExample } from "./guides/types";

export const photosynthesisTemperatureTitle = "Sıcaklığı değiştirirken iki ışık koşulunu karşılaştır";

// Temsilî öğretim değerleri. Koordinatlar ve sonuç metni aynı tablodan okunur.
export const temperatureRates = [
  { temperature: 0, weak: 10, strong: 10 },
  { temperature: 5, weak: 12, strong: 16 },
  { temperature: 10, weak: 14, strong: 24 },
  { temperature: 15, weak: 17, strong: 33 },
  { temperature: 20, weak: 20, strong: 44 },
  { temperature: 25, weak: 22, strong: 61 },
  { temperature: 30, weak: 23, strong: 76 },
  { temperature: 35, weak: 21, strong: 74 },
  { temperature: 40, weak: 13, strong: 47 },
  { temperature: 45, weak: 0, strong: 0 },
] as const;

export const photosynthesisTemperatureExample: WorkedExample = {
  title: "Aynı sıcaklık artışı iki koşulda aynı sonucu verir mi?",
  prompt: "Temsilî grafikte 20 °C ve 30 °C’deki hızları önce zayıf ışık eğrisinden, sonra güçlü ışık eğrisinden oku. İki koşulda sıcaklığın etkisi nasıl değişiyor?",
  strategy: "Bir ışık koşulu seç. Sıcaklığı değiştirirken aynı çizgi üzerinde kal.",
  steps: [
    { label: "Zayıf ışık çizgisini oku", explanation: "20 °C’de göreli hız 20, 30 °C’de 23. Bu ışık koşulunda artış 3 birim.", figureTitle: photosynthesisTemperatureTitle },
    { label: "Güçlü ışık çizgisini oku", explanation: "Aynı sıcaklıklarda göreli hız 44’ten 76’ya çıkar. Bu ışık koşulunda artış 32 birim." },
    { label: "İki farkı karşılaştır", explanation: "Grafikte güçlü ışık altında sıcaklık artışı daha belirgin bir hız artışıyla birlikte görülür." },
  ],
  answer: "20–30 °C aralığında hız zayıf ışıkta 3, güçlü ışıkta 32 göreli birim artar.",
  check: "Her farkı aynı ışık koşulunun iki noktasıyla hesapla.",
  pitfall: "Temsilî eğrinin tepe sıcaklığını bütün bitkiler için sabit değer olarak kullanma.",
};
