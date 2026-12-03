import { boilingExternalPressureTitle } from "./mebiBoilingPressure";
import { closedVaporTitle } from "./mebiClosedVapor";
import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytMatterStates = [
  {
    id: "kutup-olmayan-komsular",
    lessonId: "zayif-etkilesimler",
    title: "Kutupları Olmayan Komşular",
    place: "Kimya Atölyesi molekül mahallesi",
    hook: "Kalıcı kutup taşımayan taneciklerin bir anlık çekimini öğren.",
    scene: [
      { speaker: "Komşu", text: "Bu iki tanecik apolar. Aralarında hiçbir çekim olamaz." },
      { speaker: "Aion", text: "Elektron yoğunluğu bir an için eşit dağılmayabilir. Yan komşusunda da geçici bir dipol oluşturur." },
    ],
    method: "London dağılma etkileşimleri geçici elektron yoğunluğu değişimlerinden doğar. Tüm tanecik çiftlerinde bulunabilir, apolar tanecikler arasındaki temel çekim türüdür. Molekül içindeki bağı anlatmaz.",
    activity: { figureTitle: "London eğilimini koşullarıyla karşılaştır", instructions: "Apolar örneklerde geçici çekimi izle. Büyük elektron bulutunun neden daha kolay kutuplanabildiğini düşün." },
    example: { question: "İki Ar atomu arasındaki başlıca çekim türü nedir?", steps: ["Ar atomlarının kalıcı dipolü yoktur.", "Geçici dipoller London etkileşimine yol açar."] },
    challenge: {
      title: "İki Metan Komşusu",
      question: "Apolar iki CH₄ molekülü arasındaki başlıca çekim türü nedir?",
      answers: [
        { label: "Kalıcı dipol–dipol", feedback: "CH₄ apolar, kalıcı net dipolü yok." },
        { label: "London", correct: true, feedback: "Geçici elektron yoğunluğu değişimleri apolar moleküllerde de çekim oluşturur." },
        { label: "Moleküller arası kovalent bağ", feedback: "Molekül içi C–H bağları, iki ayrı molekülün arasındaki çekimle karıştırılmış." },
      ],
    },
    ending: "Komşular kalıcı kutup aramayı bıraktı. Anlık çekim için ayrı bir çizgi kullandı.",
  },
  {
    id: "fon-hattinin-iki-ucu",
    lessonId: "hidrojen-bagi",
    title: "Hidrojen Telefonunun İki Ucu",
    place: "Kimya Atölyesi molekül santrali",
    hook: "Hidrojen bağı için verici ve alıcı uçları ayrı bul.",
    scene: [
      { speaker: "Santral", text: "Molekülde H harfi var. Her H için bir telefon hattı çektim." },
      { speaker: "Aion", text: "Önce H’nin hangi atoma bağlı olduğunu oku. Yakındaki alıcıda da kullanılabilir elektron çifti olmalı." },
    ],
    method: "Bu düzeyde yaygın hidrojen bağı vericisi, N, O veya F’ye kovalent bağlı hidrojendir. Yakındaki uygun yalnız elektron çifti alıcı görevi görür. Molekül içindeki kovalent çizgiyle iki tür arasındaki hidrojen bağı aynı çizgi değildir.",
    activity: { figureTitle: "İki çizgiyi iki farklı anlamla oku", instructions: "Sürekli ve kesikli çizgiyi karşılaştır. Donörün H’sini ve alıcının yalnız çiftini seç." },
    example: { question: "İki su molekülünde hidrojen bağı nerede kurulur?", steps: ["Bir suyun O’ya bağlı H’si vericidir.", "Diğer suyun oksijenindeki yalnız çift alıcıdır."] },
    challenge: {
      title: "Telefon Hattı Eşleştirme",
      question: "Saf örneklerde hangi molekül çiftinde yaygın hidrojen bağı kurulur?",
      answers: [
        { label: "İki CH₄", feedback: "CH₄’te H, karbona bağlı. Uygun N, O veya F donörü yok." },
        { label: "İki CO₂", feedback: "CO₂ oksijen taşıyor ama H yok. Uygun hidrojen bağı vericisi bulunmuyor." },
        { label: "İki NH₃", correct: true, feedback: "NH₃’te N–H bağı verici olabilir, başka NH₃’ün N atomundaki yalnız çift alıcıdır." },
      ],
    },
    ending: "Santral hattın iki ucuna da işlevini yazdı. Her hidrojen için otomatik bağlantı açmadı.",
  },
  {
    id: "kar-tanesinin-kimligi",
    lessonId: "fiziksel-kimyasal-degisimler",
    title: "Kar Tanesinin Kimlik Kartı",
    place: "Kimya Atölyesi değişim turnikesi",
    hook: "Görünüş değişince oluşan türü de kontrol et.",
    scene: [
      { speaker: "Turnike", text: "Buz sıvı oldu. Kimliği değişti diye yeni tür yazdım." },
      { speaker: "Aion", text: "Moleküllerin düzeni değişti. Hâl değişiminden önce ve sonra formülleri karşılaştır." },
    ],
    method: "Fiziksel değişimde maddenin kimyasal türü aynı kalır, hâli veya biçimi değişebilir. Kimyasal değişimde atomlar yeniden bağlanır ve farklı kimyasal türler oluşur. Tek başına renk ya da biçim değişimi karar verdirmez.",
    activity: { figureTitle: "Kimlik ile görünüşü iki ayrı sütunda tut", instructions: "Başlangıç ve sonuç türlerini karşılaştır. Hangi örnekte formül değiştiğini bul." },
    example: { question: "Buz eriyince neden fiziksel değişim sayılır?", steps: ["Başta ve sonda tanecikler H₂O.", "Tanecik düzeni ve hareketi değişti, kimyasal kimlik aynı."] },
    challenge: {
      title: "İki Kartın Türü",
      question: "Suyun buharlaşması ve demirin paslanması sırasıyla hangi tür değişimdir?",
      answers: [
        { label: "Fiziksel, kimyasal", correct: true, feedback: "Buharda H₂O kimliği korunur. Paslanmada yeni demir bileşikleri oluşur." },
        { label: "Kimyasal, fiziksel", feedback: "Paslanmada yalnız görünüş değişmiyor. Kimyasal türler de değişiyor." },
        { label: "İkisi de fiziksel", feedback: "Pas, demirin ve ortamın tepkimesiyle oluşan yeni türleri içerir." },
      ],
    },
    ending: "Turnike kimyasal türü görünüşten ayrı kaydetti.",
  },
  {
    id: "kiran-kapisi",
    lessonId: "maddenin-halleri",
    title: "Kırağı Kapısının Asansörü",
    place: "Kimya Atölyesi hâl asansörü",
    hook: "Gazdan katıya doğrudan geçişte atlanabilen sıvı hâli ve enerji yönünü bul.",
    scene: [
      { speaker: "Asansör", text: "Her gaz önce sıvı katına uğramalı. Ara durak düğmesini kilitledim." },
      { speaker: "Aion", text: "Bazı geçişler sıvı hâli aradan çıkarır. Soğuk yüzeyde buharın katıya dönmesini izle." },
    ],
    method: "Gazın doğrudan katıya geçmesine kırağılaşma denir. Tersi süblimleşmedir. Taneciklerin daha sıkı etkileştiği katı hâle geçerken madde çevreye enerji verir.",
    activity: { figureTitle: "Faz geçişleri ve enerji yönleri", instructions: "Gaz ve katı arasındaki iki yönü seç. Geçiş adıyla enerjinin yönünü eşleştir." },
    example: { question: "Katı bir madde doğrudan gaz hâline geçerse geçiş nedir?", steps: ["Başlangıç katı, son gaz. Sıvı hâl araya girmedi.", "Bu süblimleşmedir. Madde enerji alır."] },
    challenge: {
      title: "Soğuk Cam",
      question: "Su buharı soğuk camda doğrudan katı buz oluşturuyor. Geçiş ve suyun enerji alışverişi nedir?",
      answers: [
        { label: "Kırağılaşma, enerji verir", correct: true, feedback: "Gaz doğrudan katıya döndü. Katı hâle geçerken su çevreye enerji verdi." },
        { label: "Yoğuşma, enerji alır", feedback: "Yoğuşma gazdan sıvıya geçiştir. Buradaki son hâl katı." },
        { label: "Süblimleşme, enerji verir", feedback: "Süblimleşme katıdan gaza geçiştir ve enerji alır. Bu geçiş ters yönde." },
      ],
    },
    ending: "Asansör gaz ile katı arasındaki doğrudan düğmeyi açtı.",
  },
  {
    id: "bal-akis-kronometresi",
    lessonId: "katilar-viskozite",
    title: "Bal Yarışının Kronometresi",
    place: "Kimya Atölyesi akış rampası",
    hook: "Hangi sıvının akmaya daha çok direnç gösterdiğini eş koşullarda ölç.",
    scene: [
      { speaker: "Yarışçı", text: "İki sıvıyı farklı sıcaklıklarda ve farklı deliklerden akıttım. Hangisi hızlıysa daha az viskoz." },
      { speaker: "Aion", text: "Delikleri ve sıcaklığı eşitle. Yalnız sıvının farkını ölçmek istiyoruz." },
    ],
    method: "Viskozite akışa karşı dirençtir. Aynı hacim, sıcaklık, kanal ve basınç farkında daha uzun sürede akan sıvı daha yüksek viskozite gösterebilir. Birçok sıvıda sıcaklık artarken viskozite azalır.",
    activity: { figureTitle: "Viskoziteyi kontrollü deneyle gör", instructions: "Eş koşulları kur ve iki sıvının akış sürelerini karşılaştır. Yalnız bir değişkeni değiştir." },
    example: { question: "Eş düzenekte A 5 s, B 20 s’de akıyor. Hangisinin viskozitesi daha yüksek?", steps: ["Hacimler, sıcaklık ve düzenek aynı.", "B’nin akması daha uzun sürüyor. Bu ölçümde B daha viskoz."] },
    challenge: {
      title: "Yeni İki Kupa",
      question: "Eş hacim, sıcaklık, delik boyu ve basınç farkında X 18 s, Y 30 s’de akıyor. Hangi sonuç desteklenir?",
      answers: [
        { label: "Y daha viskoz", correct: true, feedback: "Eş koşullarda Y daha yavaş akıyor, akışa direnci daha büyük." },
        { label: "X daha viskoz", feedback: "X’in akması daha kısa sürüyor. Eş koşullarda daha yüksek direnç daha uzun süreye işaret eder." },
        { label: "Y’nin özkütlesi kesin büyük", feedback: "Bu düzenek akışı karşılaştırıyor. Özkütle için kütle ve hacmi ölç." },
      ],
    },
    ending: "Yarışçı her kupa için aynı sıcaklığı ve delik boyunu yazdı.",
  },
  {
    id: "buhar-kabinda-iki-yon",
    lessonId: "buharlasma-buhar-basinci",
    title: "Buhar Kabında İki Yön",
    place: "Kimya Atölyesi kapalı buhar odası",
    hook: "Kapalı kapta sıvıya dönen tanecikleri de say.",
    scene: [
      { speaker: "Kap", text: "Buhar basıncı sabit kaldı. Artık hiçbir tanecik yer değiştirmiyor." },
      { speaker: "Aion", text: "Net değişim durdu. İki zıt sürecin hızları eşit olabilir." },
    ],
    method: "Sıvısı kalmış kapalı kapta sabit sıcaklıkta buharlaşma ve yoğuşma eşit hıza ulaştığında dinamik denge kurulur. Denge buhar basıncı sabittir. Tanecikler geçmeye devam eder.",
    activity: { figureTitle: "Kapalı kapta ters olay birikir", instructions: "Başlangıçtan dengeye kadar iki olayın hızını izle. Hızlar eşitlendiğinde tanecik hareketini kontrol et." },
    relatedActivity: {
      figureTitle: closedVaporTitle,
      instructions: "Kap aynı soruyu bu kez taneciklerle sayıyor. Denge adımında iki yönde geçişleri ve buharda kalan toplamı karşılaştır.",
    },
    example: { question: "Kapalı kapta buharlaşma 12, yoğuşma 12 tanecik/s. Buhar sayısı nasıl değişir?", steps: ["Aynı sürede giren ve çıkan tanecik sayıları eşit.", "Net sayı değişmez. İki süreç sürer."] },
    challenge: {
      title: "Denge Ölçümü",
      question: "Sabit sıcaklıkta buhar basıncı dengede ve kapta sıvı kalıyor. Hangisi doğru?",
      answers: [
        { label: "Buharlaşma ve yoğuşma aynı hızda sürer.", correct: true, feedback: "Buhar miktarı sabit kalırken iki zıt akış eşit hızda devam eder." },
        { label: "İki süreç de tamamen durur.", feedback: "Denge dinamik. Net değişim sıfır olsa da tanecikler geçiş yapar." },
        { label: "Yoğuşma sürekli daha hızlıdır.", feedback: "Öyle olsaydı buhar miktarı azalmaya devam eder ve basınç sabit kalmazdı." },
      ],
    },
    ending: "Kap iki akışı yan yana gösterdi. Basınç sabitken sayaçların çalıştığını gördü.",
  },
  {
    id: "zirvenin-kaynama-derecesi",
    lessonId: "kaynama-bagil-nem",
    title: "Zirvenin Kaynama Derecesi",
    place: "Kimya Atölyesi yüksek dağ mutfağı",
    hook: "Kaynama anında buhar basıncını dış basınca eşitle.",
    scene: [
      { speaker: "Aşçı", text: "Dağda su daha erken kaynadı. Kaynayan su daha sıcak olmalı." },
      { speaker: "Aion", text: "Dış basınç daha düşük. Su, dış basınca ulaşmak için daha az ısınmak zorunda." },
    ],
    method: "Sıvının buhar basıncı dış basınca eşit olduğunda kaynama başlar. Aynı sıvıda dış basınç azalırsa kaynama sıcaklığı düşer. Basınç yükselirse daha yüksek sıcaklık gerekir.",
    activity: { figureTitle: "Alçak basınç ve düdüklü tencere", instructions: "Dış basıncı değiştir ve sıvının buhar basıncıyla nerede eşitlendiğini izle." },
    relatedActivity: {
      figureTitle: boilingExternalPressureTitle,
      instructions: "Aşçının iki basınç kaydını karşılaştır. 700 ve 720 mmHg’de aynı su hangi sıcaklığa ulaştığında kaynar?",
    },
    example: { question: "Aynı saf suyu deniz seviyesinden daha düşük basınçta ısıtırsak kaynama sıcaklığı nasıl değişir?", steps: ["Ulaşılması gereken dış basınç daha düşük.", "Buhar basıncı daha düşük sıcaklıkta eşit olur. Kaynama sıcaklığı düşer."] },
    challenge: {
      title: "İki Basınç",
      question: "Aynı saf sıvı için A ortamının dış basıncı 80 kPa, B’ninki 100 kPa. Hangi ortamda kaynama sıcaklığı daha yüksek?",
      answers: [
        { label: "A", feedback: "A’da daha düşük dış basınca ulaşmak yeterli. Kaynama daha düşük sıcaklıkta başlar." },
        { label: "B", correct: true, feedback: "B’de sıvının buhar basıncı 100 kPa’ya ulaşmalı. Bu daha yüksek sıcaklık gerektirir." },
        { label: "Aynı", feedback: "Aynı sıvının kaynama sıcaklığı dış basınca bağlı." },
      ],
    },
    ending: "Aşçı derecenin yanına dış basıncı da not etti.",
  },
] satisfies AcademyEpisode[];
