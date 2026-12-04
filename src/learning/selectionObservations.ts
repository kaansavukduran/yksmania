import type { GuideSection } from "./guides/types";

export const insectSelectionTitle = "Bir böcek grubunda dirençli bireylerin payı";
export const brassicaSelectionTitle = "Aynı türde seçilen farklı organlar";
export const kohlrabiStemTitle = "Alabaşta şişkin kısmı ve yaprak saplarını bul";
export const herdingDogTitle = "Sürü yönlendiren bir çoban köpeği";
export const pointingDogTitle = "Av için yetiştirilen bir işaret köpeği";
export const thoroughbredRaceTitle = "Yarış atlarında kuşaklar boyu seçim";

export const insectSelectionRounds = [
  { title: "İlk grup", resistant: 2, susceptible: 8, missing: 0 },
  { title: "Hayatta kalanlar", resistant: 2, susceptible: 2, missing: 6 },
  { title: "Yeni kuşak", resistant: 4, susceptible: 4, missing: 0 },
] as const;

export const brassicaForms = [
  { name: "Karnabahar", organ: "Sık çiçek taslakları", explanation: "Yenilen beyaz baş, henüz açmamış sık çiçek taslakları ve onları taşıyan dallardan oluşur." },
  { name: "Alabaş", organ: "Kalınlaşmış gövde", explanation: "Yaprak sapları toprak üstündeki şişkin gövdeye bağlanır. Kökler bu gövdenin altında devam eder." },
  { name: "Brüksel lahanası", organ: "Yan tomurcuklar", explanation: "Küçük başlar, ana gövdenin yanlarındaki yaprak koltuklarında gelişir." },
  { name: "Baş lahana", organ: "Uç tomurcuk ve yapraklar", explanation: "Birbiri üzerine kapanan yapraklar sürgün ucunda sıkı bir baş oluşturur." },
  { name: "Brokoli", organ: "Çiçek tomurcukları ve sap", explanation: "Sık yeşil çiçek tomurcukları ve onları taşıyan etli sap seçilir." },
  { name: "Karalahana", organ: "Yapraklar", explanation: "Geniş yenebilir yapraklar gelişir ve sıkı bir lahana başı oluşturmaz." },
] as const;

const brassicaTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Yetiştirilen biçim", "Belirgin organ", "Şekilde aranacak ilişki"],
  rows: brassicaForms.map(form => [form.name, form.organ, form.explanation]),
};

export const selectionObservationSupplements = [
  {
    title: insectSelectionTitle, figureTitle: insectSelectionTitle, appendSection: true as const,
    paragraphs: [
      "İlk grupta duyarlı ve dirençli bireyler bir arada. Bir seçilim baskısında duyarlı bireylerin daha büyük bölümü elenirse hayatta kalanlarda dirençlilerin payı artabilir. Aynı bireylerin sonradan özellik kazandığını varsayma.",
      "Çizimde bir sonraki kuşak için her hayatta kalan bireye aynı sayıda temsili yavru yazılır ve özellik sınıfının korunduğu varsayılır. Gerçek böceklerde aktarım ve üreme başarısı daha karmaşık olabilir. DDT buna ilişkin tarihsel bir örnektir ve Stockholm Sözleşmesi’nde kullanımı kısıtlanmıştır.",
      "Pestisit zararlılarla mücadelede kullanılan maddelerin genel adıdır. Böceğe karşı kullanılan türüne insektisit denir. Burada yalnız kuşak ve oran değişimi incelenir.",
    ],
    summary: "Önce dirençli sayısını, sonra bütün canlıları say. Bir özellik başta da varken seçilim sonucunda daha sık görülebilir.",
  },
  {
    title: brassicaSelectionTitle, figureTitle: brassicaSelectionTitle, appendSection: true as const, table: brassicaTable,
    paragraphs: [
      "Karnabahar, alabaş, Brüksel lahanası, baş lahana, brokoli ve karalahana, Brassica oleracea türünün farklı yetiştirilen biçimleridir. İnsanlar nesiller boyunca belirli özelliklere sahip bitkileri ebeveyn olarak seçti.",
      "Çizim bitkinin belirginleşen organını büyütür. Her sebzenin birbirinden türediği bir soy ağacı göstermez. Özellikle alabaşta şişkin kısmın toprak üstünde ve yaprak saplarına bağlı olmasına dikkat et.",
    ],
    summary: "Aynı tür içinde farklı organlar seçilebilir. Alabaşın belirgin kısmı gövde, Brüksel lahanasınınki yan tomurcuklar.",
  },
  {
    title: kohlrabiStemTitle, figureTitle: kohlrabiStemTitle, appendSection: true as const,
    paragraphs: ["Fotoğrafta şişkin alabaş gövdesinden çıkan yaprak saplarını izle. Bu bağlantılar, yalnız yuvarlak göründüğü için yapıyı kök sanmamak için iyi bir ipucudur."],
    summary: "Fotoğrafı gövde modeliyle karşılaştır. Yaprakların nereden çıktığı organı tanımaya yardım eder.",
  },
  {
    title: herdingDogTitle, figureTitle: herdingDogTitle, appendSection: true as const,
    paragraphs: ["Bir Border Collie çoban köpeği denemesinde sürüyü yönlendiriyor. Yetiştirmede davranış özellikleri seçilebilir. Fotoğraf, eğitim ve ortamın performansa katkısını tek başına ölçmez."],
    summary: "Seçilen bir davranışın sergilenmesinde kalıtım, yetiştirme ve eğitim birlikte etkili olabilir.",
  },
  {
    title: pointingDogTitle, figureTitle: pointingDogTitle, appendSection: true as const,
    paragraphs: ["Alman kısa tüylü işaret köpeği farklı bir yetiştirme örneğidir. İşaret köpeklerinde avın yerini duruşla belli etme özelliği tercih edilebilir. Görüntü bir köpeğin görünümünü gösterir, davranışın ölçümünü vermez."],
    summary: "Yetiştirme hedefi değiştikçe tercih edilen özellik de değişebilir.",
  },
  {
    title: thoroughbredRaceTitle, figureTitle: thoroughbredRaceTitle, appendSection: true as const,
    paragraphs: [
      "Safkan İngiliz yarış atlarının yetiştirilmesinde koşu performansı gibi özellikler seçilmiştir. Soyun oluşumuna ithal edilen aygırlarla birlikte Britanya ve İrlanda’nın yerli kısrakları da katkı vermiştir.",
      "Benzer biçimde süt ve et verimi hayvancılıkta seçim hedefi olabilir. Verim, beslenme ve bakım koşullarından da etkilenir. Tek yarış veya tek verim ölçümü kalıtsal katkıyı ayırmaz.",
    ],
    summary: "Yapay seçilimde hangi özelliğin ve hangi ebeveynlerin seçildiğini sor. Tek fotoğraftan soy veya kalıtım sonucu çıkarma.",
  },
];
