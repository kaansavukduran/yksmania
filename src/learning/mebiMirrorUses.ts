import { mirrorImage213 } from "./depth213";
import type { GuideSection, WorkedExample } from "./guides/types";
import { visibleMirrorPhotoTitle } from "./mebiVisibleMirror";

export const mirrorUsesTitle = "El, diş ve araç aynalarını karşılaştır";
export const mirrorUsesSolutionTitle = "Dişin görüntüsü aynanın neresinde?";
export const mirrorUsesCases = [
  { label: "Büyüten el aynası", subject: "Yüz", focus: 10 },
  { label: "Büyüten diş aynası", subject: "Diş", focus: 10 },
  { label: "Tümsek araç yan aynası", subject: "Araç", focus: -10 },
] as const;

export function mirrorUseAt(distance: number, focus: number) {
  const image = mirrorImage213(distance, focus);
  if (!image) return undefined;
  return { position: image.v.n / image.v.d, scale: image.m.n / image.m.d };
}

export const mirrorUsesSection: GuideSection = {
  title: mirrorUsesTitle,
  figureTitle: mirrorUsesTitle,
  paragraphs: [
    "Büyüten el aynasında yüzü, büyüten diş aynasında dişi odağın içinde tut. Çukur aynadan dönen ışınların geri uzantıları aynanın arkasında buluşur. Bu yüzden görüntü sanal, düz ve cisimden büyüktür. El ve diş aynalarının düz modelleri de vardır.",
    "Tümsek araç yan aynası sürücünün arkasındaki daha geniş bir bölgeyi görmeye yardım eder. Aynanın arkasında görünen sanal görüntü düz ve küçüktür. Küçük görünen bir aracı olduğundan uzak sanabilirsin. Yan aynanın türü araca ve aynanın konumuna göre değişebilir.",
    "İki modelde de odak uzaklığının büyüklüğü 10 cm. Cismi 2–8 cm arasında kaydır. Çukur aynada odağa yaklaşırken görüntü büyüyüp aynadan uzaklaşır. Tümsek aynada cisim uzaklaşırken görüntü küçülür ve aynanın arkasındaki odağa yaklaşır.",
  ],
};

export const mirrorUsesPhotoSection: GuideSection = {
  title: "Araç yan aynasının gösterdiği bölge",
  figureTitle: visibleMirrorPhotoTitle,
  paragraphs: [
    "Ayna çerçevesinin içindeki yola ve dışındaki manzaraya bak. Fotoğraf, aracın arkasından gelen ışığın aynayla kameraya döndüğünü gösteriyor. Tümsek aynanın görüntüdeki boyu nasıl değiştirdiğini yukarıdaki modelden incele.",
  ],
};

export const mirrorUsesExample: WorkedExample = {
  title: "Büyüten diş aynasında görüntünün boyu",
  prompt: "10 cm odak uzaklıklı çukur aynadan 5 cm uzakta, asal eksene dik 1 cm’lik bir diş kesiti var. Küçük açı modelinde görüntüsü nerede oluşur ve boyu nedir?",
  strategy: "Önce görüntü uzaklığını, sonra görüntü boyunu bul. Boy oranının işareti yönü gösterir.",
  steps: [
    { label: "Yerini bul", expression: "v = (10·5)/(5−10) = −10 cm", explanation: "Eksi işareti, geri uzantıların aynanın arkasında buluştuğunu gösterir." },
    { label: "Boyunu bul", expression: "m = −v/u = 2; h′ = 2·1 cm = 2 cm", explanation: "Pozitif büyütme ile görüntü düz kalır. Boyu 2 cm’dir.", figureTitle: mirrorUsesSolutionTitle },
  ],
  answer: "Aynanın 10 cm arkasında, düz ve sanal 2 cm’lik görüntü.",
  check: "Cisim odakla ayna arasında. Çukur aynanın bu bölgedeki görüntüsü cisimden büyük olmalı.",
  pitfall: "Eksi görüntü uzaklığını ters görüntü sanmak. Yönü v’nin değil, m’nin işareti verir.",
};
