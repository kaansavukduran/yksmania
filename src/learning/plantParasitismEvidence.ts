export const mistletoeObservationTitle = "Ökse otunu konak ağacın dalından ayır";
export const dodderObservationTitle = "Cinsaçının konağa sardığı yerleri incele";
export const matureForestTitle = "Olgun bir ormanda katmanları gözle";
export const successionStartTitle = "Birincil ve ikincil süksesyonu başlangıçtan ayır";
export const plantHostExchangeTitle = "Emeçten hangi maddeler geçer?";

export const plantHostCases = [
  {
    name: "Ökse otu",
    upper: "Konak bitki",
    lower: "Yeşil ökse otu",
    material: "Başlıca su\nve mineraller",
    detail: "Ökse otu, emeç denen bağlantıyla konağın odun borusuna ulaşır. Kendi yeşil yaprakları fotosentez yaptığı için organik karbonunun büyük bölümünü kendisi üretebilir. Bu durum yarı parazitliğe örnektir.",
  },
  {
    name: "Cinsaçı",
    upper: "Konak bitki",
    lower: "Cinsaçı",
    material: "Su, mineraller\nve şekerler",
    detail: "Cinsaçı, konağa sarılır ve emeçle damar dokularına bağlanır. Su, mineral ve organik besin için konağa dayanır. Bazı cinsaçı türlerinde az miktarda fotosentez görülür. Bağımlılık, fotosentez yapıp yapmadığına tek başına bakılarak anlaşılmaz.",
  },
] as const;

export const plantParasitismSupplements = [
  { title: successionStartTitle, figureTitle: successionStartTitle, paragraphs: [] },
  {
    title: mistletoeObservationTitle,
    figureTitle: mistletoeObservationTitle,
    appendSection: true as const,
    paragraphs: ["Yapraksız dallar arasında duran yuvarlak yeşil kümeyi bul. Yeşil küme ökse otuna, çıplak dallar elma ağacına ait. Konak dalın içindeki damar bağlantısı fotoğrafta görünmez. Bağlantının işini aşağıdaki şemada izle."],
    summary: "Ökse otunun yeşil yaprakları vardır ve konaktan su ile mineral alabilir.",
  },
  {
    title: dodderObservationTitle,
    figureTitle: dodderObservationTitle,
    appendSection: true as const,
    paragraphs: ["Yeşil yaprakların üzerinden geçen sarı iplikleri izle. Cinsaçının gövdesi konağın çevresine sarılır. Fotoğraftaki sarı gövde, konağın yapraklarıyla aynı bitkiye ait değildir. Emeçlerin konağın hangi dokusuna bağlandığını fotoğraftan görmek mümkün değildir."],
    summary: "Sarı gövdeler cinsaçına, yeşil yapraklar konağa ait olabilir. Bağlantıyı şemada ayır.",
  },
  {
    title: plantHostExchangeTitle,
    figureTitle: plantHostExchangeTitle,
    appendSection: true as const,
    paragraphs: ["İki örnekte de emeç, parazit bitkinin konakla madde alışverişini sağlayan özelleşmiş yapıdır. Odun borusu başlıca su ve mineralleri, soymuk borusu başlıca şekerleri taşır. Yarı parazit ve tam parazit karşılaştırmasında organik karbonun nereden geldiğini bul. Canavar otu gibi tam parazitler organik maddeler için konağa bağımlıdır."],
    summary: "Suyu alan her parazit organik karbonunu aynı kaynaktan karşılamaz.",
  },
  {
    title: matureForestTitle,
    figureTitle: matureForestTitle,
    appendSection: true as const,
    paragraphs: ["Hoh yağmur ormanındaki büyük gövdeleri, üst örtüyü ve gövdelerin üzerinde gelişen yosunları incele. Yerel koşullara bağlı olarak uzun süre gelişmiş bir toplulukta birden fazla katman görülebilir. Klimaks, eski sınıflandırmada görece istikrarlı gelişmiş topluluk için kullanılır. Fırtına, yangın ve başka değişimler olgun toplulukları da dönüştürür.", "Yeni açığa çıkmış çıplak kayada toprak oluşumu ve öncü canlılar önemlidir. Yangın sonrası toprak, kökler ya da tohumlar kalırsa yeniden yerleşme farklı başlar. Fotoğraftaki ormanın bugünkü görünümü tek başına geçmişteki değişim sırasını göstermez."],
    summary: "Süksesyon tipini başlangıçtaki toprak ve canlı kalıntıları belirler. Son görüntü geçmişin kanıtı değildir.",
  },
];
