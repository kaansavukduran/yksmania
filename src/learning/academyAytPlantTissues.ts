import type { AcademyEpisode } from "./academyEpisodes";
import { mesophyllSectionTitle } from "./leafMesophyllEvidence";
import { meristemRootPhotoTitle } from "./meristemMicroscopeEvidence";
import { vesselFormationTitle } from "./xylemFormationEvidence";

export const academyAytPlantTissues = [
  {
    id: "meristemin-uzayan-ve-kalinlasan-cetveli",
    lessonId: "ayt-meristem-doku",
    title: "Meristemin Uzayan ve Kalınlaşan Cetveli",
    place: "BİYO-KAOS Botanik Atölyesi · meristem",
    hook: "Uzama ve kalınlaşmanın farklı bölgelerdeki bölünmelerle ilişkisini kur.",
    scene: [
      {
        speaker: "Botanik Kuklacısı",
        text: "Gövde kalınlaştı diye üst ucuna bir kat daha koydum."
      },
      {
        speaker: "Aion",
        text: "Boyu ve çapı ayrı ölç. Yeni doku gövdenin yanındaki bölgede de üretilebilir."
      }
    ],
    method: "Uç meristemler kök ve gövdenin uzamasına katkı verir. Yanal meristemler, uygun bitkilerde kök ve gövdenin çapının artmasına katkı sağlar. Damar kambiyumu ikincil iletim dokuları oluşturabilir.",
    activity: {
      figureTitle: "Damar kambiyumunun iki yanı",
      instructions: "Kambiyumun iki yanında oluşan dokuları izle. Çaptaki artışı uçtan uzamayla karıştırma."
    },
    relatedActivity: {
      figureTitle: meristemRootPhotoTitle,
      instructions: "Kuklacının gerçek kök kesitinde uçtaki koruyucu şapkayı ve onun gerisindeki küçük hücreleri bul."
    },
    example: {
      question: "Genç bir sürgünün boyunun uzamasına katkı sağlayan uç doku hangisidir?",
      steps: [
        "Boy değişimi uçta oluşan yeni hücreleri içerir.",
        "Uç meristem bu büyümeye katkı verir."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci maketi · meristem",
      question: "Odunsu bir gövdede damar kambiyumu etkin. Bu etkinliğin belirgin katkısı hangisidir?",
      answers: [
        {
          label: "Gövdenin çapının artması",
          correct: true,
          feedback: "Yanal meristem yeni iletim dokuları üreterek kalınlaşmaya katkı verir."
        },
        {
          label: "Tek başına gövdenin ucunun uzaması",
          feedback: "Uçtan uzamada uç meristem ön plandadır."
        },
        {
          label: "Yalnız polen taşınması",
          feedback: "Damar kambiyumu gövde dokusu üretir. Polen taşınımı başka bir olaydır."
        }
      ]
    },
    ending: "Kuklacı mezurayı ikiye böldü. Biri boyu, biri çapı izliyor."
  },
  {
    id: "yaprak-desteginin-esnek-diregi",
    lessonId: "ayt-temel-doku",
    title: "Yaprak Desteğinin Esnek Direği",
    place: "BİYO-KAOS Botanik Atölyesi · temel doku",
    hook: "Canlı, esnek destek dokusunu sert destek ve depolama dokusundan ayır.",
    scene: [
      {
        speaker: "Botanik Kuklacısı",
        text: "Büyüyen yaprağa taştan direk koydum. Bükülürse kayıt dışı kalır."
      },
      {
        speaker: "Aion",
        text: "Canlı büyüyen dokunun destek alırken hareket edebilmesi gerekebilir."
      }
    ],
    method: "Parankima fotosentez, depolama ve başka işlevler görebilir. Kollenkima canlı hücrelerle büyüyen bölgelerde esnek destek sağlar. Sklerenkima sert destek sağlayan, çoğu olgun hücresi canlılığını yitiren bir dokudur.",
    activity: {
      figureTitle: "Kollenkima: büyüyen bölgeye esnek destek",
      instructions: "Canlı hücreyi ve hücre duvarının eşit olmayan kalınlaşmasını çizimde ayır."
    },
    relatedActivity: {
      figureTitle: mesophyllSectionTitle,
      instructions: "Kuklacının yaprak maketinde iki epidermisin arasını bul. Sonra stomadan hücrelere ulaşan havanın yolunu izle."
    },
    example: {
      question: "Esnek desteğin büyüyen bir sapa katkısı nedir?",
      steps: [
        "Sap desteklenir.",
        "Büyüme ve bükülme tamamen engellenmez."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci maketi · temel doku",
      question: "Genç ve büyümekte olan yaprak sapında canlı hücrelerle sağlanan esnek destek hangi dokuya örnektir?",
      answers: [
        {
          label: "Kollenkima",
          correct: true,
          feedback: "Kollenkima, büyüyen dokulara esnek destek verir."
        },
        {
          label: "Ksilem",
          feedback: "Ksilemin başlıca bu bağlamdaki görevi su ve mineral taşımaktır."
        },
        {
          label: "Sadece yaprak örtüsü",
          feedback: "Örtü bir bariyer sağlar. Soruda özel bir destek dokusu soruluyor."
        }
      ]
    },
    ending: "Kuklacı direği değiştirdi. Yaprak hareket ederken destek artık yerinde kalıyor."
  },
  {
    id: "iletim-istasyonunun-iki-borusu",
    lessonId: "ayt-iletim-doku",
    title: "İletim İstasyonunun İki Borusu",
    place: "BİYO-KAOS Botanik Atölyesi · iletim doku",
    hook: "Ksilem ve floemi taşıdıkları maddeler ve kaynak-hedef ilişkisiyle ayır.",
    scene: [
      {
        speaker: "Botanik Kuklacısı",
        text: "Suyu ve yaprağın şekerini tek boruya attım. Üstte ne varsa aşağı iner."
      },
      {
        speaker: "Aion",
        text: "İletim sisteminin ayrı hatları var. Birini kökten, ötekini şeker kaynağından takip et."
      }
    ],
    method: "Ksilem su ve çözünmüş minerallerin iletimine katılır. Floem, fotosentez ürünleri gibi organik maddeleri kaynak dokudan tüketen veya depolayan hedef dokulara taşıyabilir. İki hattın görevleri ve hücre özellikleri farklıdır.",
    activity: {
      figureTitle: "İletim sistemini oluşturan hücreleri karşılaştır",
      instructions: "İki doku sütununu karşılaştır. Taşınan maddenin türü ile iletim elemanının özelliklerini ayrı kaydet."
    },
    relatedActivity: {
      figureTitle: vesselFormationTitle,
      instructions: "Su borusunun nasıl oluştuğunu üç adımda izle. Hangi duvarların kaldığını ve suyun hangi açıklıktan geçtiğini bul."
    },
    example: {
      question: "Olgun yapraktan gelişen meyveye şeker taşıyan doku hangisi?",
      steps: [
        "Madde bir organik fotosentez ürünü.",
        "Kaynak yapraktan hedefe floem taşır."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci maketi · iletim doku",
      question: "Kökten yaprağa su iletimi ile yapraktan depolayan köke şeker iletimi için sıralama nedir?",
      answers: [
        {
          label: "Ksilem ve floem",
          correct: true,
          feedback: "Birinci su ve mineral hattı, ikinci organik madde hattı."
        },
        {
          label: "Floem ve ksilem",
          feedback: "İki dokunun görevleri ters verildi."
        },
        {
          label: "İkisi de yalnız ksilem",
          feedback: "Floem organik ürünlerin kaynak-hedef taşınmasına katılır."
        }
      ]
    },
    ending: "Kuklacı her boruya taşıdığı paketin adını ve gönderim yönünü çizdi."
  },
  {
    id: "stoma-kapisinin-iki-bekcisi",
    lessonId: "bitki-ortu-doku",
    title: "Stoma Kapısının İki Bekçisi",
    place: "BİYO-KAOS Botanik Atölyesi · örtü doku",
    hook: "Stoma açıklığını ve açıklığı düzenleyen iki bekçi hücresini çizimde tanı.",
    scene: [
      {
        speaker: "Botanik Kuklacısı",
        text: "Gazın geçeceği kapıyı tek bekçiden yaptım. Arada bir boşluğa gerek yok."
      },
      {
        speaker: "Aion",
        text: "Gözenek iki bekçi hücresinin arasında. Açıklık değişince gaz ve su buharı akışı nasıl etkilenebilir?"
      }
    ],
    method: "Epidermis bitki organlarının dış örtüsüne katkı verir. Stomada iki bekçi hücresi aralarındaki açıklığı düzenleyebilir. Bu açıklık gaz alışverişine ve su buharının çıkışına yol sağlar.",
    activity: {
      figureTitle: "Stoma: iki hücre ve aralarındaki açıklık",
      instructions: "Kapalı ve açık durumları ayır. İki bekçi hücresiyle aradaki boşluğu birlikte göster."
    },
    example: {
      question: "Stoma gözenek açıklığı hangi yapılarla ayarlanır?",
      steps: [
        "Gözenek iki hücre arasındadır.",
        "Bekçi hücreleri açıklığı düzenler."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci maketi · örtü doku",
      question: "Yaprağın stomaları daha kapalı hale gelirse aynı koşullarda hangi değişim beklenebilir?",
      answers: [
        {
          label: "CO₂ girişi ve su buharı çıkışı azalabilir.",
          correct: true,
          feedback: "Her iki gaz alışverişi de büyük ölçüde aynı açıklıktan etkilenir."
        },
        {
          label: "Her ikisi her zaman artar.",
          feedback: "Daralan geçit daha fazla serbest alışveriş olacağı anlamına gelmez."
        },
        {
          label: "Ksilem floeme dönüşür.",
          feedback: "Stoma açıklığı damar dokularının kimliğini değiştirmez."
        }
      ]
    },
    ending: "Kuklacı makete iki bekçi ve gerçekten değişen bir açıklık koydu."
  },
  {
    id: "kok-ucunun-on-tamponu",
    lessonId: "bitki-kok-anatomisi",
    title: "Kök Ucunun Ön Tamponu",
    place: "BİYO-KAOS Botanik Atölyesi · kök kesiti",
    hook: "Kök ucunun koruyucu bölümü ile büyüme ve emilim alanlarını ayır.",
    scene: [
      {
        speaker: "Botanik Kuklacısı",
        text: "Toprağa ilk giren yere emilim deposu koydum. Koruma tablasını geriye taşıdım."
      },
      {
        speaker: "Aion",
        text: "İlk temas eden yerin altında büyüyen hücreler var. Toprakla temas sırasında onları ne koruyor?"
      }
    ],
    method: "Kaliptra kök ucunda bölünen dokunun korunmasına katkı verir. Ucun gerisinde uzama ve farklılaşma bölgeleri bulunur. Kök tüyleri emilim yüzeyinin artmasına katkı sağlayabilir.",
    activity: {
      figureTitle: "Kök ucunu kaliptra korur",
      instructions: "Kök ucunu ve gerideki bölgeleri sırayla seç. Koruma ve emilimin yerlerini ayrı işaretle."
    },
    example: {
      question: "Emilim yüzeyini artıran kök tüyleri ile kök ucunu koruyan yapı aynı mı?",
      steps: [
        "Kök tüyleri yüzey artırır.",
        "Kök ucunun koruyucusu kaliptradır."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci maketi · kök kesiti",
      question: "Bir kök maketinde A, büyüyen ucu koruyor. B, toprakla temas yüzeyini artıran ince uzantı. A ve B nedir?",
      answers: [
        {
          label: "Kaliptra ve kök tüyü",
          correct: true,
          feedback: "Kaliptra uç koruması, kök tüyü geniş yüzey özelliği taşır."
        },
        {
          label: "Kök tüyü ve kaliptra",
          feedback: "İki işlev ters sırada verildi."
        },
        {
          label: "Floem ve yaprak damarı",
          feedback: "Verilen işlevler kökün uç ve temas bölgeleriyle ilgilidir."
        }
      ]
    },
    ending: "Kuklacı koruma tamponunu yerine taktı. İnce uzantıları geride bıraktı."
  },
  {
    id: "govde-haritasinin-dagilan-demeti",
    lessonId: "ayt-govde-yapisi",
    title: "Gövde Haritasının Dağılan Demeti",
    place: "BİYO-KAOS Botanik Atölyesi · gövde kesiti",
    hook: "Tipik otsu gövde kesitinde damar demetlerinin dağılışına bakarak modeli karşılaştır.",
    scene: [
      {
        speaker: "Botanik Kuklacısı",
        text: "Ben bütün kesitlere güzel görünsün diye halka çizdim. Dağınık noktaların üstünü kapattım."
      },
      {
        speaker: "Aion",
        text: "Demetlerin desenini şekil süsü diye değiştirme. Karşılaştırmanın verisi tam orada."
      }
    ],
    method: "Tipik tek çenekli gövde kesitinde iletim demetleri temel dokuya dağılmış görünebilir. Tipik çift çenekli otsu gövdede demetler çoğunlukla halka düzeni gösterir. Karşılaştırma verilen tipik örnekler üzerinden yapılır.",
    activity: {
      figureTitle: "Tipik tek çenekli kesitte demetleri izle",
      instructions: "İletim demetlerini kesitin farklı bölgelerinde say. Halka düzeni beklenen örnekten nasıl ayrıldığını söyle."
    },
    example: {
      question: "Tipik çift çenekli otsu gövde çiziminde demetler nasıl düzenlenebilir?",
      steps: [
        "Kesite dıştan içe bak.",
        "Örnek modelde demetler halka boyunca dizilebilir."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci maketi · gövde kesiti",
      question: "İki tipik gövde modeli karşılaştırılıyor. X’te demetler halka biçiminde, Y’de kesite dağılmış. Hangisi tipik tek çenekli örnekle uyumludur?",
      answers: [
        {
          label: "Y",
          correct: true,
          feedback: "Dağılan demet düzeni tipik tek çenekli gövdedeki örneklerden biridir."
        },
        {
          label: "X",
          feedback: "Halka düzeni tipik çift çenekli otsu gövdeyle eşleşir."
        },
        {
          label: "Her ikisi kesin tek çenekli",
          feedback: "Verilen tipik modeller farklı dağılım gösteriyor."
        }
      ]
    },
    ending: "Kuklacı çizimdeki her noktayı yerine koydu. Sayım sonucunu güzelleştirmek için oynamıyor."
  },
  {
    id: "yapragin-uc-katli-isyeri",
    lessonId: "ayt-yaprak-yapisi",
    title: "Yaprağın Üç Katlı İş Yeri",
    place: "BİYO-KAOS Botanik Atölyesi · yaprak kesiti",
    hook: "Yaprakta koruma, fotosentez ve taşıma görevlerinin yerlerini farklı dokulara bağla.",
    scene: [
      {
        speaker: "Botanik Kuklacısı",
        text: "Yaprağın bütün katlarına güneş paneli yazdım. Damar sorumlusu istifa ediyor."
      },
      {
        speaker: "Aion",
        text: "Örtü, içteki fotosentez dokusu ve damarların işini aynı kefeye koyma."
      }
    ],
    method: "Yaprağın epidermisi dış örtüyü oluşturur. Mezofil hücreleri fotosenteze önemli katkı sağlar. Damar demetlerinde su ve mineral iletimiyle organik ürün taşınması farklı hatlarda gerçekleşir.",
    activity: {
      figureTitle: "Enine kesitte üç doku sistemini yerleştir",
      instructions: "Örtü, iç doku ve damarları ayrı aç. Fotosentez görevinin öne çıktığı doku sistemini bul."
    },
    example: {
      question: "Yaprak kesitinde suyu taşıyan damar hattı hangisi?",
      steps: [
        "Taşınan su ile yaprakta üretilen şeker farklıdır.",
        "Su iletimine ksilem katılır."
      ]
    },
    challenge: {
      title: "Atölyenin ikinci maketi · yaprak kesiti",
      question: "Kesitte kloroplastça zengin iç hücrelerden oluşan grup görülüyor. Hangi bölüm ve hangi işlevle ilişkilidir?",
      answers: [
        {
          label: "Mezofil ve fotosentez",
          correct: true,
          feedback: "Mezofil, ışık enerjisini değerlendiren kloroplastlı hücreleri içerir."
        },
        {
          label: "Ksilem ve polen oluşumu",
          feedback: "Ksilem su iletimiyle ilişkilidir. Polen oluşumu yaprak iç dokusunun işi değil."
        },
        {
          label: "Kutikula ve şeker taşıma",
          feedback: "Kutikula bir dış tabakadır. Şeker iletim yolu floem olarak ele alınır."
        }
      ]
    },
    ending: "Kuklacı iş dağılımını kat planına işledi. Bütün görevler aynı katta görünmüyor."
  }
] satisfies AcademyEpisode[];
