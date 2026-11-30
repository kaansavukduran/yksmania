import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytCirculation = [
  {
    id: "kalbin-tek-seri-bileti",
    lessonId: "dolasim-kalp",
    title: "Kalbin Tek Seri Bileti",
    place: "BİYO-KAOS Dolaşım İstasyonu · kalp odaları",
    hook: "Kanı kalbin sağ ve sol tarafından geçirerek iki dolaşımın birleştiği yolu kur.",
    scene: [
      {
        speaker: "Kaptan Lökosit",
        text: "Sağ ve sol kapılar iki farklı gişeye benziyor. Aynı kan bileti ikisinde geçmez diye düşündüm."
      },
      {
        speaker: "Aion",
        text: "Bilet yolcunun. Bir dolaşımın bittiği odadan ötekinin nasıl başladığını gör."
      }
    ],
    method: "Sağ karıncık kanı akciğerlere yollar. Akciğerlerden dönen kan sol kulakçığa gelir. Sol karıncık kanı vücuda pompalar. Vücuttan dönen kan sağ kulakçığa ulaşır.",
    activity: {
      figureTitle: "İki dolaşım, tek seri akış",
      instructions: "Akciğer ve vücut yollarını ayrı aç. Akciğerden çıkan kanın kalpte ilk girdiği odayı bul."
    },
    example: {
      question: "Sağ karıncık kanı hangi dolaşıma gönderir?",
      steps: [
        "Sağ karıncık akciğer atardamarına kan verir.",
        "Akciğer dolaşımı başlar."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · kalp odaları",
      question: "Akciğer kılcallarından çıkan bir alyuvar, aorta ulaşmadan önce kalbin hangi iki odasından geçer?",
      answers: [
        {
          label: "Sol kulakçık, sol karıncık",
          correct: true,
          feedback: "Akciğer toplardamarları kanı sol kulakçığa getirir. Sonraki oda sol karıncık."
        },
        {
          label: "Sağ kulakçık, sağ karıncık",
          feedback: "Bu sıra vücuttan dönen kan için geçerlidir. Verilen alyuvar akciğerden dönüyor."
        },
        {
          label: "Sol karıncık, sol kulakçık",
          feedback: "Akciğer çıkışını alan ilk oda kulakçıktır. Karıncık ondan sonra gelir."
        }
      ]
    },
    ending: "Kaptan kalp istasyonlarının kapı numaralarını ok yönüne göre yeniden astı."
  },
  {
    id: "damar-tabelasinin-oksijen-hatasi",
    lessonId: "dolasim-damarlar-starling",
    title: "Damar Tabelasının Oksijen Hatası",
    place: "BİYO-KAOS Dolaşım İstasyonu · damar yönü",
    hook: "Atardamar ve toplardamarı oksijen içeriğinden önce akış yönüne göre sınıflandır.",
    scene: [
      {
        speaker: "Kaptan Lökosit",
        text: "Oksijenli kargoya atardamar etiketi yapıştırıyorum. Akciğer ambarı itiraz etti."
      },
      {
        speaker: "Aion",
        text: "Haritayı kalbe göre oku. Damarın adı oksijen ölçüm cihazı değildir."
      }
    ],
    method: "Atardamar, kanı kalpten uzaklaştırır. Toplardamar, kalbe getirir. Akciğer atardamarı oksijence daha düşük kanı akciğere, akciğer toplardamarı oksijence zenginleşmiş kanı kalbe taşıyabilir.",
    activity: {
      figureTitle: "Damarın adı yönü anlatır",
      instructions: "Her damarın kalbe göre okunu takip et. Akciğer örneğinde ad ve oksijen durumunu ayrı söyle."
    },
    example: {
      question: "Akciğer atardamarı kalpten uzağa gidiyor ama oksijence daha düşük. Adı doğru mu?",
      steps: [
        "Kalbe göre yön dışarıya.",
        "Bu yüzden adı atardamar. Oksijen oranı adı değiştirmez."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · damar yönü",
      question: "Bir damar oksijence zenginleşmiş kanı akciğerden kalbe getiriyor. Nasıl sınıflanır?",
      answers: [
        {
          label: "Toplardamar",
          correct: true,
          feedback: "Kalbe doğru akış, toplardamar özelliğidir."
        },
        {
          label: "Atardamar, çünkü oksijeni yüksek",
          feedback: "Oksijen yüksekliği damar tipini belirlemez."
        },
        {
          label: "Kılcal damar, çünkü akciğerde başlıyor",
          feedback: "Verilen damar kalbe taşıyan dönüş yoludur. Kılcallar değişim bölgesidir."
        }
      ]
    },
    ending: "Kaptan okları temizledi. Okumadan verilen oksijen etiketlerine artık güvenmiyor."
  },
  {
    id: "kan-tupunun-yanlis-toplami",
    lessonId: "dolasim-kan-doku",
    title: "Kan Tüpünün Yanlış Toplamı",
    place: "BİYO-KAOS Dolaşım İstasyonu · kan doku",
    hook: "Hematokriti alyuvarların örnek hacmindeki payı olarak oku.",
    scene: [
      {
        speaker: "Kaptan Lökosit",
        text: "Tüpün altındaki kırmızı tabakayı görünce bütün sıvının yüzdesini yazdım. Payda zaten tüp."
      },
      {
        speaker: "Aion",
        text: "Tüp toplamı gerçekten payda. Ama pay olarak tam hangi tabakanın hacmini kullandığını göster."
      }
    ],
    method: "Kan plazma ve şekilli elemanlar içerir. Hematokrit, alyuvar hacminin kan örneğinin toplam hacmine oranıdır. Akyuvar ve kan pulcuklarının oluşturduğu ince ara tabaka alyuvar payı değildir.",
    activity: {
      figureTitle: "Plazma, serum ve hematokrit",
      instructions: "Tabakaları sırayla tanı. Alyuvar hacmini toplam örnek hacmiyle karşılaştır."
    },
    example: {
      question: "50 birim örnekte 20 birim alyuvar varsa hematokrit yüzde kaçtır?",
      steps: [
        "20/50 = 0,40.",
        "Yüzde olarak %40."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · kan doku",
      question: "Bir öğretim tüpünde toplam 80 hacim birimi kan, 36 birim alyuvar var. Hematokrit nedir?",
      answers: [
        {
          label: "%45",
          correct: true,
          feedback: "36/80 = 0,45. Payda bütün kan örneğidir."
        },
        {
          label: "%36",
          feedback: "36 bir hacim ölçümüdür. Yüzdeye çevirmek için toplam hacme böl."
        },
        {
          label: "%55",
          feedback: "Bu, alyuvar dışındaki bütün bölümün %’sidir. Soruda alyuvar payı isteniyor."
        }
      ]
    },
    ending: "Kaptan hacimlerin yanına birim yazdı ve yüzdeyi ikinci sütuna aldı."
  },
  {
    id: "lenf-kapisinin-tek-yonlu-fisi",
    lessonId: "lenf-sistemi",
    title: "Lenf Kapısının Tek Yönlü Fişi",
    place: "BİYO-KAOS Dolaşım İstasyonu · lenf hattı",
    hook: "Doku sıvısının lenf damarına alınmasıyla yeniden kan dolaşımına dönmesini ilişkilendir.",
    scene: [
      {
        speaker: "Kaptan Lökosit",
        text: "Geri dönüş borusunu iki yöne açtım. Böylece dokuya gelen çıkan belli olmaz."
      },
      {
        speaker: "Aion",
        text: "Tek yönlü kapaklara bak. Hangi tarafta sıvının vücut dolaşımına dönüşmesi gerekiyor?"
      }
    ],
    method: "Kılcallardan doku alanına geçen sıvının bir bölümü lenf kılcallarına alınır. Lenf damarları sıvıyı toplardamar sistemine geri taşır. Dokuya geliş ile geri dönüş dengesi bozulup sıvı birikirse ödem oluşabilir.",
    activity: {
      figureTitle: "Başlangıç damarı ve tek yönlü kapılar",
      instructions: "Doku arasından lenf kılcalına giden kapıyı izle. Modelde geri akışın nerede engellendiğini bul."
    },
    example: {
      question: "Lenf damarıyla taşınan sıvı normalde hangi dolaşıma geri katılır?",
      steps: [
        "Lenf büyük kanallara ulaşır.",
        "Sonunda toplardamar sistemine katılır."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · lenf hattı",
      question: "Bir modelde dokuya sıvı çıkışı aynı kalıyor, lenf damarına geri alınma azalıyor ve başka yollar değişmiyor. Dokuda ne beklenir?",
      answers: [
        {
          label: "Sıvı birikebilir.",
          correct: true,
          feedback: "Geri dönüş azalırken giriş sabit. Fark doku sıvısının birikmesine yol açabilir."
        },
        {
          label: "Doku sıvısı mutlaka azalır.",
          feedback: "Geri dönüşü azaltmak dokudan çıkan miktarı azaltır."
        },
        {
          label: "Herhangi bir birikim kesin imkânsızdır.",
          feedback: "Giriş ve çıkış dengesi değişti. Önce net akışa bak."
        }
      ]
    },
    ending: "Kaptan doku kasasına biriken sıvı için ayrı gösterge koydu."
  },
  {
    id: "bagisiklik-arsivinin-tanidik-karti",
    lessonId: "bagisiklik-sistemi",
    title: "Bağışıklık Arşivinin Tanıdık Kartı",
    place: "BİYO-KAOS Dolaşım İstasyonu · bağışıklık belleği",
    hook: "Bağışıklık belleğini özgül tanımayla ve tekrar karşılaşmayla ilişkilendir.",
    scene: [
      {
        speaker: "Kaptan Lökosit",
        text: "Bir kartı görünce arşive bütün isimleri birden bastım. Bellek hızlı olsun."
      },
      {
        speaker: "Aion",
        text: "Hızlı hatırlama belirli tanımaya bağlı. Önce hangi kartın daha önce görüldüğünü belirle."
      }
    ],
    method: "Doğal savunmanın bariyerleri geniş bir koruma sağlar. Edinilmiş bağışıklık belirli antijenlere karşı özgül yanıt ve bellek oluşturabilir. Aynı antijenle yeniden karşılaşmada bellek hücreleri daha hızlı yanıta katkı sağlayabilir.",
    activity: {
      figureTitle: "İlk karşılaşma ve antijene özgü bellek",
      instructions: "Grafikte ilk ve yeniden karşılaşmayı ayır. Bellek etkisini farklı bir antijene otomatik aktarma."
    },
    example: {
      question: "İlk karşılaşmada edinilmiş yanıtın hazırlanması neden tekrar karşılaşmadan daha uzun sürebilir?",
      steps: [
        "Özgül hücrelerin yanıtı ilk kez oluşur.",
        "Tekrar karşılaşmada bellek hücreleri yanıtı hızlandırabilir."
      ]
    },
    challenge: {
      title: "İstasyonun ikinci kaydı · bağışıklık belleği",
      question: "Bir modelde X antijenine özgü bağışıklık belleği oluşmuş, Y ile hiç karşılaşılmamış. Hangisi için belleğe bağlı daha hızlı yanıt beklenir?",
      answers: [
        {
          label: "Yeniden karşılaşılan X için",
          correct: true,
          feedback: "Bellek X’e özgüdür. Y için aynı koruma otomatik sonuç değildir."
        },
        {
          label: "Her antijen için eşit hızlanma",
          feedback: "Verilen bellek belli bir antijene özgü."
        },
        {
          label: "Yalnız yeni Y için",
          feedback: "Y ile önceki karşılaşma yok. X için belleği gösteren bilgi var."
        }
      ]
    },
    ending: "Kaptan arşive tek bir tarih ve doğru kart adını yazdı. Sonraki yoklamada eşleşmeyi oradan okuyor."
  }
] satisfies AcademyEpisode[];
