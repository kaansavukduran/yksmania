import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytLifeGroups = [
  {
    id: "tohum-pasaportunun-yumurtalik-muhru",
    lessonId: "bitkiler",
    title: "Tohum Pasaportunun Yumurtalık Mührü",
    place: "BİYO-KAOS sera gümrüğü",
    hook: "Tohumun geliştiği yapıyı görmeden bitki grubunu seçme.",
    scene: [
      { speaker: "Gümrükçü", text: "Yeşil iğne yaprak gördüm. Açık tohumlu damgası basıyorum!" },
      { speaker: "Aion", text: "Yaprak ipucu olabilir. Tohum taslağının yumurtalık içinde olup olmadığına bak." },
    ],
    method: "Kapalı tohumlularda tohum taslakları yumurtalık içinde yer alır. Döllenmeden sonra tohum oluşur ve yumurtalık genellikle meyveye dönüşür. Açık tohumluların tohum taslakları yumurtalıkla çevrili değildir.",
    activity: { figureTitle: "Açık ve kapalı tohumlunun kanıtı", instructions: "Kozalak ile çiçek modelini ayrı aç. Tohum taslağının çevresindeki yapıyı işaretle." },
    example: { question: "Bir bitkinin tohum taslakları çiçekte kapalı yumurtalık içinde. Hangi gruba kanıt var?", steps: ["Yumurtalık taslakları çevreliyor.", "Bu kapalı tohumluların üreme yapısına uyar."] },
    challenge: {
      title: "İkinci Tohum Pasaportu",
      question: "Bir bitkide olgun tohumlar, yumurtalıktan gelişen meyvenin içinde bulunuyor. Bu hangi gruba kanıttır?",
      answers: [
        { label: "Kapalı tohumlular", correct: true, feedback: "Tohumlar yumurtalık kökenli meyvede bulunuyor. Bu kapalı tohumlu özelliğidir." },
        { label: "Açık tohumlular", feedback: "Açık tohumlularda tohum taslağı bir yumurtalık içinde gelişmez." },
        { label: "Tohumsuz bitkiler", feedback: "Soruda doğrudan olgun tohum gözleniyor." },
      ],
    },
    ending: "Gümrükçü pasaportun yeşil renk hanesini bıraktı. Tohumun geliştiği yeri işaretledi.",
  },
  {
    id: "mantar-sefinin-dis-mutfagi",
    lessonId: "mantarlar",
    title: "Mantar Şefinin Dış Mutfağı",
    place: "BİYO-KAOS şapkalı lokanta",
    hook: "Büyük organik madde nerede parçalanır, küçük ürün nereye geçer?",
    scene: [
      { speaker: "Şef Şapka", text: "Kocaman besin parçasını kapıdan geçiremedim. Kapatıyoruz!" },
      { speaker: "Aion", text: "Mantar enzimlerini dışarı verebilir. Küçülen ürünlere ayrı kapı aç." },
    ],
    method: "Mantarlar heterotroftur. Birçok mantar çevresine sindirim enzimleri salgılar. Büyük organik moleküller dış ortamda parçalanabilir. Ortaya çıkan küçük moleküller hücre tarafından emilir.",
    activity: { figureTitle: "Önce dışarıda parçala, sonra küçük ürünü al", instructions: "Enzim çıkışını ve küçük besin ürününün emilimini iki ayrı okla izle." },
    example: { question: "Bir mantarda büyük besin molekülleri dış ortamda parçalanıyor. Hücre daha sonra ne alır?", steps: ["Parçalanma enzimin bulunduğu dış ortamda olur.", "Hücre oluşan küçük ürünleri emebilir."] },
    challenge: {
      title: "İkinci Servis Oku",
      question: "Dış sindirimle beslenen bir mantarın organik maddeyle beslenmesinde hangi sıra doğrudur?",
      answers: [
        { label: "Emilim → büyük besinin dışarıda parçalanması", feedback: "Soruda büyük besin önce dışarıda küçültülür. Emilim daha sonra gerçekleşir." },
        { label: "Enzim salgısı → dışarıda parçalanma → küçük ürünlerin emilimi", correct: true, feedback: "Salgılanan enzim dış ortamda çalışır. Küçük ürünler sonra hücreye geçer." },
        { label: "Fotosentez → büyük besinin emilimi", feedback: "Mantarlar heterotroftur. Buradaki süreç dış sindirim ve emilimdir." },
      ],
    },
    ending: "Şef masayı ikiye böldü. Sağda dış mutfak, solda emilim kapısı kaldı.",
  },
  {
    id: "alti-bacakli-bilet-kontrolu",
    lessonId: "omurgasizlar",
    title: "Altı Bacaklı Bilet Kontrolü",
    place: "BİYO-KAOS eklembacaklı istasyonu",
    hook: "Ergin örneği tanırken anten ve gövde bilgisiyle bacak sayısını birlikte kullan.",
    scene: [
      { speaker: "Kontrolör", text: "Sekiz bacaklı yolcu böcek sırasına geçsin, fazla bacakları da bedava!" },
      { speaker: "Aion", text: "Bütün eklembacaklılar böcek değil. Bacak, anten ve bölümleri birlikte oku." },
    ],
    method: "Ergin böceklerde göğse bağlı üç çift yürüme bacağı bulunur. Baş, göğüs ve karın belirgindir, bir çift anten vardır. Örümceğimsilerde dört çift yürüme bacağı vardır ve anten bulunmaz.",
    activity: { figureTitle: "Böcek mi, başka eklembacaklı mı?", instructions: "Örnekleri karşılaştırırken bacakları ve anteni ayrı say. Sınıflandırmaya hangi verilerin birlikte uyduğunu söyle." },
    example: { question: "Ergin örnekte dört çift yürüme bacağı var ve anten yok. Neden böcek sınıfına uymaz?", steps: ["Böcekte üç çift yürüme bacağı beklenir.", "Sekiz bacak ve anten yokluğu örümceğimsi modeliyle uyumludur."] },
    challenge: {
      title: "İkinci Yolcu Bileti",
      question: "Ergin eklembacaklı örneğinde baş, göğüs ve karın, bir çift anten ve göğüste üç çift bacak gözleniyor. Hangi gruba uyar?",
      answers: [
        { label: "Örümceğimsiler", feedback: "Bu grupta dört çift yürüme bacağı ve anten yokluğu beklenir." },
        { label: "Yumuşakçalar", feedback: "Bu gözlemler eklembacaklı böcek yapısına ait. Yumuşakça gövde modeli farklıdır." },
        { label: "Böcekler", correct: true, feedback: "Üç vücut bölümü, bir çift anten ve üç çift göğüs bacağı birlikte böceklerle uyumlu." },
      ],
    },
    ending: "Kontrolör tek başına bacak fişi yerine üç gözlemi birlikte yazdı.",
  },
  {
    id: "baligin-tek-turlu-kalbi",
    lessonId: "omurgalilar",
    title: "Balığın Tek Turlu Kalbi",
    place: "BİYO-KAOS dolaşım tüneli",
    hook: "Kanı kalpten başlayıp aynı kalbe dönene kadar izle.",
    scene: [
      { speaker: "Mikro-Bot", text: "Solungaçtan çıkan kanı tekrar kalbe gönderdim. Bütün turlar böyle." },
      { speaker: "Aion", text: "Balık modeli farklı. Solungaçtan sonra kanın hangi istasyona gittiğini izle." },
    ],
    method: "Tipik balık dolaşımı okul modelinde tek dolaşımdır. Kan kalpten solungaca, oradan vücuda, sonra kalbe döner. Bir tam turda aynı kan kalpten bir kez geçer.",
    activity: { figureTitle: "Balık: solungaç ve tek dolaşım", instructions: "Ok yönlerini kalpten başlayarak takip et. Solungaç ve vücut arasına ikinci bir kalp durağı eklenip eklenmediğini kontrol et." },
    example: { question: "Bu modelde kan solungaçtan sonra nereye gider?", steps: ["Kan solungaçta oksijen alır.", "Daha sonra vücut dokularına ilerler ve oradan kalbe döner."] },
    challenge: {
      title: "İkinci Tünel Turu",
      question: "Tipik balık modelinde kanın kalpten başlayıp yeniden kalbe döndüğü doğru sıra hangisidir?",
      answers: [
        { label: "Kalp → solungaç → vücut → kalp", correct: true, feedback: "Solungaçtan çıkan kan vücuda gider. Tam turda kalpten bir kez geçilir." },
        { label: "Kalp → vücut → solungaç → kalp", feedback: "Modelde ilk durak solungaç. Kalpten çıkan okun yönüne bak." },
        { label: "Kalp → solungaç → kalp → vücut → kalp", feedback: "İki kalp geçişi eklediğin bu rota tek dolaşımı göstermez." },
      ],
    },
    ending: "Mikro-Bot tek tura gerekli durağı yazdı. Solungaç çıkışına hayalî kalp eklemedi.",
  },
] satisfies AcademyEpisode[];
