import type { WorkedExample } from "./guides/types";

export const apertureTitle = "Açıklıktan geçen daireyi iç teğetle karşılaştır";
export const dialChordTitle = "Saat kadranındaki paralel kirişlerden çapı bul";

export const apertures = [
  { shape:"Kare", limit:5, reason:"Karede iç çemberin çapı bir kenardır." },
  { shape:"Eşkenar üçgen", limit:8 / Math.sqrt(3),reason:"Eşkenar üçgende iç çemberin çapı yüksekliğin üçte ikisidir." },
  { shape:"Eşkenar dörtgen", limit:3, reason:"Eşkenar dörtgende iç çemberin çapı paralel kenarlar arasındaki dik uzaklıktır." },
] as const;
export const dialWidth = 3;
export const totalWatchLength = 30;
export const dialTickChoices = [2,3,4,5] as const;
export function dialSize(tickIntervals: number) {
  const angle = tickIntervals * 30;
  const radius = dialWidth / (2 * Math.cos(angle * Math.PI / 360));
  const diameter = 2 * radius;
  return { angle,radius,diameter,strap:(totalWatchLength-diameter)/2 };
}

export const apertureExample: WorkedExample = {
  title: "Temas etmeden geçiş için açıklığın sınırını bul",
  prompt: "Çapı 4,5 cm olan bir top, çok ince düz yüzeylerdeki üç açıklıktan hangilerinden kenarlara değmeden geçer? Kare kenarı 5 cm, eşkenar üçgen kenarı 8 cm, eşkenar dörtgen kenarı 6 cm ve dar açısı 30°.",
  strategy: "İnce düzlemdeki en geniş dairesel kesit topun çapı kadardır. Her şekle sığan en büyük dairenin çapıyla karşılaştır.",
  steps: [
    { label:"Kareyi kontrol et", explanation:"Karede karşılıklı kenarlar arası 5 cm. İç teğet çemberin çapı 5 cm.", figureTitle:apertureTitle },
    { label:"Üçgen ve eşkenar dörtgeni ayır", explanation:"Eşkenar üçgende yükseklik 4√3 cm, iç çemberin çapı bunun 2/3’ü. Eşkenar dörtgenin dik yüksekliği 6 sin 30° = 3 cm.", expression:"8/√3 ≈ 4,62 cm ve 3 cm" },
    { label:"Temas sınırını uygula", explanation:"4,5 cm, 5 ve yaklaşık 4,62’den küçük, 3’ten büyüktür. Eşitlik olsaydı top kenara dokunurdu." },
  ],
  answer:"Kare ve eşkenar üçgen.",
  check:"Açıklık sınırını çapla karşılaştırdık. Yarıçapla karşılaştıracak olsak iki tarafı da yarıya bölerdik.",
  pitfall:"Şeklin bir köşegeninin büyük olması topun sığması için yeterli değildir. Bütün kenarlara olan dik uzaklıkları sağlayan daire gerekir.",
};

export const dialChordExample: WorkedExample = {
  title: "Kadranın çapını iki eşit kirişten çıkar",
  prompt: "Yuvarlak bir saat kadranında eşit aralıklı 12 işaret var. İki paralel kiriş, merkezde simetrik ve araları 3 cm. Her kirişin ayırdığı küçük yay dört işaret aralığı. Saatin iki aynı kordonuyla toplam boyu 30 cm. Bir kordonun boyu kaç cm?",
  strategy: "Önce kirişin gördüğü merkez açıyı ve merkezden kirişe dik uzaklığı bul. Yarıçap ve çapı bunlarla hesapla.",
  steps: [
    { label:"Merkez açıyı yarıya böl", explanation:"Her aralık 30°. Dört aralık 120°, yarısı 60°.", figureTitle:dialChordTitle },
    { label:"Kirişlerin simetrisini kullan", explanation:"Kirişler merkeze eşit uzaklıkta. İki kirişin arası 3 cm olduğundan merkezden bir kirişe 1,5 cm. Bu uzaklık r cos 60°.", expression:"1,5 = r/2 ⇒ r = 3 cm" },
    { label:"Toplam boydan çapı çıkar", explanation:"Kadranın çapı 6 cm. Kalan uzunluk iki eşit kordona paylaştırılır.", expression:"(30 − 6)/2 = 12 cm" },
  ],
  answer:"12 cm",
  check:"12 + 6 + 12 = 30 cm.",
  pitfall:"Kirişlerin arası kadran çapı değildir. Verilen 3 cm’yi merkezden kirişe uzaklık olarak da doğrudan yazma.",
};
