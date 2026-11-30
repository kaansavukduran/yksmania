import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytDigestion = [
  {
    id: "lokmanin-ters-yuruyen-bandi",
    lessonId: "sindirim-agiz-yutak-yemek-borusu",
    title: "Lokmanın Ters Yürüyen Bandı",
    place: "BİYO-KAOS Sindirim Hattı · yemek borusu",
    hook: "Yemek borusunda lokmayı hareket ettiren kas dalgasının yönünü oku.",
    scene: [
      {
        speaker: "Mide Asidi Şefi",
        text: "Lokma mutlaka aşağı düşer. Bandı söktüm, yer çekimine ihale ettim."
      },
      {
        speaker: "Aion",
        text: "Yönü yalnız düşüşle açıklayamazsın. Lokmanın arkasında ve önünde kaslar ne yapıyor?"
      }
    ],
    method: "Çiğneme yiyeceği fiziksel olarak küçültür. Tükürük amilazı nişasta sindirimine başlar. Yutulan lokma yemek borusunda peristaltik kas hareketleriyle ilerler. Bu hareket taşımadır.",
    activity: {
      figureTitle: "Peristaltik dalgada arka daralır, ön açılır",
      instructions: "Lokmayı şemada izle. Arkasındaki daralma ile önündeki açılmayı ayır."
    },
    example: {
      question: "Yutulan lokmanın hareketi yalnız yer çekimine mi bağlı?",
      steps: [
        "Yemek borusu kasları düzenli dalga oluşturur.",
        "Kas dalgası lokmanın taşınmasına katkı verir."
      ]
    },
    challenge: {
      title: "Yeni sipariş · yemek borusu",
      question: "Yemek borusu modelinde lokma sağa ilerliyor. Lokmaya göre kasların beklenen düzeni nedir?",
      answers: [
        {
          label: "Arkası daralır, önü gevşer.",
          correct: true,
          feedback: "Arkadan gelen daralma lokmayı gevşeyen ön bölgeye doğru iter."
        },
        {
          label: "Önü daralır, arkası gevşer.",
          feedback: "Şemada ilerleme için yer açılan bölüm lokmanın önüdür."
        },
        {
          label: "Her iki taraf sürekli aynı açıklıkta kalır.",
          feedback: "Peristalsis ilerleyen bir kasılma ve gevşeme düzeni gerektirir."
        }
      ]
    },
    ending: "Şef yürüyen bandı geri taktı. Lokmanın arkasındaki kaslar yeni çizimde açıkça görünüyor."
  },
  {
    id: "midenin-cift-kilitli-enzim-kutusu",
    lessonId: "sindirim-mide",
    title: "Midenin Çift Kilitli Enzim Kutusu",
    place: "BİYO-KAOS Sindirim Hattı · mide",
    hook: "Pepsinojenin etkinleşmesini, etkin enzimin proteinleri parçalamasından ayır.",
    scene: [
      {
        speaker: "Mide Asidi Şefi",
        text: "Kutuda pepsinojen yazıyor. Pepsin programını hemen başlattım."
      },
      {
        speaker: "Aion",
        text: "Öncül ve etkin enzim aynı görevde görünmez. Ortamla birlikte hangi adımın çalıştığını izle."
      }
    ],
    method: "Mide salgısında asit ve pepsinojen bulunur. Asidik ortam pepsinin oluşmasına yardım eder. Etkin pepsin proteinlerin daha küçük polipeptitlere parçalanmasına katkı sağlar.",
    activity: {
      figureTitle: "Zimojenin aktifleşmesiyle proteinin parçalanması ayrı oklar",
      instructions: "Önce pepsinojenin değiştiği oku, sonra protein üzerinde çalışan pepsini aç."
    },
    example: {
      question: "Pepsin aktive olduğunda hedef olarak hangi besin grubunu işler?",
      steps: [
        "Pepsin bir proteazdır.",
        "Proteinleri daha küçük zincirlere parçalar."
      ]
    },
    challenge: {
      title: "Yeni sipariş · mide",
      question: "Mide modelinde asit var, pepsinojen var ve pepsin henüz etkin değil. Protein üzerindeki pepsin etkisinden önce hangi adım gerekir?",
      answers: [
        {
          label: "Pepsinojenin pepsine dönüşmesi",
          correct: true,
          feedback: "Uygun asidik ortamda öncül etkin enzime dönüşür."
        },
        {
          label: "Safranın midede yağ damlalarını ayırması",
          feedback: "Safra bu etkinleşmenin gereken bileşeni değildir."
        },
        {
          label: "Pepsinin önce nişastayı parçalaması",
          feedback: "Pepsin bir proteazdır, nişasta enzimi değildir."
        }
      ]
    },
    ending: "Şef kutuya iki sıra yazdı. Önce etkinleşme, sonra işleme."
  },
  {
    id: "villus-bankasinin-iki-kasasi",
    lessonId: "sindirim-bagirsaklar",
    title: "Villus Bankasının İki Kasası",
    place: "BİYO-KAOS Sindirim Hattı · ince bağırsak",
    hook: "Bağırsak villusunda kana ve lenfe giden yolları karşılaştır.",
    scene: [
      {
        speaker: "Mide Asidi Şefi",
        text: "Bütün sindirim ürünlerini aynı kasaya yatırdım. Yatırma şekli fark etmez."
      },
      {
        speaker: "Aion",
        text: "Şemanın iki taşıma yoluna bak. Yağın nasıl paketlendiği yolu değiştirir."
      }
    ],
    method: "İnce bağırsakta villuslar ve mikrovilluslar emilim yüzeyini artırır. Glikoz ve amino asitler esas olarak kan kılcallarına geçer. Uzun zincirli yağlardan oluşan ürünler yeniden paketlenip şilomikronlarla çoğunlukla lenfe girer.",
    activity: {
      figureTitle: "Yağ yolunda yeniden paketleme ve önemli istisna",
      instructions: "Şilomikronun ilk girdiği damarı bul. Modeldeki kısa zincirli yağ istisnasını ayrıca oku."
    },
    example: {
      question: "Bir glikoz molekülünün bağırsak hücresinden sonraki genel yolu hangisi?",
      steps: [
        "Glikoz şilomikron olarak paketlenmez.",
        "Öncelikle kan kılcalına geçer."
      ]
    },
    challenge: {
      title: "Yeni sipariş · ince bağırsak",
      question: "Bir glikoz molekülü ile bağırsak hücresinde oluşan bir şilomikron için ilk taşıma damarları sırasıyla hangisi?",
      answers: [
        {
          label: "Kan kılcalı ve lenf kılcalı",
          correct: true,
          feedback: "Glikoz kan kılcalına, şilomikron büyük parçacık olarak lenf kılcalına girer."
        },
        {
          label: "Lenf kılcalı ve kan kılcalı",
          feedback: "İki ürünün damarını ters eşleştirdin."
        },
        {
          label: "İkisi de doğrudan kapı toplardamarı",
          feedback: "Şilomikron önce lenf yoluna girer."
        }
      ]
    },
    ending: "Kasiyer glikozla paketli yağa farklı sıra numarası verdi."
  },
  {
    id: "sekretinin-asit-telegrami",
    lessonId: "sindirim-enzimler-hormonlar",
    title: "Sekretinin Asit Telegramı",
    place: "BİYO-KAOS Sindirim Hattı · enzim ve hormon",
    hook: "Bir hormonun hedef organa sinyal vermesini enzim etkisinden ayır.",
    scene: [
      {
        speaker: "Mide Asidi Şefi",
        text: "Sekretini sos diye doğrudan besinin üzerine döktüm. Şimdi benzer olan her şey sindirim enzimi."
      },
      {
        speaker: "Aion",
        text: "Sekretinin nereye gittiğini ve hedef organdan ne gelmesine katkı verdiğini ayır."
      }
    ],
    method: "Asitli mide içeriği onikiparmak bağırsağına ulaştığında sekretin sinyali pankreastan bikarbonatça zengin sıvı salınmasını uyarabilir. Bikarbonat asitliği azaltmaya yardım eder. Sekretin doğrudan besin bağlarını parçalayan enzim değildir.",
    activity: {
      figureTitle: "Sekretin: asit girdisinden bikarbonat desteğine",
      instructions: "Girdi, hormon ve hedef organ yanıtını üç ayrı adımda izle."
    },
    example: {
      question: "Asitli içerik bağırsak ortamına ulaştığında hangi madde asitliğin azalmasına katkı verir?",
      steps: [
        "Asitliğe karşı bikarbonat destek sağlar.",
        "Bu, bir besin zincirini enzimle kesmekten farklıdır."
      ]
    },
    challenge: {
      title: "Yeni sipariş · enzim ve hormon",
      question: "Sekretin etkisiyle pankreastan artması beklenen salgının özelliği nedir?",
      answers: [
        {
          label: "Bikarbonatça zengin olması",
          correct: true,
          feedback: "Bikarbonat asitli içeriği nötrleştirmeye katkı sağlar."
        },
        {
          label: "Pepsin yönünden zengin olması",
          feedback: "Pepsin, midenin protein sindirimiyle ilişkilidir."
        },
        {
          label: "İnsülinin bağırsağa sindirim enzimi olarak gitmesi",
          feedback: "İnsülin kan yoluyla etkili bir hormondur. Burada sindirim salgısı soruluyor."
        }
      ]
    },
    ending: "Şef telegramı tabağa koymadı. Pankreas tezgâhına doğru gönderdi."
  },
  {
    id: "safra-kesesinin-ustlenmedigi-is",
    lessonId: "sindirim-karaciger-safra",
    title: "Safra Kesesinin Üstlenmediği İş",
    place: "BİYO-KAOS Sindirim Hattı · safra hattı",
    hook: "Safranın üretildiği organı, depolandığı yeri ve bağırsağa verdiği katkıyı ayırt et.",
    scene: [
      {
        speaker: "Mide Asidi Şefi",
        text: "Kese doluysa üretici kesin kesedir. Etikete yağ enzimi yazdım."
      },
      {
        speaker: "Aion",
        text: "Doluluk nerede üretildiğini kanıtlamaz. Akışın başladığı yere ve yağ damlasına ayrı bak."
      }
    ],
    method: "Safra karaciğerde üretilir. Safra kesesi safrayı depolayıp yoğunlaştırabilir. İnce bağırsakta safra tuzları büyük yağ damlalarının daha küçük damlacıklara ayrılmasına yardım eder. Bu, lipazın çalışabileceği yüzeyi artırır.",
    activity: {
      figureTitle: "Kese üretmez; depolar ve yoğunlaştırır",
      instructions: "Üretimden depoya ve bağırsak çıkışına giden okları sırayla izle."
    },
    example: {
      question: "Büyük yağ damlasının küçük damlacıklara ayrılması yağ molekülünü lipaz gibi parçalar mı?",
      steps: [
        "Burada değişen, damlaların boyutudur.",
        "Yağ molekülünün kimyasal parçalanması ayrı bir olaydır."
      ]
    },
    challenge: {
      title: "Yeni sipariş · safra hattı",
      question: "Safra için doğru üretici ve doğrudan katkı çifti hangisidir?",
      answers: [
        {
          label: "Karaciğer ve yağın emülsifiye edilmesi",
          correct: true,
          feedback: "Safra karaciğerde üretilir. Küçük damlacıklar enzime daha çok yüzey sağlar."
        },
        {
          label: "Safra kesesi ve yağ bağlarının hidrolizi",
          feedback: "Kese üretmez. Yağın kimyasal hidrolizinde lipaz rol alır."
        },
        {
          label: "Pankreas ve protein zincirlerinin parçalanması",
          feedback: "Pankreas sindirim salgıları üretir fakat safra karaciğer ürünüdür."
        }
      ]
    },
    ending: "Şef marka etiketinden enzim kelimesini sildi. Akış okunu karaciğerden başlattı."
  },
  {
    id: "pankreasin-iki-sevk-etiketi",
    lessonId: "sindirim-pankreas",
    title: "Pankreasın İki Sevk Etiketi",
    place: "BİYO-KAOS Sindirim Hattı · pankreas",
    hook: "Aynı organın sindirim salgısını ve hormonlarını çıkış yollarıyla ayır.",
    scene: [
      {
        speaker: "Mide Asidi Şefi",
        text: "Lipazı kan kasasına, insülini bağırsak kargosuna yolladım. İkisi de pankreas ürünü."
      },
      {
        speaker: "Aion",
        text: "Üretim organı aynı olsa bile birinin hedefe giden yolu kan, ötekinin yolu sindirim kanalı."
      }
    ],
    method: "Pankreas sindirim enzimlerini ve bikarbonat desteğini ince bağırsağa kanal yoluyla verir. Endokrin hücreleri insülin ve glukagon gibi hormonları kana bırakır. Lipazla insülin aynı işi yapmaz.",
    activity: {
      figureTitle: "Endokrin adacığın yolu kanaldan ayrıdır",
      instructions: "Kanal çıkışı ve kana açılan çıkışı ayrı seç. Her çıkışta verilen örneği hedefiyle eşleştir."
    },
    example: {
      question: "Pankreas lipazı genel modelde hangi bölgeye verilir?",
      steps: [
        "Lipaz sindirim salgısının parçasıdır.",
        "Pankreas kanalından ince bağırsağa ulaşır."
      ]
    },
    challenge: {
      title: "Yeni sipariş · pankreas",
      question: "Pankreas ürünü amilaz ile insülin için normal çıkış yolları sırasıyla hangisidir?",
      answers: [
        {
          label: "Pankreas kanalı ve kan",
          correct: true,
          feedback: "Amilaz sindirim yoluna, insülin kana verilir."
        },
        {
          label: "Kan ve pankreas kanalı",
          feedback: "Bu iki farklı işlevin yollarını ters çevirdin."
        },
        {
          label: "İkisi de yalnız safra kesesi kanalı",
          feedback: "Pankreasın sindirim ve endokrin çıkışları ayrı. Safra kesesi bu ürünlerin üreticisi değil."
        }
      ]
    },
    ending: "Şef aynı rafta iki sevk etiketi bıraktı. Biri sindirim hattına, biri dolaşıma açılıyor."
  }
] satisfies AcademyEpisode[];
