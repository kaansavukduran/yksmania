import type { GuideSection, WorkedExample } from "./guides/types";
import { mebiWaterVaporPressure } from "./mebiWaterVaporPressure";

export const vaporHeadspaceTitle = "Su ve buhar aynı kapta hangi basıncı yapar?";
export const vaporHeadspaceExampleTitle = "Doygun buhar ile kuru havanın basıncını ayır";
const dryAirAt25KPa = 80;
const kPaPerMmHg = .133322;
const referenceKelvin = 25 + 273.15;
export const headspaceTemperatures = [25, 50] as const;
type HeadspaceTemperature = typeof headspaceTemperatures[number];

export function vaporHeadspace(temperature: HeadspaceTemperature, hasAir: boolean) {
  const mercury = mebiWaterVaporPressure.find(([value]) => value === temperature)![1];
  const kelvin = temperature + 273.15;
  const water = mercury * kPaPerMmHg;
  const air = hasAir ? dryAirAt25KPa * kelvin / referenceKelvin : 0;
  return { water, air, total: water + air };
}

export const vaporHeadspaceSection: GuideSection = {
  title: vaporHeadspaceTitle,
  figureTitle: vaporHeadspaceTitle,
  paragraphs: [
    "Kabın içinde hem sıvı su hem buhar varsa su tanecikleri iki hâl arasında geçebilir. Dengeye gelmiş sistemde buharlaşma ve yoğuşma aynı hızda sürer. Üstteki doygun su buharının basıncı sıcaklığa bağlıdır.",
    "İlk adımda su ve su buharı var. İkinci adımda üst boşlukta kuru havanın katkısını da say. Denge buhar basıncı aynı sıcaklıkta değişmez. Gösterge, su buharı ve kuru havanın kısmi basınçlarını birlikte okur.",
    "Kuru havanın miktarı ve üst boşluğun hacmi sabit kabul edildi. Kuru havanın basıncı kelvin sıcaklığıyla orantılı. Sıvı var oldukça buharın gaz taneciği miktarı değişebildiği için onun basıncını doygunluk tablosundan al.",
  ],
};

export const vaporHeadspaceExample: WorkedExample = {
  title: vaporHeadspaceExampleTitle,
  scopeNote: "Ek pratik",
  prompt: "Rijit kaptaki su ve buhar 50 °C’de dengede. Su üstündeki kuru havanın 25 °C’deki kısmi basıncı 80 kPa. Kuru hava miktarı ve üst boşluğun hacmi sabit. Tabloda 50 °C için su buharı basıncı 92,5 mmHg. 1 mmHg ≈ 0,133322 kPa. Göstergenin 50 °C’deki toplam basıncı yaklaşık nedir?",
  strategy: "Kuru havanın basıncını kelvin oranıyla güncelle. Su buharının katkısını ayrı dönüştürüp topla.",
  steps: [
    { label: "Kuru hava", expression: "80 × 323,15 / 298,15 ≈ 86,71 kPa", explanation: "Hava miktarı ve üst boşluğun hacmi sabit. 50 °C, 25 °C’nin iki katı kelvin sıcaklığı değildir." },
    { label: "Su buharı", expression: "92,5 × 0,133322 ≈ 12,33 kPa", explanation: "Sıvı su hâlâ var. Buharın katkısını ideal gazın sabit miktar formülünden değil, denge tablosundan al.", figureTitle: vaporHeadspaceTitle },
    { label: "Gösterge", expression: "86,71 + 12,33 ≈ 99,04 kPa", explanation: "Her iki gaz da aynı boşluğu doldurur ve basınca kendi katkısını yapar." },
  ],
  answer: "Yaklaşık 99,04 kPa.",
  check: "Toplam değer hem 86,71 kPa kuru hava hem 12,33 kPa buhar katkısından tek başına büyüktür.",
  pitfall: "Kap kapalı olduğu için su buharı miktarının da sabit kaldığını varsayma.",
};
