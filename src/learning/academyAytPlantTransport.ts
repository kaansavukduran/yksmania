import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytPlantTransport = [
  {
    id: "ksilemin-yukaridan-ceken-ipi",
    lessonId: "bitki-madde-tasinmasi",
    title: "Ksilemin Yukarıdan Çeken İpi",
    place: "BİYO-KAOS Bitki İstasyonu · su taşınması",
    hook: "Terleyen yapraktan başlayan çekimin köke kadar nasıl iletilebildiğini takip et.",
    scene: [
      {
        speaker: "Tıkalı Ksilem Kurdu",
        text: "Suyu yalnız alttan iten pompa arıyorum. Yaprak tarafındaki hava deliğini kapattım."
      },
      {
        speaker: "Aion",
        text: "Buharlaşma üst uçta başlarsa su sütununda nasıl bir çekim oluşur? Moleküllerin birbirini tuttuğunu düşün."
      }
    ],
    method: "Yaprak yüzeyindeki buharlaşma ksilemde gerilim oluşturabilir. Su moleküllerinin kohezyonu sürekli su sütununda çekimin aşağıya iletilmesine katkı verir. Adezyon, suyun damar duvarıyla etkileşimidir. Kök basıncı bazı koşullarda ek rol oynayabilir.",
    activity: {
      figureTitle: "Terleme çekimini buharlaşma yüzeyinde başlat",
      instructions: "Yapraktan başlayarak su sütununun köke kadar sürekliliğini izle."
    },
    example: {
      question: "Su moleküllerinin birbirini çekmesi hangi kavramdır?",
      steps: [
        "Etkileşim su ile su arasında.",
        "Bu kohezyondur."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci deneyi · su taşınması",
      question: "Bir bitki modelinde yapraktaki terleme çekimi oluşuyor fakat ksilemdeki kesintisiz su sütunu bozuluyor. Bu değişim neyi doğrudan zorlaştırır?",
      answers: [
        {
          label: "Çekimin su sütunuyla köke iletilmesini",
          correct: true,
          feedback: "Kohezyonla bağlı, sürekli sütun çekimin uzak bölgelere iletilmesine yardım eder."
        },
        {
          label: "Polenin dişi organa taşınmasını",
          feedback: "Sorudaki değişim su hattında. Polen yolu başka bir süreç."
        },
        {
          label: "Bütün şekerlerin anında üretilmesini",
          feedback: "Model çekimin iletilmesini açıklıyor. Şeker üretimi doğrudan verilen süreç değil."
        }
      ]
    },
    ending: "Kurt pompa faturası yerine yaprak ve kök arasındaki su sütunu haritasını çıkardı."
  },
  {
    id: "uc-bitki-isaretinin-karmasasi",
    lessonId: "stoma-nodul-mikoriza",
    title: "Üç Bitki İşaretinin Karmaşası",
    place: "BİYO-KAOS Bitki İstasyonu · stoma ve kök ortaklıkları",
    hook: "Stoma, nodül ve mikorizayı konum ve işlevle ayırt et.",
    scene: [
      {
        speaker: "Tıkalı Ksilem Kurdu",
        text: "Üç terimi de yaprak gözenekleri klasörüne attım. Etiketlere sığdılar."
      },
      {
        speaker: "Aion",
        text: "Bir tanesi yapraktaki açıklıkla, ikisi kökte farklı ortaklarla ilgili. Haritadan kontrol et."
      }
    ],
    method: "Stoma gaz ve su buharı alışverişini düzenleyen bir açıklıktır. Baklagil kök nodüllerinde bitkiyle birlikte yaşayan bazı bakteriler azot bağlanmasına katkı verir. Mikoriza, bitki kökü ile mantar arasındaki ilişkidir ve su veya mineral alımına katkı verebilir.",
    activity: {
      figureTitle: "Üç yapıyı yer ve görevden ayır",
      instructions: "Her kartta yer ve ortak türünü oku. Nodül ile mikorizanın birbirinin adı olmadığını doğrula."
    },
    example: {
      question: "Bitki kökü ile mantar arasındaki ilişki hangi terimle adlandırılır?",
      steps: [
        "Ortaklardan biri mantardır.",
        "Bu ilişki mikoriza olarak adlandırılır."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci deneyi · stoma ve kök ortaklıkları",
      question: "Kök örneğinde mantar bağlantısına dair kanıt var ve mineral alımı artmış. Hangi açıklama desteklenir?",
      answers: [
        {
          label: "Mikoriza ilişkisinin mineral alımına katkısı",
          correct: true,
          feedback: "Verilen ortak mantar, konum kök ve gözlem mineral alımı."
        },
        {
          label: "Yapraktaki stomanın bakterili nodüle dönüşmesi",
          feedback: "Bu ilişki kökte bulunuyor. Stoma farklı bir yapı."
        },
        {
          label: "Her kök ortaklığının aynı tip bakteriyle kurulması",
          feedback: "Örnekte kanıtlanan ortak mantar. Bundan tüm ortaklıklar genellenemez."
        }
      ]
    },
    ending: "Kurt üç kartın altına yer ve görev yazdı. Mantar fişi yaprak kapısına gitmiyor."
  },
  {
    id: "surgu-baskaninin-yan-dallari",
    lessonId: "bitki-hormonlari",
    title: "Sürgü Başkanının Yan Dalları",
    place: "BİYO-KAOS Bitki İstasyonu · hormon düzenlemesi",
    hook: "Tepe tomurcuğunun yan tomurcuklar üzerindeki baskınlığını bitki modelinde yorumla.",
    scene: [
      {
        speaker: "Tıkalı Ksilem Kurdu",
        text: "Tepe açıkken yan dallara hiç ışık gitmiyor diye raporladım. Gölgeyi ölçmedim."
      },
      {
        speaker: "Aion",
        text: "Tepe ve yan tomurcukların gelişimini düzenleyen sinyalleri incele. Koşulları eşit olan iki modeli ayır."
      }
    ],
    method: "Apikal baskınlıkta sürgün ucundan gelen hormon sinyalleri yan tomurcukların gelişmesini sınırlayabilir. Tepe tomurcuğu ortadan kalktığında bazı yan tomurcukların büyümesi kolaylaşabilir. Etki bitki ve diğer şartlara bağlıdır.",
    activity: {
      figureTitle: "Apikal baskınlıkta yeri ve uygulamayı izle",
      instructions: "Tepeyle yan tomurcukları ayrı bul. İki modelde yan dal gelişiminin hangi yönde değiştiğini karşılaştır."
    },
    example: {
      question: "Sürgün ucu, bazı yan tomurcukların büyümesini baskılıyorsa bu ilişkiye ne denir?",
      steps: [
        "Uç kısmın yan gelişimi kısıtlaması söz konusu.",
        "Apikal baskınlık."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci deneyi · hormon düzenlemesi",
      question: "Aynı tür iki bitki modelinde diğer koşullar aynı. Birinde tepe tomurcuğu yok, diğerinde var. Apikal baskınlık modelinde ilk bitkide hangi sonuç görülebilir?",
      answers: [
        {
          label: "Yan tomurcukların gelişimi artabilir.",
          correct: true,
          feedback: "Tepeye bağlı baskılanma azaldığında yan büyüme kolaylaşabilir."
        },
        {
          label: "Bütün yan tomurcuklar anında yok olur.",
          feedback: "Modelde baskılanmanın azalması, yan tomurcukların kaybolmasını gerektirmez."
        },
        {
          label: "Bitki artık ksilem taşıyamaz.",
          feedback: "Tepe kontrolü, ksilemin tüm taşımasının zorunlu olarak kaybolması anlamına gelmez."
        }
      ]
    },
    ending: "Kurt yalnız tepe görüntüsü değil, yan tomurcukların gerçek büyüme kaydını aldı."
  },
  {
    id: "surgu-yon-okunun-kayip-yari",
    lessonId: "bitkilerde-hareket",
    title: "Sürgünün Kayıp Yön Oku",
    place: "BİYO-KAOS Bitki İstasyonu · yönelim",
    hook: "Büyüme yönünün uyaran yönüne bağlı olup olmadığını deney modeliyle ayırt et.",
    scene: [
      {
        speaker: "Tıkalı Ksilem Kurdu",
        text: "Bitkiye tek taraftan ışık verdim. Kıvrılmayı çizince yönün hangi taraf olduğunu kestim."
      },
      {
        speaker: "Aion",
        text: "Uyaran yönünü işaretle. Aynı bitki modelinde aydınlatma tarafı değişince sonuç nasıl değişiyor?"
      }
    ],
    method: "Tropizma, büyümenin uyaranın yönüyle ilişkili biçimde yönelmesidir. Sürgünün ışığa doğru büyümesi pozitif fototropizmadır. Nasti hareketinde yanıt yönü uyaranın geldiği yönle aynı şekilde belirlenmez.",
    activity: {
      figureTitle: "Uyaranı değiştirerek sınıflamayı sınayabilirsin",
      instructions: "Uyaran yönünü değiştir. Hareket yönünün ışığa göre değişmesini, yalnız bir temasla gerçekleşen harekete karıştırma."
    },
    example: {
      question: "Bir sürgün sağdaki ışığa doğru büyüyor. Hangi örnek?",
      steps: [
        "Büyüme yönü ışığın yönüyle ilişkili.",
        "Pozitif fototropizma."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci deneyi · yönelim",
      question: "Işık yönü sağdan sola alındığında yeni sürgün büyümesi ışığın yeni yönüne dönüyor. Buna göre en uygun sınıflama hangisi?",
      answers: [
        {
          label: "Pozitif fototropizma",
          correct: true,
          feedback: "Yönlü uyaran ışık ve büyüme ona doğru."
        },
        {
          label: "Nasti, çünkü yönün önemi yok",
          feedback: "Modelde yön değişince büyüme yönü de değişiyor."
        },
        {
          label: "Yalnız gravitropizma",
          feedback: "Verilen uyarı değişimi yer çekimi değil, ışık yönü."
        }
      ]
    },
    ending: "Kurt kâğıdın kesilen tarafını geri ekledi. Büyüme oku ile ışık oku ayrı görünüyor."
  },
  {
    id: "bitkinin-bolunen-gece-fisi",
    lessonId: "bitki-fotoperiyodizm",
    title: "Bitkinin Bölünen Gece Fişi",
    place: "BİYO-KAOS Bitki İstasyonu · fotoperiyodizm",
    hook: "Çiçeklenme modelinde toplam karanlık ile kesintisiz karanlığı ayır.",
    scene: [
      {
        speaker: "Tıkalı Ksilem Kurdu",
        text: "On iki saat karanlığı ikiye böldüm. Toplam aynı, çiçek de aynı çıkmalı."
      },
      {
        speaker: "Aion",
        text: "Bitkinin modelde toplam süreyi mi, kesintisiz geceyi mi kullandığına bak."
      }
    ],
    method: "Bazı bitkilerde çiçeklenme ışık-karanlık düzenine bağlıdır. Bir kısa gün örneğinde gerekli kesintisiz gece sağlanmadığında çiçeklenme uyarısı oluşmayabilir. Kısa bir ışık kesintisi toplam karanlık süresi çok değişmese bile uzun geceyi bölebilir.",
    activity: {
      figureTitle: "Toplam karanlık ile kesintisiz karanlığı ayır",
      instructions: "Geceyi bir ışıkla kes. Toplam karanlığı ve en uzun kesintisiz parçayı ayrı ölç."
    },
    example: {
      question: "Kesintisiz gece gerektiren bir örnekte ışık darbesi geceyi nasıl etkiler?",
      steps: [
        "Karanlık iki parçaya ayrılır.",
        "Her bir kesintisiz parça toplam karanlıktan daha kısa kalabilir."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci deneyi · fotoperiyodizm",
      question: "Modelde çiçeklenme için en az 10 saat kesintisiz karanlık gerekir. A’da 12 saat aralıksız, B’de arada ışık olacak şekilde 6 + 6 saat karanlık var. Hangisi koşulu karşılar?",
      answers: [
        {
          label: "Yalnız A",
          correct: true,
          feedback: "A’nın en uzun kesintisiz karanlığı 12, B’nin 6 saattir."
        },
        {
          label: "A ve B",
          feedback: "İkisinin toplamı eşit ama aranan kesintisiz süre."
        },
        {
          label: "Yalnız B",
          feedback: "Aradaki ışık B’nin kesintisiz gece süresini kısaltır."
        }
      ]
    },
    ending: "Kurt gece parçalarının arasına ışık için boşluk çizdi. Artık yalnız toplamı okumuyor."
  }
] satisfies AcademyEpisode[];
