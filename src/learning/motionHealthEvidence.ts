import type { GuideSection } from "./guides/types";

export const elbowTendonTitle = "Dirsek açısı değişirken tendonları izle";
export const tendonAttachmentTitle = "Tendonun bağlandığı kemiği bul";
export const claviclePhotoTitle = "Köprücük kemiğinde sürekliliği incele";
export const jointInjuryTitle = "Kemik, eklem ve bağ hasarlarını ayır";
export const movementExamplesTitle = "Yürüyüşte değişen destek";
export const runningObservationTitle = "Koşuda ayağın yere teması";
export const swimmingObservationTitle = "Yüzmede kolların ve bacakların konumu";

const injuryTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Durum", "Yapıda ne değişir?"],
  rows: [
    ["Kırık", "Kemiğin bütünlüğü bozulur"],
    ["Çıkık", "Eklem yüzleri olağan konumundan çıkar"],
    ["Burkulma", "Kemiği kemiğe bağlayan bağ gerilir veya yırtılır"],
    ["Menisküs yırtığı", "Dizdeki fibröz kıkırdak desteği hasarlanır"],
    ["Osteoartrit", "Kıkırdak ve eklemin diğer dokularında değişiklik olur"],
    ["Romatoid artrit", "Bağışıklık sistemi eklem dokusunu etkiler"],
  ],
};

export const tendonMotionSupplements = [
  {
    title: elbowTendonTitle,
    figureTitle: elbowTendonTitle,
    paragraphs: ["Açıyı değiştir ve ön kolun kemiği ile tendonların uçlarını birlikte izle. Ön tarafta biseps bükülmeye, arkada triseps açılmaya yardım eder. Karşıt rol, iki kasın her harekette sırayla tümüyle gevşediği anlamına gelmez. Eklem hareketini desteklemek veya sabitlemek için birden çok kas birlikte çalışabilir."],
    summary: "Biseps bükülmeye, triseps açılmaya yardım eder. Tendonlar kuvveti kemiğe iletir.",
    appendSection: true as const,
  },
  {
    title: tendonAttachmentTitle,
    figureTitle: tendonAttachmentTitle,
    paragraphs: ["Omuzda kürek kemiğinden gelen kasın tendonu üst kol kemiğine tutunur. Topukta aşil tendonu baldırdaki kaslarla topuk kemiği arasında yer alır. Kuvvet iletimi için tendonun kemiğe ulaştığı noktayı bul."],
    summary: "Omuzda bir kas tendonu pazuya, aşil tendonu topuğa tutunur. Tendon kas kuvvetini kemiğe taşır.",
    appendSection: true as const,
  },
];

export const jointHealthSupplements = [
  {
    title: jointInjuryTitle,
    table: injuryTable,
    paragraphs: ["Önce etkilenen yapıyı adlandır. Kemik sürekliliği, kemik uçlarının konumu, bağın bütünlüğü ve eklem kıkırdağı farklı şeylerdir. Ağrı ve şişlik birden çok durumda görülebildiği için tek bir belirti hangi dokunun hasar gördüğünü göstermez."],
    summary: "Kırık kemiği, çıkık eklem konumunu, burkulma bağı etkiler. Menisküs fibröz kıkırdaktır.",
    appendSection: true as const,
  },
  {
    title: claviclePhotoTitle,
    figureTitle: claviclePhotoTitle,
    paragraphs: ["Bu radyografide omuzun üst tarafındaki köprücük kemiğinin parlak çizgisini takip et. Ortada kemik hattı kesilir ve iki uç farklı düzeyde görünür. Başka bir görüntüyü okurken aynı işareti tek başına tanı kuralı olarak kullanma."],
    summary: "Bu örnekte kırıkta köprücük kemiğinin parlak hattının ortasındaki süreksizlik görülebilir.",
    appendSection: true as const,
  },
  {
    title: movementExamplesTitle,
    figureTitle: movementExamplesTitle,
    paragraphs: ["Yürüyüşte adımlar sırayla yerle temas eder. Fotoğraftaki farklı basışları izle. Ayak, diz ve kalça aynı işi tek başına yapmaz. Kas dayanıklılığı, kemik yapısı, eklem hareketi, denge ve koordinasyon birbiriyle ilişkilidir."],
    summary: "Yürüyüşte vücudun desteği adımlar sırasında bir ayaktan ötekine geçer.",
    appendSection: true as const,
  },
  {
    title: runningObservationTitle,
    figureTitle: runningObservationTitle,
    paragraphs: ["Fotoğrafta öndeki ayak zemine yakınken arkadaki ayak havadadır. Diz ve kalçanın konumu adım boyunca değişir. Bu tek karede hız veya kuvvet ölçülmez."],
    summary: "Koşu fotoğrafında ön ve arka ayağın zemine göre farklı konumlarını karşılaştır.",
    appendSection: true as const,
  },
  {
    title: swimmingObservationTitle,
    figureTitle: swimmingObservationTitle,
    paragraphs: ["Yüzmede gövde ve uzuvlar su içinde birlikte hareket eder. Bir kol ileri uzanırken öbürü gövdenin yanındadır. Bu karşılaştırma her kişiye aynı egzersizi önermez. Düzenli hareket, dinlenme ve dengeli beslenme kas ve kemik sağlığını destekler. Proteinden gelen amino asitler kollajen ve kas proteinleri için yapı taşlarıdır. D vitamini kalsiyum emilimine, C vitamini kollajen yapımına, A vitamini normal gelişime katkı verir."],
    summary: "Yüzmede kol ve bacaklar su içinde farklı yönlerde hareket eder. Etkinlik türü ve yük taşıma biçimi değişebilir.",
    appendSection: true as const,
  },
];
