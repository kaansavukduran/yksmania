import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytReproduction = [
  {
    id: "spermin-iki-ayri-adresi",
    lessonId: "erkek-ureme-organlari",
    title: "Spermin İki Ayrı Adresi",
    place: "BİYO-KAOS Zaman Atölyesi · üretim ve olgunlaşma",
    hook: "Sperm hücresinin oluştuğu ve olgunlaşmayı sürdürdüğü yapıları ayır.",
    scene: [
      {
        speaker: "Zaman Çarkı",
        text: "Bütün hücreler son durakta ortaya çıkar diye otobüs haritasını tek durak yaptım."
      },
      {
        speaker: "Aion",
        text: "Sperm oluşumu nerede başlar? Sonraki olgunlaşma yeri başlangıçla aynı olmayabilir."
      }
    ],
    method: "Sperm oluşumu testisteki seminifer tüpçüklerde gerçekleşir. Hücreler daha sonra epididimise geçerek olgunlaşmayı sürdürür. Taşıma kanalları hücrelerin oluştuğu yerden farklı iş görür.",
    activity: {
      figureTitle: "Seminifer tüpçükte hücrelerin düzeni",
      instructions: "Tüpçükteki oluşum basamaklarını sırayla aç. Sonraki olgunlaşmayı yolun devamı olarak düşün."
    },
    example: {
      question: "Sperm hücrelerinin oluşumu hangi organda gerçekleşir?",
      steps: [
        "Oluşum seminifer tüpçüklerde ilerler.",
        "Bu tüpçükler testistedir."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci çizelgesi · üretim ve olgunlaşma",
      question: "Sperm üretim yeri ve üretimden sonraki önemli olgunlaşma yeri sırasıyla hangisidir?",
      answers: [
        {
          label: "Testis ve epididimis",
          correct: true,
          feedback: "Testiste oluşan sperm hücreleri olgunlaşmayı epididimiste sürdürür."
        },
        {
          label: "Epididimis ve testis",
          feedback: "Sıra ters. Hücreler önce testiste oluşur."
        },
        {
          label: "Mesane ve üreter",
          feedback: "Bu yapılar idrar yolundadır. Sperm oluşumu ve olgunlaşmasını açıklamaz."
        }
      ]
    },
    ending: "Zaman Çarkı haritaya oluşum ve olgunlaşma için iki ayrı durak koydu."
  },
  {
    id: "yumurtalik-vesikalarinin-iki-gisesi",
    lessonId: "ureme-kadin-organlar",
    title: "Yumurtalık ve Rahmin Ayrı İşleri",
    place: "BİYO-KAOS Zaman Atölyesi · yumurtalık ve rahim",
    hook: "Yumurtalık, yumurta kanalı ve rahmin görevlerini fiziksel konumla eşleştir.",
    scene: [
      {
        speaker: "Zaman Çarkı",
        text: "Bütün gelişimi rahme yazdım. Hücrenin nereden geldiğini haritaya koymayı unuttum."
      },
      {
        speaker: "Aion",
        text: "Yumurtalık hücreyi sağlar. Kanal ve rahmin sonraki görevlerini sırasıyla aç."
      }
    ],
    method: "Yumurtalık oosit gelişimi ve hormon üretimine katılır. Ovulasyonla oosit yumurtalıktan çıkar. Döllenme çoğunlukla yumurta kanalında olur. Embriyonun tutunması ve gelişimin sürmesi rahimle ilişkilidir.",
    activity: {
      figureTitle: "Önce görevleri yerlerine yerleştir",
      instructions: "Yumurtalık, kanal ve rahmi ayrı seç. Her yapının zaman çizelgesindeki yerini söyle."
    },
    example: {
      question: "Oositin ovulasyonda ayrıldığı yapı hangisi?",
      steps: [
        "Hücre olgunlaşmasının başladığı yere dön.",
        "Oosit yumurtalıktan çıkar."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci çizelgesi · yumurtalık ve rahim",
      question: "Döllenmenin sık görüldüğü yer ile embriyonun normalde tutunduğu yer sırasıyla hangisidir?",
      answers: [
        {
          label: "Yumurta kanalı ve rahim",
          correct: true,
          feedback: "Döllenme genellikle kanalda, tutunma rahim iç tabakasında gerçekleşir."
        },
        {
          label: "Rahim ve yumurtalık",
          feedback: "Döllenme ve tutunma yerleri yanlış sırada verildi."
        },
        {
          label: "Her ikisi yumurtalık",
          feedback: "Yumurtalık oositin geliştiği yer. Verilen sonraki basamaklar farklı yapılarda olur."
        }
      ]
    },
    ending: "Çark zaman çizelgesinin başına bir de yön haritası ekledi."
  },
  {
    id: "mayoz-sayacinin-bir-bolumu",
    lessonId: "ureme-gametogenez",
    title: "Mayoz Sayacının Bir Bölümü",
    place: "BİYO-KAOS Zaman Atölyesi · gamet oluşumu",
    hook: "Mayozun hücre sayısı, kromozom takımı ve oluşan ürün üzerindeki etkilerini ayrı say.",
    scene: [
      {
        speaker: "Zaman Çarkı",
        text: "Bütün sayılar bölünmede azalır. Ürün sayısına da yarım yazdım."
      },
      {
        speaker: "Aion",
        text: "Hangi sayıdan bahsediyoruz? Hücre sayısıyla hücre başına kromozom takımını karıştırma."
      }
    ],
    method: "Mayoz başlangıçtaki diploit hücreden haploit ürünlerin oluşmasını sağlar. Bir birincil spermatosit mayoz I ve II’yi tamamlayınca dört haploit spermatit oluşabilir. Sperm oluşumu için daha sonra farklılaşma sürer.",
    activity: {
      figureTitle: "Sperm yolunda çoğalma ve mayoz basamakları",
      instructions: "Hücre sayısı ve her hücrenin kromozom takımını ayrı satırlarda izle."
    },
    example: {
      question: "Bir birincil spermatosit mayozdan sonra kaç spermatit oluşturur?",
      steps: [
        "Mayoz I iki hücre oluşturur.",
        "Mayoz II sonunda dört haploit spermatit elde edilir."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci çizelgesi · gamet oluşumu",
      question: "İki birincil spermatosit kayıpsız olarak mayozu tamamlıyor. Kaç spermatit oluşur ve kromozom takımı nedir?",
      answers: [
        {
          label: "8 haploit spermatit",
          correct: true,
          feedback: "Bir hücre dört haploit ürün verir. İki başlangıç hücresi sekiz ürün oluşturur."
        },
        {
          label: "4 diploit spermatit",
          feedback: "Bir başlangıç hücresi dört ürün verir. Haploit takım diploitle karıştırılmamalı."
        },
        {
          label: "8 diploit spermatit",
          feedback: "Sayı doğru. Ancak gamet öncüllerinin mayoz sonu ürünleri haploittir."
        }
      ]
    },
    ending: "Çark iki sayaç kullandı. Hücre başına takım ile toplam hücre aynı peruğa girmiyor."
  },
  {
    id: "dongunun-takvim-karsiti",
    lessonId: "ureme-menstrual-dongu",
    title: "Döngünün Takvim Karşıtı",
    place: "BİYO-KAOS Zaman Atölyesi · hormon grafiği",
    hook: "Bir örnek grafikte hormon tepesinin zamandaki olayla ilişkisini bul.",
    scene: [
      {
        speaker: "Zaman Çarkı",
        text: "Takvime 14 yazıldı mı bütün zamansal olayları aynı güne alırım. Başka çizelge istemiyorum."
      },
      {
        speaker: "Aion",
        text: "Çizdiğimiz örnek bir model. Tepedeki hormonun hangi olaya yakın olduğunu oku."
      }
    ],
    method: "Menstrual döngünün süresi kişiye ve döngüye göre değişebilir. Örnek bir döngü grafiğinde LH hızla yükselir ve tepe civarında ovulasyon görülür. Sonraki evrede progesteronun artışı rahim iç tabakasının sürmesine katkı verir.",
    activity: {
      figureTitle: "LH tepesi ve ovulasyon",
      instructions: "Gün sürgüsünde önce LH’yi, sonra progesteronun geniş tepesini izle. Modeli evrensel takvim olarak yorumlama."
    },
    example: {
      question: "Örnek grafikte LH yükselişi ovulasyona yakın mı, yoksa bütün döngü boyunca sabit mi?",
      steps: [
        "Grafikte kısa ve belirgin tepe var.",
        "Bu tepe ovulasyonun çevresinde gözlenir."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci çizelgesi · hormon grafiği",
      question: "Bir döngü grafiğinde LH’nin kısa tepesinden sonra progesteron yükseliyor. Tepeyle en doğrudan ilişkilendirilen olay hangisi?",
      answers: [
        {
          label: "Ovulasyon",
          correct: true,
          feedback: "Kısa LH yükselişi folikülden oositin çıkışıyla ilişkilidir."
        },
        {
          label: "Döngünün bütün uzunluğunun sabitlenmesi",
          feedback: "Modeldeki bir olay zamanını her kişide aynı gün kabul edemeyiz."
        },
        {
          label: "DNA eşlenmesinin tamamen durması",
          feedback: "Verilen grafik üreme hormonlarıyla ilgili. DNA eşlenmesi için bu çıkarım yapılamaz."
        }
      ]
    },
    ending: "Çark sabit tarih kaşesini kaldırdı. Grafikte gerçekten ölçülen olayı işaretliyor."
  },
  {
    id: "embriyo-arsivinin-kucuk-odalari",
    lessonId: "ureme-embriyonik-gelisim",
    title: "Embriyo Arşivinin Küçük Odaları",
    place: "BİYO-KAOS Zaman Atölyesi · ilk bölünmeler",
    hook: "Erken bölünmelerde hücre sayısının artışıyla bütünün hacmini ayrı izle.",
    scene: [
      {
        speaker: "Zaman Çarkı",
        text: "Arşiv iki odaya ayrıldıysa dış duvar da iki kat uzar. Maketten bunu bekliyorum."
      },
      {
        speaker: "Aion",
        text: "Aynı alan içinde bölmeler eklenebilir. Dış sınırı ve içteki hücreleri ayrı ölç."
      }
    ],
    method: "Döllenme sonrası ilk mitozlar segmentasyon olarak adlandırılır. Bu dönemde hücre sayısı artarken başlangıçtaki bütünün hacmi belirgin biçimde büyümeyebilir. Sonra hücrelerin düzenlenmesi ve daha ileri gelişim aşamaları gelir.",
    activity: {
      figureTitle: "Segmentasyon: daha çok hücre, başlangıçta daha büyük olmayan bütün",
      instructions: "İlk bölünmeleri sırayla aç. Hücre sayısı ve toplam sınırın değişimini ayrı gözle."
    },
    example: {
      question: "Erken bir bölünmede iki hücre dört hücre oldu. Kesin artan ölçüm hangisi?",
      steps: [
        "Sayılan ayrı hücre sayısı iki katına çıktı.",
        "Bu bilgi tek başına toplam hacmin iki katına çıktığını göstermez."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci çizelgesi · ilk bölünmeler",
      question: "Aynı toplam hacimde erken embriyonun hücre sayısı 4’ten 8’e yükseliyor. Hücrelerin ortalama hacmi modelde nasıl değişir?",
      answers: [
        {
          label: "Yarıya düşer.",
          correct: true,
          feedback: "Aynı toplam hacmi iki kat hücre sayısına böldüğünde hücre başına ortalama yarıya iner."
        },
        {
          label: "İki katına çıkar.",
          feedback: "Hacim büyümüyor. Daha çok hücre aynı toplamı paylaşıyor."
        },
        {
          label: "Aynı kalır.",
          feedback: "Her hücre aynı hacimde kalsaydı toplam hacim iki kat olurdu."
        }
      ]
    },
    ending: "Çark yeni odaları çizdi. Dış duvarı yerinde bıraktı."
  }
] satisfies AcademyEpisode[];
