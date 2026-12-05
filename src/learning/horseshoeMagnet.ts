import type { WorkedExample } from "./guides/types";

export const horseshoeFieldTitle = "U mıknatısın aralığında alan hangi yöne gider?";
export const suspensionTitle = "Asılı mıknatıs hangi kuzeyi gösterir?";
export const suspensionExampleTitle = "Kuzey oku ile pusula arasındaki 20°";

const halfGap = 1.08;
export function modelGapField(offset: number, northAbove: boolean) {
  const northToSouth = northAbove ? -1 : 1;
  const sameDistanceSquared = offset * offset + halfGap * halfGap;
  return northToSouth * 2 * halfGap / sameDistanceSquared ** 1.5;
}

export function localMagneticDirection(degreesEast: number) {
  const angle = degreesEast * Math.PI / 180;
  return [Math.sin(angle), Math.cos(angle)] as const;
}

const example: WorkedExample = {
  title: suspensionExampleTitle,
  prompt: "Yerel yatay B alanı coğrafi kuzeyden 20° doğuya sapmış. Serbest asılı çubuğun N ucu hangi yönü gösterir?",
  strategy: "N ucunu yerel manyetik alanın yönüne çevir. Sapmayı coğrafi kuzeyden ölç.",
  steps: [
    { label: "Referansı bul", explanation: "Coğrafi kuzey açının başlangıcı. Haritada sağ taraf doğuyu gösterir." },
    { label: "Alanı ve N ucunu yerleştir", expression: "N ucu: kuzeyden 20° doğuya", explanation: "N ucu yerel yatay B ile aynı doğrultudadır. S ucu karşı yöne bakar.", figureTitle: suspensionExampleTitle },
  ],
  answer: "N ucu coğrafi kuzeyden 20° doğuya yönelir.",
  check: "20° batı olsaydı N ucu kuzeyin solunda olurdu. 0° sapmada iki yön üst üste gelir.",
  pitfall: "Manyetik sapma, verilen yerel alanın yatay yön farkıdır. Her yerde aynı açı kabul edilmez.",
};

export const horseshoeSupplements = [{
  title: horseshoeFieldTitle,
  figureTitle: horseshoeFieldTitle,
  paragraphs: [
    "U biçimi zıt kutupları birbirine yaklaştırır. Dış aralıkta çizgiler N ucundan S ucuna gider. Çizgiler mıknatısın içinde S’den N’ye döner. U şeklinde de kapalı alan çizgisi fikri geçerlidir.",
    "Sürgü aralığın orta düzlemindeki ölçüm noktasını yatay kaydırır. İki ideal kutup modeliyle aynı noktadaki ok alanı gösterir. Ok boyu göreli büyüklük, ok ucu yön demektir. Kutupları ters çevirirsen aynı noktada yön ters döner.",
    "Demir tozu dizilimi çizginin doğrultusuna ipucu verir. Tozlar kendi başına N’den S’ye hangi yöne gidildiğini göstermez. Cam ve kartondaki farklı birikim tek başına ortamın alanı değiştirdiğini kanıtlamaz. Yüzey, sürtünme ve tozun uzaklığı da karşılaştırılmalıdır.",
  ],
  summary: "Dış aralıkta N → S. İçeride S → N. Göreli ok uzunluğu bir alan modelidir, doğrudan tesla ölçümü değildir.",
  appendSection: true as const,
}, {
  title: suspensionTitle,
  figureTitle: suspensionTitle,
  paragraphs: [
    "Başka mıknatıslar yokken ve çubuk yatay düzlemde dönebiliyorken N ucu Dünya’nın yerel yatay alanına yönelir. Pusula iğnesi de bu yüzden küçük mıknatıs gibi davranır.",
    "Coğrafi kuzey, Dünya’nın dönme eksenine göre belirlenir. Yerel yatay manyetik alan farklı yöne bakabilir. Coğrafi kuzey ile alanın yatay yönü arasındaki açıya manyetik sapma denir.",
  ],
  summary: "Pusulanın ve asılı mıknatısın N ucu yerel yatay B yönüne bakar. Coğrafi yönle farkı manyetik sapmadır.",
  examples: [example],
  appendSection: true as const,
}];
