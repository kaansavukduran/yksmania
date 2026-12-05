import { txt, type Question } from "../domain/model";
import type { GuideSection, WorkedExample } from "./guides/types";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type ImageFigure = Extract<SourceQuestionFigureSpec, { kind: "image" }>;

export const portActivitySource = "https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/10/Tarih/c1-tarih_10.pdf#page=26";
const historyAssets = `${import.meta.env?.BASE_URL ?? "./"}assets/history/`;

export const portPhotos = [
  {
    figure: {
      kind: "image",
      title: "Venedik lagünü ve liman",
      alt: "Havadan görülen geniş lagünde Venedik’in birbirine yakın adaları var. Ön tarafta uzun rıhtımlar ve büyük iskeleler görülüyor.",
      src: `${historyAssets}venedik-lagunu-960.webp`,
      width: 960,
      height: 537,
      assetSHA256: "f8223006612e466a809a5a15cec851c8a4946dece8f9cf83d5bde08f2e9406bf",
    } satisfies ImageFigure,
    url: "https://commons.wikimedia.org/w/index.php?oldid=1202706684&title=File:Venezia_aerial_view.jpg",
    credit: "Kallerna · 2025",
    licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  {
    figure: {
      kind: "image",
      title: "Viyana ve Tuna",
      alt: "Havadan görülen Viyana’da yapı adaları geniş bir kara alanına yayılıyor. Sol üstte geniş Tuna, ortada kıvrılan Tuna Kanalı görülüyor.",
      src: `${historyAssets}viyana-tuna-960.webp`,
      width: 960,
      height: 640,
      assetSHA256: "a73d3d6939e7588afcd9f43c749f720d0a5408064a46c64b4d5bb94363cbc0ee",
    } satisfies ImageFigure,
    url: "https://commons.wikimedia.org/w/index.php?oldid=924633594&title=File:03_Vienna,_Austria_-_aerial_view.jpg",
    credit: "Marek Ślusarczyk · 2009",
    licence: { label: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" },
  },
] as const;

const portEvidenceRows = [
  ["Venedik", "Lagün, adalar ve liman", "Adriyatik’e deniz yoluyla erişim"],
  ["Viyana", "İç bölgede Tuna ve şehir", "Akarsu taşımacılığı ve kara yolları"],
  ["16. yüzyıl", "İki fotoğraf da günümüzden", "Dönemin haritası ve ticaret kaydı gerekir"],
];

const portExample: WorkedExample = {
  title: "Fotoğrafın gösterdiği ile tarihten öğrendiğini ayır",
  scopeNote: "MEB etkinliğiyle ilişkili özgün örnek",
  prompt: "Venedik ile Viyana’nın fotoğraflarında su ve yerleşim arasındaki ilişki nasıl farklı? Bu fark 16. yüzyıl ticaret hacmini tek başına gösterir mi?",
  strategy: "Önce iki fotoğrafta da görülebilen geçiş noktalarını söyle. Sonra fotoğrafların tarihiyle sorulan dönemi karşılaştır.",
  steps: [
    { label: "Lagündeki erişimi bul", explanation: "Venedik’te adalar ve rıhtımlar lagün kıyısındadır. Lagün, Adriyatik deniz yollarına açılır.", figureTitle: portPhotos[0].figure.title },
    { label: "Akarsu boyunca erişimi bul", explanation: "Viyana deniz kıyısının dışında, Tuna üzerindedir. Nehir taşımacılığına erişimin yanı sıra kentin kara yolları vardır.", figureTitle: portPhotos[1].figure.title },
    { label: "Kanıtın sınırını çiz", explanation: "Fotoğraf bugünkü yerleşim coğrafyasını görmeyi sağlar. Dönemin ticaret hacmi için liman veya gümrük kaydı gibi tarihli veriler karşılaştırılır." },
  ],
  answer: "Venedik lagün üzerinden denize açılır, Viyana bir iç bölge kentidir ve Tuna’ya erişir. 16. yüzyıl ticareti için tarihli kayıt gerekir.",
  check: "Her şehir için bir gözlem, geçmişe ilişkin çıkarım için bir ek kaynak yaz.",
  pitfall: "Viyana’yı su yolu olmayan bir kent olarak düşünmek veya güncel fotoğrafı geçmişteki ticaretin ölçümü saymak.",
};

export const portPhotoSupplements = [
  {
    title: portPhotos[0].figure.title,
    figureTitle: portPhotos[0].figure.title,
    appendSection: true as const,
    paragraphs: ["Rıhtımların suyla birleştiği yerleri izle. Venedik bir lagün kentidir. Lagünden Adriyatik’e erişim deniz ulaşımına imkân sağlar."],
  },
  {
    title: portPhotos[1].figure.title,
    figureTitle: portPhotos[1].figure.title,
    appendSection: true as const,
    paragraphs: ["Tuna’ya bağlı bir iç bölge kentinde su yolu da bulunabilir. Fotoğraftaki akarsu ile Venedik’teki lagünün nasıl farklı bağlantılar sunduğunu karşılaştır."],
    summary: "Lagün üzerinden denize ve nehir üzerinden iç bölgeye erişim iki ayrı coğrafi durumdur.",
    table: {
      headers: ["Yer", "Gözlem", "Bağlantı"],
      rows: portEvidenceRows,
      rowHeaders: true,
      layout: "table",
    } satisfies NonNullable<GuideSection["table"]>,
    examples: [portExample],
  },
];

export const portEvidenceQuestion = {
  id: "dgo-venedik-viyana-fotograf-kaniti",
  prompt: txt("Günümüzde çekilmiş Venedik ve Viyana fotoğrafları birlikte incelendiğinde hangi yorum gözlemlerle desteklenir?"),
  options: [
    "İki kentin de açık denize doğrudan kıyısı vardır.",
    "Venedik’te deniz, Viyana’da akarsu erişimi görülür. Eski ticaretin büyüklüğü için dönem kaydı gerekir.",
    "Viyana’da su yolu bulunmadığından bütün yükler kara yoluyla taşınmıştır.",
    "Fotoğraflar, 16. yüzyılda iki kentte aynı sayıda gemi bulunduğunu kanıtlar.",
    "Venedik’te rıhtım bulunduğuna göre kentte kara ve demir yolu yoktur.",
  ].map(txt),
  answer: 1,
  hint: txt("İki karede de suyun biçimini ve çevresindeki yapıları bul. Sonra fotoğrafın çekildiği dönem ile araştırılan dönemi ayır."),
  explanation: txt("Venedik bir lagün üzerinden Adriyatik’e açılır. Viyana’da Tuna ve Tuna Kanalı görülür. Günümüz fotoğrafları geçmişteki taşımacılık hacmini ölçmez."),
  guidance: {
    knowledge: ["Lagün, kıyıda açık denizden kısmen ayrılan su alanıdır.", "Tuna bir akarsudur. Bir iç bölge kenti akarsu ulaşımına sahip olabilir."],
    strategy: "Her fotoğrafta doğrudan görülen bir özelliği yaz. Tarihsel yorumun doğrulanması için gereken farklı bir kaydı belirle.",
    steps: [
      "Venedik karesinde adalar ve rıhtımlar lagünle birleşiyor. Bu coğrafya deniz yollarına erişim sağlar.",
      "Viyana karesinde geniş Tuna ve şehir içinde kıvrılan Tuna Kanalı görülüyor. Akarsu erişimi deniz kıyısı anlamına gelmez.",
      "İki kare de modern. Geçmişteki ticaret hacmi için tarihli liman, gümrük veya taşıma kayıtları gerekir.",
    ],
    optionReasons: [
      "Viyana bir akarsu kentidir. Tuna kıyısı açık deniz kıyısı değildir.",
      "Bu yorum iki farklı coğrafi erişim yolunu gözleme, eski ticaret hacmini ise dönem kanıtına bağlar.",
      "Viyana fotoğrafında Tuna ve Tuna Kanalı görülür. Tek ulaşım türü sonucu çıkarılamaz.",
      "Fotoğraflardan 16. yüzyıl gemi sayısı okunamaz.",
      "Bir rıhtımın varlığı kara veya demir yolu bağlantısının yokluğunu göstermez. Venedik fotoğrafında istasyon ve bağlantı hattı da vardır.",
    ],
    commonError: "Suyu görülen her şehri deniz kıyısında saymak veya modern fotoğraftan eski ticaret hacmini okumak.",
    check: "Bir fotoğraf gözlemi ile geçmişe ait ispat için gerekli kaydı ayrı cümlelerle yaz.",
  },
  skill: "Kara ve deniz politikalarının coğrafi dayanaklarını görsel kanıtla yorumlama",
} satisfies Question;

const photoWithCredit = ({ figure, credit, url, licence }: (typeof portPhotos)[number]) => ({
  ...figure,
  caption: figure.title,
  credit: { label: credit, url, licence },
});

export const portEvidenceFigures = {
  figure: {
    kind: "group",
    title: "Venedik ve Viyana’nın havadan görünümü",
    alt: "Venedik lagünü ile Viyana’daki Tuna ve Tuna Kanalı’nı gösteren iki modern fotoğraf.",
    figures: [photoWithCredit(portPhotos[0]), photoWithCredit(portPhotos[1])],
  },
  hintFigure: {
    kind: "table",
    title: "Fotoğrafta hangi ayrıntıyı ara?",
    alt: "Su alanının şekli, çevresindeki yapılar ve fotoğrafın tarihi için üç gözlem sorusu.",
    headers: ["Bakılacak yer", "Kendine sor"],
    rows: [
      ["Su ve kara", "Su yerleşimi çevreliyor mu, belirli bir hat boyunca mı ilerliyor?"],
      ["Kıyı yapıları", "Nerede rıhtım, köprü ya da bağlantı görüyorsun?"],
      ["Zaman", "Fotoğraf sorulan döneme mi ait?"],
    ],
  },
  stepFigures: [
    photoWithCredit(portPhotos[0]),
    photoWithCredit(portPhotos[1]),
    {
      kind: "table",
      title: "Gözlem ve dönem kanıtı",
      alt: "İki coğrafi gözlem ve 16. yüzyıl ticareti için gereken ayrı kaynak.",
      headers: ["Yer", "Gözlem", "Bağlantı"],
      rows: portEvidenceRows,
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
