import type { WorkedExample } from "./guides/types";

export const compassBearingTitle = "Pusulayla coğrafi doğuyu bul";
export const compassBearingExampleTitle = "12° doğu sapmasında pusulayı kaça ayarlarsın?";

export function compassBearing(trueBearing: number, declination: number) {
  const magneticBearing = trueBearing - declination;
  return ((magneticBearing % 360) + 360) % 360;
}

export const compassStages = [
  "Kuzeyi karşılaştır",
  "Kapsülde doğu",
  "Haritada doğu",
] as const;

const eastDeclination = 12;
export const eastExampleBearing = compassBearing(90, eastDeclination);

const example: WorkedExample = {
  title: compassBearingExampleTitle,
  prompt: "Bir haritadaki hedef tam coğrafi doğuda. Pusula iğnesi bulunduğun yerde coğrafi kuzeyden 12° doğuya dönüyor. Bu pusulanın manyetik kuzeyinden ölçülen hangi kerteriz seni hedef doğrultusuna götürür?",
  strategy: "Haritada kuzey saat yönünde 0°, doğu 90° olarak okunur. Manyetik kuzeyin bu ölçek üzerindeki açısını çıkar.",
  steps: [
    { label: "Başlangıcı yerleştir", explanation: "Pusula, haritanın 0° çizgisini değil, ondan 12° saat yönündeki manyetik kuzeyi gösterir." },
    { label: "Dönülecek kalan yayı bul", expression: `90° − 12° = ${eastExampleBearing}°`, explanation: "Hedefe ulaşmak için coğrafi ölçek üzerinde 12°’den 90°’ye ilerlersin.", figureTitle: compassBearingExampleTitle },
    { label: "Harita üzerinden kontrol et", expression: `12° + ${eastExampleBearing}° = 90°`, explanation: "Manyetik kuzeyden ölçtüğün açıyı harita başlangıcına geri ekleyince gerçek doğuyu bulursun." },
  ],
  answer: `${eastExampleBearing}° manyetik kerteriz.`,
  check: "Sapma 12° batıya olsaydı doğuya ulaşmak için 102° dönmek gerekirdi.",
  pitfall: "Pusulanın derece halkası iğneyle hizalandığında 90° manyetik doğudur. Bu yön yerel sapma varsa coğrafi doğuyla aynı değildir.",
};

export const compassBearingSupplement = {
  title: compassBearingTitle,
  figureTitle: compassBearingTitle,
  paragraphs: [
    "Pusulayı yatay tut. İğnenin N ucu, yakında başka bir etki yokken yerel yatay manyetik alanı gösterir. N kuzey, E doğu, S güney, W batıdır. İğne hizalandığında kapsülün doğu yönü manyetik doğudur.",
    "Sapma, bulunduğun yer ve zamandaki manyetik kuzey ile coğrafi kuzey arasındaki yatay açıdır. Doğuya sapma (+), batıya sapma (−) alınır. Dünya’nın iki ekseni hakkında verilen tek bir sayı, bulunduğun yerin sapması olarak kullanılamaz.",
    "Bir yön açısına kerteriz de denir. Kuzeyden başlayıp saat yönünde ölç. Coğrafi kerterizden doğu artı, batı eksi işaretli sapmayı çıkararak manyetik kerterizi bul. Negatif veya 360°’yi aşan sonuçları aynı yönü gösteren 0° dâhil, 360° hariç aralığa getir.",
  ],
  summary: "Pusula iğnesi yerel manyetik kuzeyi gösterir. Manyetik kerteriz = coğrafi kerteriz − doğu artı, batı eksi işaretli yerel sapma. Doğu örneğinde coğrafi kerteriz 90°’dir.",
  appendSection: true as const,
  examples: [example],
};
