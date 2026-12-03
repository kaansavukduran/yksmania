const commons = "https://commons.wikimedia.org/w/index.php?title=File:";
const publicDomain = { label: "Kamu malı", url: "https://creativecommons.org/publicdomain/mark/1.0/" };
const cc0 = { label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" };
const attribution = { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" };

export const chemistryHistoryPortraits = [
  {
    id: "empedocles",
    name: "Empedokles",
    description: "Bir kolunu uzatmış, uzun giysili ve sakallı bir kişinin gravürü.",
    depiction: "Thomas Stanley’nin 1655 tarihli felsefe tarihindeki temsili gravür.",
    teaching: "Toprak, su, hava ve ateş dört kök olarak düşünülür. Empedokles, bunların birleşmesi ve ayrılmasını sevgi ve çatışma kavramlarıyla açıklamaya çalışır.",
    source: commons + "Empedocles_in_Thomas_Stanley_History_of_Philosophy.jpg&oldid=1304918762",
    credit: "Sanatçı bilinmiyor · Thomas Stanley, The History of Philosophy (1655)",
    licence: publicDomain,
  },
  {
    id: "democritus",
    name: "Demokritos",
    description: "Bir eli başına yakın, yana bakan sakallı bir kişinin kâğıt üzerindeki gravürü.",
    depiction: "Ölümünden yüzyıllar sonra, Rubens’in çiziminden yola çıkılarak yapılmış gravür.",
    teaching: "Antik atomcular boşlukta hareket eden, bölünemeyen birimler önerir. Atomos adı bu bölünememe düşüncesinden gelir. Modern atomun alt parçacıkları deneysel kanıta dayanır.",
    source: commons + "Portret_van_Democritus_van_Abdera,_RP-P-1907-5356.jpg&oldid=1153752982",
    credit: "Johann Heinrich Lips, Peter Paul Rubens’ten · Rijksmuseum RP-P-1907-5356",
    licence: cc0,
  },
  {
    id: "aristotle",
    name: "Aristo",
    description: "Dalgalı saçlı ve kısa sakallı mermer bir büst, damarlı taş bir örtüyle gösteriliyor.",
    depiction: "Lisippos’a atfedilen Antik Yunan örneğinden sonraki Roma kopyası. Büstün örtüsü daha sonra eklenmiştir.",
    teaching: "Dört unsurun her biri sıcaklık ve kurulukla ilgili iki nitelikle eşleşir. Örneğin su soğuk ve ıslak sayılır. Bu tarihsel eşleşme modern bileşik tanımı vermez.",
    source: commons + "Aristotle_Altemps_Inv8575.jpg&oldid=1264967394",
    credit: "Lisippos’tan sonra · Palazzo Altemps · Fotoğraf Jastrow (2006)",
    licence: publicDomain,
  },
  {
    id: "jabir",
    name: "Câbir bin Hayyan",
    description: "Bir eli kalkık, diğer elinde uzun saplı bir parça tutan sakallı kişinin yanında farklı kaplar duruyor.",
    depiction: "Câbir’i Geber adıyla gösteren sonradan yapılmış bir gravür.",
    teaching: "Câbir’le ilişkilendirilen metinlerde maddelerin hazırlanması ve damıtma gibi teknikler yer alır. Belirli bir keşfi kimin önce yaptığını belirlemek için metnin kökeni ve tarihinin de kanıtı gerekir.",
    source: commons + "Jabir_ibn_Hayyan_Geber,_Arabian_alchemist_Wellcome_L0005558.jpg&oldid=1208961165",
    credit: "Wellcome Library, London · Wellcome Collection L0005558",
    licence: attribution,
  },
  {
    id: "razi",
    name: "Ebû Bekir er-Râzî",
    description: "Açık renk bir sarık ve kat kat giysiyle aşağı bakan sakallı bir kişinin siyah beyaz tasviri.",
    depiction: "Hekim ve simyacı Râzî’nin sonradan yapılmış portresi.",
    teaching: "Râzî’nin çalışmalarında maddelerin gruplandırılması, laboratuvar araçları ve tıp bir araya gelir. Sınıflandırma maddelerin karşılaştırılmasını kolaylaştırır. Tarihsel bir sınıf adı günümüzdeki kimyasal tür anlamına gelmeyebilir.",
    source: commons + "Portrait_of_Rhazes_(al-Razi)_(AD_865_-_925)_Wellcome_L0005053.jpg&oldid=1131497398",
    credit: "Wellcome Library, London · Wellcome Collection L0005053",
    licence: attribution,
  },
  {
    id: "boyle",
    name: "Robert Boyle",
    description: "Koyu renk giysili Boyle, bir masada kitap ve yanında yuvarlak bir nesneyle gösteriliyor.",
    depiction: "Johann Kerseboom’un 1689 tarihli yağlı boya portresi.",
    teaching: "Kuşkucu Kimyager 1661’de yayımlandı. Boyle’un gaz deneylerinde aynı miktarda gazın sıcaklığı sabit tutulduğunda, basınç arttıkça hacmin küçüldüğü görülür.",
    source: commons + "The_Shannon_Portrait_of_the_Hon_Robert_Boyle.jpg&oldid=1211713006",
    credit: "Johann Kerseboom · The Shannon Portrait · Science History Institute",
    licence: { label: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" },
  },
  {
    id: "lavoisier",
    name: "Antoine Lavoisier",
    description: "Açık renk kâğıdın ortasında Lavoisier’nin yandan gösterilen küçük bir portresi var.",
    depiction: "Bir Sommariva çiziminden yapılan, 19. yüzyıla tarihlenen litografi.",
    teaching: "Lavoisier, yanmada oksijenin rolünü nicel deneylerle açıklar. Bir metal havadan oksijen alırken metal örneğinin kütlesi artabilir. Kapalı düzeneğin toplam kütlesine metal ve gazlar birlikte dahildir.",
    source: commons + "Portret_van_scheikundige_Antoine_Lavoisier,_RP-P-1911-838.jpg&oldid=935823756",
    credit: "Saturino Brison ve Francesco Corbetta, Sommariva’dan · Rijksmuseum RP-P-1911-838",
    licence: cc0,
  },
] as const;

export const chemistryPortraitSupplements = chemistryHistoryPortraits.map((portrait) => ({
  title: portrait.name,
  figureTitle: portrait.name,
  paragraphs: [portrait.depiction, portrait.teaching],
  summary: portrait.teaching,
  appendSection: true as const,
}));
