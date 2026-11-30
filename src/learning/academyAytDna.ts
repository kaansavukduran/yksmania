import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytDna = [
  {
    id: "nukleotidin-eksik-kutusu",
    lessonId: "nukleik-asitler-yapi",
    title: "Nükleotidin Eksik Kutusu",
    place: "BİYO-KAOS DNA Arşivi · nükleotit modeli",
    hook: "Bir nükleotidin baz, şeker ve fosfat parçalarını ayrı tanı.",
    scene: [
      {
        speaker: "Hatalı Baz Eşleyici",
        text: "Baz etiketini okudum. Paketi bütün nükleotit diye arşive koydum."
      },
      {
        speaker: "Aion",
        text: "Bir parçanın adı bütün kutunun içeriğini tarif etmez. Şeker ve fosfatı da bul."
      }
    ],
    method: "Nükleotit bir azotlu baz, beş karbonlu şeker ve fosfat grubu içerir. DNA’da şeker deoksiriboz, RNA’da ribozdur. Baz dizisiyle şeker-fosfat iskeleti farklı görevler taşır.",
    activity: {
      figureTitle: "Bir nükleotidi üç parçayla kur",
      instructions: "Modelin üç parçasını sırayla aç. DNA ve RNA etiketleri arasında değişen şekeri bul."
    },
    example: {
      question: "Bir yapı şeker ve baz içeriyor fakat fosfat içermiyor. Nükleotidin hangi parçası eksik?",
      steps: [
        "Şeker ve baz zaten bulunuyor.",
        "Tam nükleotit için fosfat da gerekir."
      ]
    },
    challenge: {
      title: "Arşivin ikinci kaydı · nükleotit modeli",
      question: "DNA modelindeki bir nükleotidi oluşturan bileşenler hangisidir?",
      answers: [
        {
          label: "Azotlu baz, deoksiriboz ve fosfat",
          correct: true,
          feedback: "DNA nükleotidinin üç bileşeni bunlardır."
        },
        {
          label: "Azotlu baz, riboz ve amino asit",
          feedback: "Riboz RNA ile ilişkilidir. Amino asit nükleotit bileşeni değildir."
        },
        {
          label: "Yalnız deoksiriboz ile azotlu baz",
          feedback: "Fosfat bileşeni listede eksik."
        }
      ]
    },
    ending: "Eşleyici kutuya üç ayrı bölme ekledi. Artık sadece görünen harfi saymıyor."
  },
  {
    id: "bilesim-arsivinin-ters-okumasi",
    lessonId: "kalitim-molekulu-kesfi",
    title: "Bileşim Arşivinin Ters Okuması",
    place: "BİYO-KAOS DNA Arşivi · Chargaff verisi",
    hook: "Çift zincirli DNA’da baz oranından eşini hesapla ve dizinin bu veriden okunamadığını gör.",
    scene: [
      {
        speaker: "Hatalı Baz Eşleyici",
        text: "Yüzde tablosu elimde. Artık bütün harflerin sırayla nerede olduğunu biliyorum."
      },
      {
        speaker: "Aion",
        text: "Yüzde sana toplamı verir. Diziyi çıkarmadan önce hangi iki bazın miktarı birlikte değişiyor?"
      }
    ],
    method: "Çift zincirli DNA’da A ile T, G ile C eşleşir. Bu yüzden toplam örnekte A ve T oranları, G ve C oranları eşittir. Bileşim tablosu harflerin sırasına ilişkin tek bir dizi belirlemez.",
    activity: {
      figureTitle: "Chargaff bileşimi ölçer, diziyi doğrudan çözmez",
      instructions: "Baz oranlarını karşılaştır. Genel toplamın yüzde yüz olduğunu ve dizinin ayrıca bilinmesi gerektiğini kontrol et."
    },
    example: {
      question: "Çift zincirli örnekte A %25 ise T yüzdesi nedir?",
      steps: [
        "A sayısı eşleşme nedeniyle T sayısına eşittir.",
        "T de %25 olur."
      ]
    },
    challenge: {
      title: "Arşivin ikinci kaydı · Chargaff verisi",
      question: "Çift zincirli bir DNA örneğinde A %18. G yüzdesi kaçtır?",
      answers: [
        {
          label: "%32",
          correct: true,
          feedback: "T de %18. G ve C’ye kalan %64 eşit ikiye bölünür."
        },
        {
          label: "%18",
          feedback: "%18, A ile eşleşen T’nin oranıdır. G başka bir çiftin üyesi."
        },
        {
          label: "%64",
          feedback: "Bu G ile C’nin toplamı. G tek başına yarısıdır."
        }
      ]
    },
    ending: "Eşleyici oran tablosunu dizi rafından çıkardı. İki ölçüm ayrı dosyaya girdi."
  },
  {
    id: "dna-fermuarinin-iki-yeni-kopyasi",
    lessonId: "dna-eslenmesi",
    title: "DNA Fermuarının İki Yeni Kopyası",
    place: "BİYO-KAOS DNA Arşivi · eşlenme modeli",
    hook: "Yarı korunumlu eşlenmede her yeni çiftte hangi zincirlerin bulunduğunu izle.",
    scene: [
      {
        speaker: "Hatalı Baz Eşleyici",
        text: "Eski iki fermuar kenarını bir çekmeceye, yeni ikisini başka çekmeceye koydum. Kopyalama tamam."
      },
      {
        speaker: "Aion",
        text: "Her eski kenar yeni zincire kalıp olur. İki ürünün etiketlerini tekrar yerleştir."
      }
    ],
    method: "Eşlenmede DNA’nın iki eski zinciri ayrılır. Her biri tamamlayıcı bir yeni zincir için kalıp görevi görür. Yarı korunumlu modelde oluşan iki DNA’nın her birinde bir eski ve bir yeni zincir bulunur.",
    activity: {
      figureTitle: "Neden biri kesintisiz, öteki parçalı?",
      instructions: "Açılan eski zincirlerle yeni çizilen zincirleri renk ve işaretleriyle ayır. İki ürünün de eski bir kalıp taşıdığını doğrula."
    },
    example: {
      question: "Bir DNA eşlenince iki ürünün tamamı yeni zincirlerden mi oluşur?",
      steps: [
        "Eski zincirler kalıp olarak ürünlerde yer alır.",
        "Her üründe bir eski ve bir yeni zincir bulunur."
      ]
    },
    challenge: {
      title: "Arşivin ikinci kaydı · eşlenme modeli",
      question: "Tek bir çift zincirli DNA bir kez yarı korunumlu eşlendi. İki ürün için hangisi doğrudur?",
      answers: [
        {
          label: "İki ürün de birer eski ve birer yeni zincir taşır.",
          correct: true,
          feedback: "Her eski zincirin yanına tamamlayıcı yeni zincir yapılır."
        },
        {
          label: "Bir üründe iki eski, diğerinde iki yeni zincir bulunur.",
          feedback: "Eski iki zincir farklı ürünlere ayrılır. Bu seçenek onları birlikte tutuyor."
        },
        {
          label: "Her üründe iki eski zincir bulunur.",
          feedback: "Başlangıçta yalnız iki eski zincir var ve yeni zincirler de üretiliyor."
        }
      ]
    },
    ending: "Eşleyici iki ürüne de bir eski ve bir yeni zincir fişi astı."
  }
] satisfies AcademyEpisode[];
