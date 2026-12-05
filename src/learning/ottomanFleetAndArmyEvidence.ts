import { txt, type Question } from "../domain/model";
import type { GuideSection, WorkedExample } from "./guides/types";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type ImageFigure = Extract<SourceQuestionFigureSpec, { kind: "image" }>;

export const fleetAndArmySource = "https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/10/Tarih/c1-tarih_10.pdf#page=27";
export const armadaMuseumSource = "https://www.rmg.co.uk/collections/objects/rmgc-object-11754";
const images = `${import.meta.env?.BASE_URL ?? "./"}assets/history/`;
const publicDomain = { label: "Kamu malı", url: "https://creativecommons.org/publicdomain/mark/1.0/" };

export const fleetAndArmyImages = [
  {
    figure: {
      kind: "image",
      title: "1588 donanmalarının tasviri",
      alt: "Koyu denizde çok sayıda yelkenli gemi resmedilmiş. Ön planda ortadaki gemide yelkenler ve kürekler, iki yandaki gemilerde ise yüksek gövdeler ve sancaklar görülüyor.",
      src: `${images}armada-bhc0262-960.webp`,
      width: 960, height: 751,
      assetSHA256: "f63fc9c542a4db5366e97dc645d33ca2b26f8de9ac4081fc520da664b99cf428",
    } satisfies ImageFigure,
    url: armadaMuseumSource,
    credit: "İngiliz okulu · BHC0262",
    licence: publicDomain,
  },
  {
    figure: {
      kind: "image",
      title: "Zonaro’nun kara ordusu tasviri",
      alt: "Bir açık arazide sancak taşıyan yayalar ve atlılar ilerliyor. Sağ tarafta büyük bir top ve onu çeken hayvanlar bulunuyor.",
      src: `${images}zonaro-kara-seferi-960.webp`,
      width: 960, height: 667,
      assetSHA256: "1a02968a05709e30952d3f5bc4312a18fa6a9b840d216d269c8615451010c7d6",
    } satisfies ImageFigure,
    url: "https://commons.wikimedia.org/w/index.php?oldid=1132106271&title=File:Conquest_of_Constantinople,_Zonaro.jpg",
    credit: "Fausto Zonaro · 1903",
    licence: publicDomain,
  },
] as const;

const transportRows = [
  ["Yol", "Deniz rotası, rüzgâr ve akıntı", "Kara yolu, arazi ve geçit"],
  ["İkmal", "Liman, erzak ve tatlı su", "Yol, erzak, su ve yük taşıma"],
  ["İnsan", "Gemi ekibi ve uzmanlık", "Yaya, atlı ve topçu gibi birlikler"],
  ["Kanıt", "Resim gemi sayım defteri değildir", "Resim ordu sayım defteri değildir"],
];

const fleetAndArmyExample: WorkedExample = {
  title: "Bir rota için taşıma ve ikmal koşullarını yaz",
  scopeNote: "TTKB etkinliğiyle ilişkili özgün örnek",
  prompt: "Bir donanma uzak bir kıyıya gitmek, bir kara ordusu geniş bir bölgeden ağır yük geçirmek istiyor. Hangi ihtiyaçlar ortak? Hangi koşullarda ayrılırlar?",
  strategy: "Her iki hareketi yol, ikmal ve insan görevi bakımından karşılaştır.",
  steps: [
    { label: "Denizde erişimi incele", explanation: "Uygun bir gemi açık denizi aşabilir. Mürettebat, erzak, tatlı su ve uğranabilecek limanlar bu erişimi etkiler.", figureTitle: fleetAndArmyImages[0].figure.title },
    { label: "Karadaki yükü incele", explanation: "Kara ordusunun ilerleyişinde yol ve arazi önemlidir. Zonaro’nun tasvirinde ağır top hayvanlarla taşınıyor.", figureTitle: fleetAndArmyImages[1].figure.title },
    { label: "Toplam insan sayısı için kayıt ara", explanation: "İki resim farklı görevleri düşündürür. Gemide veya karada kaç kişinin görevli olduğunu öğrenmek için bir mürettebat listesi ya da ordu kaydı gerekir." },
  ],
  answer: "İki kuvvet de ikmal ve görevli insana ihtiyaç duyar. Donanmanın rotasını deniz ve limanlar, kara ordusunun rotasını yollar ve arazi etkiler.",
  check: "İki kuvvet için aynı ihtiyacı söyle, ardından her kuvvet için farklı bir taşıma koşulu yaz.",
  pitfall: "Resimde kalabalık görünen kuvvete sayı kaydı olmadan daha fazla insan atfetmek.",
};

export const fleetAndArmySupplements = [
  {
    title: fleetAndArmyImages[0].figure.title,
    figureTitle: fleetAndArmyImages[0].figure.title,
    appendSection: true as const,
    paragraphs: [
      "Ulusal Denizcilik Müzesi’nin BHC0262 kaydındaki yapıt, 1588’deki İngiliz ve İspanyol donanmalarını bir kompozisyonda birleştirir. Bir gemi hem yelken hem kürekle gösterilir. Müze, ressamın kullandığı gemi tipi ile tarihsel gemi tipinin bazı yerlerde ayrıldığını belirtir.",
    ],
  },
  {
    title: fleetAndArmyImages[1].figure.title,
    figureTitle: fleetAndArmyImages[1].figure.title,
    appendSection: true as const,
    paragraphs: [
      "Fausto Zonaro, 1453 seferini yüzyıllar sonra resmetti. Tablodaki yaya, atlı ve taşınan top, kara hareketinin hangi araçları gerektirebileceğini düşündürür. Uzak bir kıyıya denizden ulaşmak için gemi, açık rota ve ikmal gerekir. Karadan erişim yol, arazi ve taşıma imkânlarına bağlıdır.",
    ],
    summary: "Yol, ikmal ve görevli insanı karşılaştır. İki resimdeki kişi veya gemileri saymak ordunun gerçek toplamını vermez.",
    table: {
      headers: ["Konu", "Deniz", "Kara"],
      rows: transportRows,
      rowHeaders: true,
      layout: "table",
    } satisfies NonNullable<GuideSection["table"]>,
    examples: [fleetAndArmyExample],
  },
];

