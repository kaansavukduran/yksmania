import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytSupportMotion = [
  {
    id: "kemik-iskelesinin-iki-malzeme-fisi",
    lessonId: "destek-hareket-kemik",
    title: "Kemik İskelesinin İki Malzeme Fişi",
    place: "BİYO-KAOS Hareket Atölyesi · kemik tezgâhı",
    hook: "Kemiğin organik kısmıyla mineral kısmını farklı mekanik özelliklere bağla.",
    scene: [
      { speaker: "Mikrobot", text: "İskele sert olsun diye esneklik fişlerini attım. Artık her parça taş gibi duruyor." },
      { speaker: "Aion", text: "Kemik yalnız mineral olsaydı başka tür yüklerde kırılganlaşırdı. İki malzemenin katkısını ayır." },
    ],
    method: "Kemik canlı ve değişebilen bir dokudur. Organik matristeki kolajen çekme dayanımı ve esnekliğe katkı verir. Mineral bölüm basınca dayanım ve sertlik sağlar. İki katkının birlikte olması farklı yükleri taşımaya yardım eder.",
    activity: { figureTitle: "Organik ve mineral bileşenler birlikte", instructions: "Bir bileşenin azaldığı modelleri karşılaştır. Sertlik ile esnekliğin nasıl ayrıldığını oku." },
    example: { question: "Bir öğretim modelinde kemikten mineral katkı çıkarılıyor. Sertlik nasıl değişir?", steps: ["Mineraller sertliği destekler.", "Mineral azalırsa modelde kemik daha az sert kalır."] },
    challenge: {
      title: "Sert ve Kırılgan Numune",
      question: "Bir kemik modelinde mineral bileşen kalmış, kolajen katkısı büyük ölçüde azalmış. Hangi davranış beklenir?",
      answers: [
        { label: "Sertliği korunabilir ama daha kırılgan olabilir.", correct: true, feedback: "Mineral sertliğe katkı verir. Organik destek zayıflayınca esneklik ve çekmeye dayanım azalabilir." },
        { label: "Mineral yokmuş gibi çok esnek olur.", feedback: "Deneyde mineral korunmuş. Azalan bileşen organik yapı." },
        { label: "Bileşim değişse de bütün özellikler aynı kalır.", feedback: "Farklı bileşenler birbirinin bütün mekanik görevlerini karşılamaz." },
      ],
    },
    ending: "Mikrobot sertlik ve esnekliği ayrı sütunlara yazdı. İskeleyi iki yükle de kontrol etti.",
  },
  {
    id: "eklem-koprusunun-karisan-uclari",
    lessonId: "destek-hareket-kikirdak-eklem",
    title: "Eklem Köprüsünün Karışan Uçları",
    place: "BİYO-KAOS Hareket Atölyesi · bağlantı masası",
    hook: "Kıkırdak yüzeyi, ligament ve tendonu bağladıkları yapılarla ayırt et.",
    scene: [
      { speaker: "Köprücü", text: "İki kordonu aynı raf numarasına aldım. Kemiğe gidiyorsa tendon olsun." },
      { speaker: "Aion", text: "İki ucunu birlikte izle. Bir kordon kasla kemiği, öteki kemiklerle kemiği bağlayabilir." },
    ],
    method: "Tendon kası kemiğe bağlayarak kas kuvvetinin kemiğe aktarılmasına yardım eder. Ligament kemikleri birbirine bağlayarak eklemin kararlılığına katkı verir. Oynar eklemde kıkırdak yüzey hareket sırasında sürtünmenin ve yükün yönetilmesine yardımcı olur.",
    activity: { figureTitle: "Ligament ve tendonun uçlarını takip et", instructions: "Her bağın iki uç noktasını aç. Hangisinin kas kuvvetini eklemdeki kemiğe taşıdığını bul." },
    example: { question: "Kemiği komşu kemiğe bağlayıp eklemi destekleyen kordon hangisi?", steps: ["Her iki uç da kemik.", "Bu bağlantı ligament örneği."] },
    challenge: {
      title: "Kasın Çektiği Yeni İp",
      question: "Bir makette A bağı kası kemiğe, B bağı iki kemiği birbirine bağlıyor. A ve B’nin adları sırasıyla hangisidir?",
      answers: [
        { label: "Tendon ve ligament", correct: true, feedback: "A kas kuvvetini kemiğe iletir. B kemikleri birbirine bağlar." },
        { label: "Ligament ve tendon", feedback: "İki adı ters yazdın. Önce kas–kemik bağlantısı veriliyor." },
        { label: "Kıkırdak ve tendon", feedback: "Kıkırdak, bu iki kordon tanımının ilki değildir. Kas–kemik bağı tendondur." },
      ],
    },
    ending: "Köprücü etiketlere ilk kez iki uç yazdı. Kordonları görüntülerine bakarak karıştırmıyor.",
  },
  {
    id: "kas-rafina-sigan-kayan-ipler",
    lessonId: "kas-doku",
    title: "Kas Rafına Sığan Kayan İpler",
    place: "BİYO-KAOS Hareket Atölyesi · iskelet kası çizimi",
    hook: "Kas kısalırken filamentlerin kısalmasıyla birbirine göre kaymasını ayır.",
    scene: [
      { speaker: "Rafçı", text: "Kas kısaldı diye aktin ve miyozin iplerini her seferinde makasla kestim." },
      { speaker: "Aion", text: "İplerin uçlarını ölç. Üst üste geldikleri bölge değişebilir ama ip boyları aynı kalabilir." },
      { speaker: "Mikrobot", text: "Makas kapalı. İki Z çizgisi ve filament boylarını ayrı ölçüyorum." },
    ],
    method: "İskelet kasındaki sarkomerin kasılması sırasında aktin ve miyozin filamentleri birbirlerine göre kayar. Filament boyları değişmeden örtüşme artabilir. İki Z çizgisi yaklaşır ve sarkomer kısalır.",
    activity: { figureTitle: "Kayan filamentte ne değişir, ne sabit kalır?", instructions: "Modeli gevşek ve kasılmış durumlarda karşılaştır. Z çizgileri arasını ve kalın filament uzunluğunu ayrı izle." },
    example: { question: "Kasılmada Z çizgileri yaklaşırken miyozin filamentleri kesin kısalır mı?", steps: ["Z çizgileri sarkomer sınırıdır.", "Sarkomer kısalır. Kayan filament modelinde miyozin uzunluğu değişmez."] },
    challenge: {
      title: "Rafın Yeni Ölçümü",
      question: "Aynı sarkomerin kasılmadan önce ve kasılma sırasında ölçümü karşılaştırılıyor. Hangi ölçüm çifti beklenir?",
      answers: [
        { label: "Z çizgileri yaklaşır, filament boyları korunur.", correct: true, feedback: "Örtüşme değişir. Filamentlerin kendisi kısalmadan sarkomer kısalabilir." },
        { label: "Z çizgileri aynı kalır, filamentler kısalır.", feedback: "Bu, sarkomer sınırlarının yaklaşmasını ve kayan iplerin korunmasını ters yorumlar." },
        { label: "Z çizgileri uzaklaşır, filamentler uzar.", feedback: "Kasılma sarkomerin kısalmasıyla ilişkilidir. Filament boyları değişmez." },
      ],
    },
    ending: "Rafçı makası kaldırdı. Kaymanın yönünü gösteren küçük okları ölçüm kâğıdına çizdi.",
  },
] satisfies AcademyEpisode[];
