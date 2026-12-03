import type { AcademyEpisode } from "./academyEpisodes";
import { photosynthesisTemperatureTitle } from "./photosynthesisTemperature";
import { carbonEnergyTitle } from "./carbonEnergyComparison";

export const academyAytPhotosynthesis = [
  {
    id: "atp-cebinin-uc-fosfati",
    lessonId: "atp-metabolizma",
    title: "ATP Cebinin Üç Fosfatı",
    place: "BİYO-KAOS Kloroplast İstasyonu · enerji aktarımı",
    hook: "ATP’nin yapısını, hücredeki kısa süreli enerji aktarımıyla eşleştir.",
    scene: [
      {
        speaker: "Kloro-Çiçek",
        text: "Bütün yılın enerjisini ATP cebinde saklayacağım. Bir daha depo kurmam."
      },
      {
        speaker: "Aion",
        text: "ATP genellikle yapılıp yeniden kullanılır. Uzun süreli besin stoku gibi düşünme."
      }
    ],
    method: "ATP adenin, riboz ve üç fosfat grubu içerir. ATP’nin ADP ve inorganik fosfata hidrolizi, uygun eşleşmeyle enerji gerektiren işlere katkı verebilir. Hücre ADP’den yeniden ATP yapabilir.",
    activity: {
      figureTitle: "ATP’nin parçalarını say, besinle rolünü karıştırma",
      instructions: "Adenin, riboz ve fosfatı bul. ATP’den ADP’ye geçerken hangi bölümün ayrıldığını izle."
    },
    example: {
      question: "ATP ve ADP arasındaki fosfat farkı kaçtır?",
      steps: [
        "ATP üç, ADP iki fosfat grubu taşır.",
        "Aradaki fark bir fosfat grubudur."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · enerji aktarımı",
      question: "Bir hücresel taşıma olayı ATP hidroliziyle eşleştirilmiş. Basit modelde ATP’nin doğrudan hidroliz ürünleri hangisidir?",
      answers: [
        {
          label: "ADP ve inorganik fosfat",
          correct: true,
          feedback: "ATP’den terminal fosfat ayrılınca ADP ve inorganik fosfat oluşur."
        },
        {
          label: "Glikoz ve oksijen",
          feedback: "Bu ikili ATP hidrolizinin doğrudan ürünleri değildir."
        },
        {
          label: "Yalnız yeni ATP",
          feedback: "Bu, hidroliz değil ATP sentezi yönünü anlatır."
        }
      ]
    },
    ending: "Kloro-Çiçek ATP’yi dolaşan iş fişi olarak etiketledi. Depoyu enerji aktarımından ayrı tuttu."
  },
  {
    id: "kloroplastin-karbon-giris-fisi",
    lessonId: "ayt-fotosentez-genel",
    title: "Kloroplastın Karbon Giriş Fişi",
    place: "BİYO-KAOS Kloroplast İstasyonu · fotosentezin girdileri",
    hook: "Işığın enerji katkısını, karbonun madde kaynağından ayır.",
    scene: [
      {
        speaker: "Kloro-Çiçek",
        text: "Işık geldi, karbon da onunla gelmiş olmalı. Çıkışa organik madde yazdım."
      },
      {
        speaker: "Aion",
        text: "Işık enerji taşır. Üründe bulunan karbon atomlarının hangi girdiden geldiğini de bul."
      }
    ],
    method: "Fotosentez ışık enerjisinin kimyasal süreçlerle organik maddenin yapımında kullanılmasını sağlar. Oksijenli fotosentezde organik ürünlerin karbonu CO₂’den gelir. Açığa çıkan O₂’nin kaynağı suyun parçalanmasıdır.",
    activity: {
      figureTitle: "Brüt ve net denklemi oku",
      instructions: "Modelde karbonlu girdiyi ve suyu ayrı göster. Enerjiyi bir atom kaynağı gibi sayma."
    },
    example: {
      question: "Işığın fotosentezdeki görevi karbon atomu sağlamak mıdır?",
      steps: [
        "Işık enerji sağlar.",
        "Organik maddenin karbonu CO₂’den gelir."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · fotosentezin girdileri",
      question: "Oksijenli fotosentezde organik ürünün karbon kaynağı ve salınan oksijenin kaynağı sırasıyla hangisidir?",
      answers: [
        {
          label: "CO₂ ve su",
          correct: true,
          feedback: "CO₂ karbon getirir. O₂, suyun ışığa bağlı süreçte parçalanmasından çıkar."
        },
        {
          label: "Su ve CO₂",
          feedback: "Karbon taşıyan girdi CO₂’dir. Su karbon taşımaz."
        },
        {
          label: "Işık ve su",
          feedback: "Su, O₂ için doğru. Işık enerji sağlar ama karbon atomu değildir."
        }
      ]
    },
    ending: "Kloro-Çiçek enerji ve atom girişlerini iki farklı renkten ve iki ayrı etiketten okuyor."
  },
  {
    id: "iki-evrenin-gidis-donus-fisi",
    lessonId: "ayt-fotosentez-tepkimeler",
    title: "İki Evrenin Gidiş Dönüş Fişi",
    place: "BİYO-KAOS Kloroplast İstasyonu · fotosentez süreci",
    hook: "Işığa bağlı tepkimelerin sağladığı taşıyıcıları karbon bağlama adımıyla ilişkilendir.",
    scene: [
      {
        speaker: "Kloro-Çiçek",
        text: "İkinci tezgâhta doğrudan ışık düğmesi yok. İlk tezgâhı fişten çektim."
      },
      {
        speaker: "Aion",
        text: "Karbon tarafının hangi fişleri ilk evreden aldığını izle. Doğrudan ışık almamak, ötekinden bağımsız olmak anlamına gelmez."
      }
    ],
    method: "Işığa bağlı süreç tilakoit zarında gerçekleşir ve ATP ile NADPH sağlar. Karbon bağlama süreci stromada bu ürünleri kullanır. İki evre bu aktarım üzerinden birbirine bağlıdır.",
    activity: {
      figureTitle: "İki evre birbiriyle bağlantılıdır",
      instructions: "Tilakoit ve stromayı ayrı bul. ATP ve NADPH oklarının hangi yönde olduğunu kontrol et."
    },
    example: {
      question: "Karbon bağlama evresi ışığı doğrudan kullanmasa da hangi evrenin ürünlerine dayanır?",
      steps: [
        "ATP ve NADPH kullanılır.",
        "Bu taşıyıcılar ışığa bağlı evrede sağlanır."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · fotosentez süreci",
      question: "Bir modelde ışığa bağlı evre duruyor ve eldeki ATP ile NADPH tükeniyor. Karbon bağlamanın sürmesi için neden bir engel oluşur?",
      answers: [
        {
          label: "Gerekli enerji ve indirgeme taşıyıcıları yenilenmez.",
          correct: true,
          feedback: "Birinci evre, karbon bağlamanın kullandığı ATP ve NADPH’yi sağlar."
        },
        {
          label: "Stromaya daha çok ışık düştüğü için",
          feedback: "Soruda engel taşıyıcıların tükenmesi. Işığın doğrudan düşüşü verilmiyor."
        },
        {
          label: "Organik ürünler artık karbon içermez.",
          feedback: "Karbon içeriğinin kaybı verilen sonucuyla ilgili değil."
        }
      ]
    },
    ending: "Kloro-Çiçek iki masayı ayırdı ama aradaki gidiş dönüş fişini sökmedi."
  },
  {
    id: "isigin-durmayan-platosu",
    lessonId: "fotosentez-hiz-faktorleri",
    title: "Işığın Durmayan Platosu",
    place: "BİYO-KAOS Kloroplast İstasyonu · hız grafiği",
    hook: "Bir grafikte ışık artışı sürerken hızın neden sabit kalabileceğini incele.",
    scene: [
      {
        speaker: "Kloro-Çiçek",
        text: "Projektörü sonuna kadar açtım. Grafiğin hep yukarı gitmesini söyledim."
      },
      {
        speaker: "Aion",
        text: "Sürgü hareket ediyor. Eğrinin yatay kaldığı yerde başka bir sınırlayıcı arayalım."
      }
    ],
    method: "Işık düşükken artan ışık şiddeti fotosentez hızını artırabilir. Bir aralıkta eğri plato yaparsa ışık artışına belirgin hız yanıtı görülmez. CO₂, sıcaklık veya başka bir koşul sınırlayıcı olabilir. Tek bir grafikten hangisinin sınırladığı kesin belirlenmez.",
    activity: {
      figureTitle: "Işık artışı ve doygunluk platosu",
      instructions: "Sürgüyü düşük, orta ve yüksek ışığa taşı. Eğim ve plato oluşumunu ayrı oku."
    },
    relatedActivity: {
      figureTitle: photosynthesisTemperatureTitle,
      instructions: "Kloro-Çiçek projektörü iki ayrı ayarda sabitledi. Her ayarda 20 ve 30 °C’yi karşılaştır. Artış hangisinde daha büyük?"
    },
    example: {
      question: "Işık iki aralıkta artırılıyor. İlk aralıkta hız artıyor, ikinci aralıkta değişmiyor. Işık sınırlaması nerede daha olası?",
      steps: [
        "Hızın değiştiği aralıkta ışık artışına yanıt var.",
        "Plato aralığında başka sınırları ayrıca araştırmak gerekir."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · hız grafiği",
      question: "Yüksek ışık aralığında hız sabit. Sınırlayıcı değişkeni ayırt etmek için hangi karşılaştırma uygundur?",
      answers: [
        {
          label: "Işığı ve sıcaklığı sabit tutup CO₂ düzeyini değiştir.",
          correct: true,
          feedback: "Yalnız bir değişkeni değiştirmek CO₂’nin etkisini yorumlatır."
        },
        {
          label: "Işık, sıcaklık ve CO₂’yi birlikte artır.",
          feedback: "Birlikte değişirlerse hız farkının nedenini tek değişkene bağlayamazsın."
        },
        {
          label: "Plato gözlenince CO₂’nin kesin sınırladığına karar ver.",
          feedback: "Plato, sınırlayan etkeni tek başına tanımlamaz."
        }
      ]
    },
    ending: "Kloro-Çiçek projektörü sabitledi. İkinci koşulu bağımsız ölçmek için yeni fiş açtı."
  },
  {
    id: "kemosentezin-iki-ayri-girdisi",
    lessonId: "kemosentez-enerji-karbon",
    title: "Kemosentezin İki Ayrı Girdisi",
    place: "BİYO-KAOS Kloroplast İstasyonu · enerji ve karbon kaynakları",
    hook: "Kemosentez modelinde enerji veren kimyasal olayla karbon kaynağını ayır.",
    scene: [
      {
        speaker: "Kloro-Çiçek",
        text: "Işıkları kapattım. Karbon bağlayan bütün görevleri otomatik durdurdum."
      },
      {
        speaker: "Aion",
        text: "Bazı canlılar kimyasal dönüşümlerden enerji alabilir. Karbonu hangi maddeden sağladığını ayrı izle."
      }
    ],
    method: "Kemosentez yapan bazı canlılar inorganik maddelerin yükseltgenmesinden enerji elde eder. Bu enerji, CO₂ gibi inorganik karbonun organik maddeye katılmasına olanak verir. Enerji kaynağı ile karbon kaynağı aynı işlevde değildir.",
    activity: {
      figureTitle: "Üç ayrı soruyu sırayla sor",
      instructions: "Enerji, elektron ve karbon kaynağı etiketlerini aç. Işık olmadan enerji akışının nasıl gösterildiğini oku."
    },
    relatedActivity: {
      figureTitle: carbonEnergyTitle,
      instructions: "Aion iki hattın başlangıçta açık olduğunu gösteriyor. Bir girdiyi kes ve hangi hattın yeni karbon bağlamayı sürdürebildiğini karşılaştır."
    },
    example: {
      question: "Bir canlı inorganik bileşik dönüşümünden enerji sağlıyor ve CO₂ bağlıyor. Buradaki ayrı roller neler?",
      steps: [
        "Kimyasal dönüşüm enerjiye katkı verir.",
        "CO₂ organik ürünlerin karbon kaynağıdır."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · enerji ve karbon kaynakları",
      question: "Bir örnekte ışık kullanılmıyor, enerji inorganik bir bileşiğin oksidasyonundan, karbon CO₂’den sağlanıyor. Hangi süreçle uyumludur?",
      answers: [
        {
          label: "Kemosentez",
          correct: true,
          feedback: "Enerji kimyasal oksidasyondan geliyor, karbon CO₂’den organik ürüne bağlanıyor."
        },
        {
          label: "Işığa bağlı fotosentez",
          feedback: "Soru enerji kaynağı olarak ışık vermiyor."
        },
        {
          label: "Yalnız organik besin tüketimi",
          feedback: "Bu örnekte karbon için mevcut organik besin değil CO₂ kullanılıyor."
        }
      ]
    },
    ending: "Kloro-Çiçek elektrik düğmesiyle karbon girişini aynı hat gibi saymadı."
  }
] satisfies AcademyEpisode[];