export const fleetAndArmyQuestion = {
  id: "dgo-deniz-kara-ikmal-kaniti",
  prompt: txt("İki tarihî tasvir incelendiğinde denizde ve karada ulaşım hakkında hangi yorum doğrudan desteklenir?"),
  options: [
    "Kara tasvirindeki kuvvette gemi tasvirindekinden kesin olarak daha fazla kişi görev aldı.",
    "Yelkenli ve kürekli gemiler taşıma için kullanılır. Kara tasvirindeki ağır top hayvanlarla taşınır.",
    "Denizdeki kuvvet erzak ve görevli insana ihtiyaç duymadan ilerler.",
    "Ağır toplar yalnız deniz araçlarında bulunabilir, karada taşınamaz.",
    "İki eser de aynı harekâtı ve o günkü orduların eksiksiz sayımını gösterir.",
  ].map(txt),
  answer: 1,
  hint: txt("Deniz tasvirinde gemilerin, kara tasvirinde ağır yükün nasıl hareket ettiğine bak. Bir resmi tam sayım kaydı gibi yorumlamadan önce tarihini ve türünü kontrol et."),
  explanation: txt("Armada resminde gemiler, Zonaro tablosunda hayvanla taşınan ağır top görülür. İki eser ayrı olaylara bakar ve toplam personel bilgisi vermez."),
  guidance: {
    knowledge: ["Bir resimde görülen araç, aracın nasıl kullanıldığına dair bir ipucu verir.", "Toplam gemi veya insan sayısı için tarihli kayıt gerekir."],
    strategy: "Her resimde bir taşıma aracı bul ve yalnız gördüğün ayrıntıya dayanan seçeneği ara.",
    steps: [
      "Armada tasvirinde yelkenler ve bazı gemilerde kürekler görülüyor. Bunlar deniz hareketine ait verilenler.",
      "Kara tasvirinde hayvanlarla çekilen bir top görülüyor. Ağır yükün karada nasıl ilerlediğini bu ayrıntı gösterir.",
      "Ressamların seçtiği sahneler ayrı olaylar ve tarihlerdir. Elde sayım kaydı olmadan iki kuvvetin toplam insan sayısı kıyaslanamaz.",
    ],
    optionReasons: [
      "Bir görüntüdeki seçilmiş kişiler tüm personel sayısını vermez.",
      "İki araç da kendi tasvirinde görülebilir ve farklı taşıma koşullarını gösterir.",
      "Her iki kuvvetin de erzak ve görevli insan ihtiyacı vardır.",
      "Kara resmindeki hayvanların arkasında büyük bir top görülür.",
      "Armada ve İstanbul seferi ayrı olaylardır. Çizimler sayım listesi değildir.",
    ],
    commonError: "Bir tarihe ait temsilî sahneyi ordunun eksiksiz insan ve araç sayısı sanmak.",
    check: "Her resim için gözlenen bir ayrıntıyı ve resimden öğrenilemeyecek bir bilgiyi ayrı söyle.",
  },
  skill: "Kara ve deniz ulaşımında araçları görsel kanıtla karşılaştırma",
} satisfies Question;

const creditedImage = ({ figure, url, credit, licence }: (typeof fleetAndArmyImages)[number]) => ({
  ...figure,
  caption: figure.title,
  credit: { label: credit, url, licence },
});

export const fleetAndArmyFigures = {
  figure: {
    kind: "group",
    title: "İki tarihî ulaşım tasviri",
    alt: "Armada resminde deniz araçları, Zonaro’nun kara ordusu tasvirinde karadan taşınan ağır yük görülüyor.",
    figures: [creditedImage(fleetAndArmyImages[0]), creditedImage(fleetAndArmyImages[1])],
  },
  hintFigure: {
    kind: "table",
    title: "İki resimde hareketi bul",
    alt: "Her resmin taşıma aracı ve gözlemin sınırı ayrı satırlarda soruluyor.",
    headers: ["Gözlem", "Sor"],
    rows: [["Deniz", "Su üstündeki araçlar nasıl hareket ediyor?"], ["Kara", "Ağır yük hangi yolla taşınıyor?"], ["Sınır", "Resmin göstermediği hangi veri eksik?"]],
  },
  stepFigures: [
    creditedImage(fleetAndArmyImages[0]),
    creditedImage(fleetAndArmyImages[1]),
    {
      kind: "table",
      title: "Ulaşım ayrıntısı ve kanıt sınırı",
      alt: "Taşıma araçları, ikmal ve sayım bilgisinin sınırı karşılaştırılır.",
      headers: ["Konu", "Deniz", "Kara"],
      rows: transportRows,
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
