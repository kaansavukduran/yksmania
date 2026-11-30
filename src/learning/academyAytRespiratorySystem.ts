import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytRespiratorySystem = [
  {
    id: "alveolun-ince-gumruk-kapisi",
    lessonId: "solunum-organlar",
    title: "Alveolün İnce Gümrük Kapısı",
    place: "BİYO-KAOS Solunum İstasyonu · alveol",
    hook: "Hava yolunun taşıma göreviyle alveollerdeki gaz değişimini ayır.",
    scene: [
      {
        speaker: "Karbonmonoksit Hayaleti",
        text: "Havanın tamamını bronşta kana aldım. Alveol peronlarını boşaltın."
      },
      {
        speaker: "Aion",
        text: "Alışverişin yapılacağı yerde ince bir sınır ve kılcal damar ağı gerekiyor. Şemadan bul."
      }
    ],
    method: "Hava burun ve üst yollardan soluk borusu, bronş ve bronşiyoller üzerinden alveollere ulaşır. Gaz değişimi alveol havası ile kılcal kan arasında ince yüzey üzerinden difüzyonla olur. Alveollerin çokluğu toplam yüzeyi büyütür.",
    activity: {
      figureTitle: "Hava ile kan arasında ince ama gerçek bir sınır var",
      instructions: "Alveol havası, ince duvar ve kılcal kanı ayrı bul. Oksijen okunun hangi yönde ilerlediğini kontrol et."
    },
    example: {
      question: "Yüksek oksijen kısmi basıncı alveol havasında ise oksijen genel olarak hangi yöne geçer?",
      steps: [
        "Difüzyon yüksekten düşük kısmi basınca doğru olur.",
        "Oksijen alveolden kılcal kana geçer."
      ]
    },
    challenge: {
      title: "Yeni istasyon kaydı · alveol",
      question: "Aynı basınç farkı ve yüzey alanında alveol–kan sınırı kalınlaşırsa basit difüzyon modelinde ne beklenir?",
      answers: [
        {
          label: "Gaz geçişi yavaşlayabilir.",
          correct: true,
          feedback: "Geçilecek mesafe artar. Aynı itici farkla birim zamanda daha az geçiş olabilir."
        },
        {
          label: "Gaz geçişi mutlaka hızlanır.",
          feedback: "Kalınlaşma, difüzyon yolunu kısaltmaz."
        },
        {
          label: "Gaz geçişi artık soluk borusuna taşınır.",
          feedback: "Değişim yerini soluk borusu devralmaz. Verilen etki alveol sınırındadır."
        }
      ]
    },
    ending: "Hayalet bronşu otoyol, alveolü değişim durağı olarak etiketledi."
  },
  {
    id: "diyaframin-ters-basincli-kubbesi",
    lessonId: "soluk-alisverisi",
    title: "Diyaframın Ters Basınçlı Kubbesi",
    place: "BİYO-KAOS Solunum İstasyonu · soluk alışverişi",
    hook: "Kas hareketi, hacim, basınç ve hava yönünü bir neden zincirinde sırala.",
    scene: [
      {
        speaker: "Karbonmonoksit Hayaleti",
        text: "Havayı içeri çağırmak için içerideki basıncı iyice artırdım. Niye dışarı gidiyor?"
      },
      {
        speaker: "Aion",
        text: "Hava hangi tarafa doğru hareket eder? Önce boşluğun hacmini kimin değiştirdiğini bul."
      }
    ],
    method: "Sakin soluk almada diyafram kasılır ve kubbesi aşağı hareket eder. Göğüs hacmi artar. Alveol basıncı atmosfer basıncının altına indiğinde hava içeri akar. Kısmi basınçlı gaz değişimi ile havanın toplu hareketi farklı olaylardır.",
    activity: {
      figureTitle: "Kas hareketinden hava akışına nedensel sıra",
      instructions: "İlk kutudan sona ilerle. Hacim ve basıncın zıt yönlerini işaretle."
    },
    example: {
      question: "Alveol basıncı atmosferden düşükken açık hava yolunda hava hangi yöne gider?",
      steps: [
        "Dış basınç daha büyük.",
        "Hava akciğere doğru akar."
      ]
    },
    challenge: {
      title: "Yeni istasyon kaydı · soluk alışverişi",
      question: "Sakin soluk almanın başlangıcında hangi sıra beklenir?",
      answers: [
        {
          label: "Diyafram kasılır, göğüs hacmi artar, hava içeri girer.",
          correct: true,
          feedback: "Artan hacim alveol basıncının düşmesine ve havanın içe akmasına yol açar."
        },
        {
          label: "Diyafram gevşer, hacim azalır, hava içeri girer.",
          feedback: "Bu hacim değişimi sakin soluk verme yönüne uygundur."
        },
        {
          label: "Hava girer, sonra kas hareketi hacmi küçültür.",
          feedback: "Soruda istenen nedensel sıra kas hareketinden başlar."
        }
      ]
    },
    ending: "Hayalet havayı bağırarak çağırmak yerine basınç göstergesine baktı."
  },
  {
    id: "karbondioksitin-uc-bavulu",
    lessonId: "solunum-gaz-tasinmasi",
    title: "Karbondioksitin Üç Bavulu",
    place: "BİYO-KAOS Solunum İstasyonu · gaz taşınması",
    hook: "Karbondioksitin kanda farklı biçimlerde taşınabildiğini modelle.",
    scene: [
      {
        speaker: "Karbonmonoksit Hayaleti",
        text: "Bütün karbondioksit kabarcık olarak yolculuk ediyor. Her yolcuya hava dolu valiz verdim."
      },
      {
        speaker: "Aion",
        text: "Kanın içinde gördüğün üç taşıma biçimini ayır. Hangisi en çok payı alıyor?"
      }
    ],
    method: "Dokulardan kana geçen CO₂’nin bir bölümü çözünmüş halde, bir bölümü proteinlere bağlı, büyük bir bölümü bikarbonat biçiminde taşınır. Akciğerde ters yöndeki dönüşümlerle CO₂ alveol havasına geçip verilebilir.",
    activity: {
      figureTitle: "CO₂ üç temel biçimde taşınır",
      instructions: "Üç taşıma yolunu ayrı oku. En geniş payın hangi kimyasal biçimde olduğunu bul."
    },
    example: {
      question: "Dokudan çıktıktan sonra CO₂'nin önemli bölümü hangi iyon biçimine dönüşebilir?",
      steps: [
        "CO₂ sulu ortamda dönüşüm tepkimelerine katılabilir.",
        "Taşımanın büyük kısmına HCO₃⁻ katkı verir."
      ]
    },
    challenge: {
      title: "Yeni istasyon kaydı · gaz taşınması",
      question: "Kanın dokudan akciğere taşıdığı CO₂’nin en büyük bölümü genel insan fizyolojisi modelinde hangi biçimdedir?",
      answers: [
        {
          label: "Bikarbonat iyonu",
          correct: true,
          feedback: "Kanda CO₂ eşdeğerinin çoğu bikarbonat olarak taşınır."
        },
        {
          label: "Yalnız serbest gaz kabarcıkları",
          feedback: "Taşıma kabarcıklar şeklinde gösterilmez. Çözünmüş, bağlı ve bikarbonat biçimleri bulunur."
        },
        {
          label: "Hemoglobine bağlı oksijen",
          feedback: "Oksijenin taşınması CO₂’nin istenen en büyük taşıma biçimi değil."
        }
      ]
    },
    ending: "Hayalet valiz sayısını üçe indirdi. En büyük valize bikarbonat kartı taktı."
  }
] satisfies AcademyEpisode[];
