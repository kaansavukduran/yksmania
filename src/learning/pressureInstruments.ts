import type { WorkedExample } from "./guides/types";
import { waterPressureKPa } from "./mebiHydrostaticFilling";

export const measurementInstrumentsTitle = "Basınç, yükseklik ve derinlik araçları";
export const airInstrumentPhotoTitle = "Uçak altimetresi";
export const mountainInstrumentPhotoTitle = "Bilekte barometrik altimetre";
export const waterInstrumentPhotoTitle = "Su altı derinlik göstergesi";
export const depthInstrumentExampleTitle = "Toplam basıncı derinliğe çevir";
const surfacePressure = 100;

export function waterInstrumentReading(depth: number) {
  const gauge = waterPressureKPa(depth);
  return { gauge, surface: surfacePressure, absolute: surfacePressure + gauge };
}

export const pressureInstrumentPhotoSupplements = [
  {
    title: airInstrumentPhotoTitle,
    figureTitle: airInstrumentPhotoTitle,
    appendSection: true as const,
    paragraphs: ["Uçak altimetresinde basınca duyarlı eleman, referans basınca göre göstergeyi hareket ettirir. Fotoğraftaki uçuş aletinde yükseklik kadranında fit, küçük pencerede barometrik ayar görülür."],
    summary: "Uçak altimetresi, basınçtan referans düzleme göre yüksekliği verir.",
  },
  {
    title: mountainInstrumentPhotoTitle,
    figureTitle: mountainInstrumentPhotoTitle,
    appendSection: true as const,
    paragraphs: ["Barometrik saatte bir sensör hava basıncını okur. Cihaz bunu kalibrasyonla yüksekliğe çevirir. Hava değiştiğinde aynı yerde basınç da değişebilir."],
    summary: "Saatle yükselti okurken referans ve yerel hava koşulları önemlidir.",
  },
  {
    title: waterInstrumentPhotoTitle,
    figureTitle: waterInstrumentPhotoTitle,
    appendSection: true as const,
    paragraphs: [
      "Su altı derinlik ölçeri, su yüzeyi ile bulunduğu nokta arasındaki basınç farkını kullanabilir. Suyun özkütlesi biliniyorsa fark, düşey derinlikle artar.",
      "Gazlar sıvıda çözünmüş olabilir. Çevre basıncı çok hızlı azalırsa çözünmüş gaz kabarcık oluşturabilir. Dalışta bununla ilişkili durum dekompresyon hastalığıdır.",
    ],
    summary: "Basınçla çalışan derinlik göstergesinde ölçülen fark ρgh, derinlik h.",
  },
];

export const depthInstrumentExample: WorkedExample = {
  title: depthInstrumentExampleTitle,
  prompt: "Bir derinlik sensörü suda 220 kPa mutlak basınç okuyor. Su yüzeyinde dış hava basıncı 100 kPa. Su 1000 kg/m³, g = 10 m/s². Sensör yüzeyin kaç metre altında?",
  strategy: "Toplamdan yüzey basıncını çıkar. Elde ettiğin su basıncını ρg’ye böl.",
  steps: [
    { label: "Su katkısını bul", expression: "220 − 100 = 120 kPa", explanation: "Hava katkısını çıkardığında su sütununun basıncı kalır." },
    { label: "Derinliği bul", expression: "h = 120.000 / (1000 × 10) = 12 m", explanation: "Paskalla ve metreyle çalış. Aynı modelde su her metre için 10 kPa ekler.", figureTitle: measurementInstrumentsTitle },
  ],
  answer: "12 m.",
  check: "100 kPa hava + 120 kPa su = 220 kPa mutlak basınç.",
  pitfall: "220 kPa’nın tamamını su katkısı saymak derinliği 22 m gösterir.",
};
