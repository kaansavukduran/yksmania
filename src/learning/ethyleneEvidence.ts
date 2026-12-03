import type { GuideSection } from "./guides/types";

export const autumnLeafFallTitle = "Sonbaharda gözlenen yaprak dökümü";
export const roseAbscissionTitle = "Gül taç yapraklarında etilen deneyi";
export const roseAbscissionResultsTitle = "Dökülme ile solmayı ayrı kaydet";
export const ethyleneVentilationTitle = "Etilen üretimi ve havadaki birikim";
export const roseStudyUrl = "https://doi.org/10.3390/plants13131718";
export const autumnPhotoUrl = "https://commons.wikimedia.org/wiki/File:Autumn_park_road_with_fallen_leaves._(50688150541).jpg";

const results: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Fotoğraftaki grup", "Bütün taç yaprakların dökülmesi"],
  rows: [
    ["MOCK · Su kontrolü", "Yaklaşık 7. gün"],
    ["STS · Etilenin etkisini engelleyen işlem", "Deney sonuna kadar görülmedi. Taç yapraklar soldu veya kurudu."],
    ["ETH · Etilen açığa çıkaran işlem", "Yaklaşık 4. gün"],
    ["STS + ETH · İki işlemin birlikte uygulandığı grup", "Yaklaşık 9. gün"],
  ],
};

export const ethyleneSupplements = [
  {
    title: autumnLeafFallTitle, figureTitle: autumnLeafFallTitle, appendSection: true as const,
    paragraphs: [
      "Fotoğrafta bazı yapraklar dallarda renk değiştirmiş, bazıları yere düşmüş. Sararma veya kızarma pigmentlerle ilgilidir. Yaprağın ayrımlaşmış bir bölgeden kopması ise dökülmedir. Bu süreçler aynı yaprakta birlikte görülebilir.",
      "Günlerin kısalması ve sıcaklığın düşmesi bazı bitkilerde kışa hazırlığı başlatır. Hormon dengesi tür ve dokuya göre değişir. ABA tomurcuk dormansisine ve su stresi yanıtına, etilen duyarlı dokularda dökülmeye katkı verebilir. Bir sonbahar fotoğrafı hangi hormonun ne kadar arttığını ölçmez.",
    ],
    summary: "Renk değişimi, dökülme ve tomurcuk dormansisi ayrı olaylardır. Yaprakların fotoğrafından hormon düzeyi okunamaz.",
  },
  {
    title: roseAbscissionTitle, figureTitle: roseAbscissionTitle, appendSection: true as const,
    paragraphs: [
      "Tineke güllerinde dört işlem karşılaştırılmış. MOCK su kontrolü, ETH etilen açığa çıkaran işlem, STS bitkinin etilene yanıtını baskılayan işlem. Son grupta STS ve ETH birlikte uygulanmış. Üstteki zaman ekseni önce 0 ve 8 saati, sonra günleri gösteriyor. Araştırmacılar fotoğrafları, taç yapraklar tamamen dökülene veya çiçekte kuruyana kadar çekmiş.",
      "Önce aynı günün sütununda ETH ile kontrolü karşılaştır. Sonra bu iki satırda taç yaprakların tamamen ayrıldığı zamanı izle. Sağ alttaki ölçek 10 cm. Fotoğrafta bir taç yaprağın renginin değişmesi, döküldüğü anlamına gelmez.",
    ],
    summary: "Kontrol, etilen, etilenin etkisini baskılayan işlem ve iki işlemin birlikte kullanıldığı grup aynı zaman ekseninde karşılaştırılır. Çiçek açma ve açılmış çiçeğin taç yapraklarını kaybetmesi farklı olaylardır.",
  },
  {
    title: roseAbscissionResultsTitle, paragraphs: [
      "Bu çeşitte etilen uygulanan grupta dökülme su kontrolünden önce tamamlandı. Etilenin etkisi baskılandığında dökülme gecikebildi veya deney süresince tamamlanmadı. Bu karşılaştırma açılmış güllerin taç yapraklarını ölçüyor. Başka türlerin çiçek açma veya tohum çimlenme zamanını buradaki günlerle tahmin edemeyiz.",
    ], table: results, appendSection: true as const,
    summary: "Etilen uygulanan Tineke güllerinde tam dökülme yaklaşık 4., su kontrolünde 7. gündür. STS grubunda solma veya kuruma görülse de tam dökülme gözlenmemiştir.",
  },
  {
    title: ethyleneVentilationTitle, figureTitle: ethyleneVentilationTitle, appendSection: true as const,
    paragraphs: [
      "Etilen gaz hâlinde yayılır. Bazı bitkiler yaralanma, su baskını veya başka streslere yanıt olarak daha fazla etilen üretebilir. Bir havalandırma karşılaştırmasında dokunun ürettiği miktar ile havada biriken miktarı ayrı düşün.",
      "Bazı olgunlaşan meyvelerde nişasta daha küçük şekerlere ayrılır, asitlik ve sertlik değişebilir. Etilen bu değişimleri düzenleyebilir. Olgunlaşma ile mikroorganizmaların yol açabildiği çürüme ayrı süreçlerdir.",
    ],
    summary: "Havalandırma, dokuda etilen üretimi sürerken ortamdaki gazı uzaklaştırabilir. Zayıf havalandırma birikimi kolaylaştırır. Olgunlaşma ve çürüme ayrı değerlendirilir.",
  },
];
