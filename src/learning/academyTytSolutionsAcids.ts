import type { AcademyEpisode } from "./academyEpisodes";
import { acidRainEffectsTitle } from "./mebiAcidRainAndSalts";
import { aqueousParticlesTitle } from "./mebiAqueousParticles";
import { comparedSolutionsTitle } from "./mebiComparedSolutions";
import { brineThresholdTitle } from "./mebiWaterComparisons";

export const academyTytSolutionsAcids = [
  {
    id: "korsan-suspansiyonun-lambasi",
    lessonId: "karisim-sinif-cozunme",
    title: "Korsan Süspansiyon’un Lambası",
    place: "Kimya Atölyesi ayrım kulesi",
    hook: "Tekdüze görünen karışımı tanecik ölçeğinde ve ışıkta incele.",
    scene: [
      { speaker: "Korsan", text: "Sisin içini göremiyorum ama her yanı aynı. Çözelti bayrağını çekin!" },
      { speaker: "Aion", text: "Sis, havaya dağılmış su damlaları. Önce hangi maddenin nereye dağıldığını bul." },
    ],
    method: "Çözelti, incelenen ölçekte homojendir ve çözünmüş türler molekül veya iyon düzeyinde dağılır. Kolloidler daha büyük tanecikler içerir ve ışığı saçabilir. Süspansiyondaki iri tanecikler zamanla çökebilir.",
    activity: { figureTitle: "Dağılan ve dağıtıcı fazı adlandır", instructions: "Bir karışım seç. Dağılan maddenin ve sürekli ortamın hâllerini ayrı oku." },
    relatedActivity: {
      figureTitle: aqueousParticlesTitle,
      instructions: "Korsan üç saydam kabı ayırmak istiyor. İçlerindeki nötr tanecikleri ve iyonları karşılaştırıp hangisinin yük taşıyıcıları olduğunu söyle.",
    },
    example: { question: "Havada dağılmış sıvı su damlacıklarından oluşan sisin fazları neler?", steps: ["Dağılan tanecikler sıvı damlacıklardır.", "Damlalar gaz ortamına dağılır. Bu bir aerosoldür."] },
    challenge: {
      title: "Bandırma Kabının Son Hâli",
      question: "Bir kapta suda dağılmış ince toprak tanecikleri bekledikçe dibe çöküyor. Bu gözleme uyan sınıf hangisi?",
      answers: [
        { label: "Süspansiyon", correct: true, feedback: "Katı parçacıklar sıvıda dağılmış ve bekleyince çökmüş. Bu bir süspansiyon örneği." },
        { label: "Homojen çözelti", feedback: "Çözünmüş türlerin tamamı toprak katısı şeklinde dibe çökmez. Gözlenen katı ayrı faz." },
        { label: "Gaz içinde sıvı aerosol", feedback: "Dağıtıcı ortam gaz değil su. Dağılan madde de sıvı damla değil katı toprak." },
      ],
    },
    ending: "Korsan tek bayrağı indirdi. Her kaba dağılma ve gözlem kartı astı.",
  },
  {
    id: "tuz-kulesinin-yuzde-defteri",
    lessonId: "cozelti-derisimi",
    title: "Tuz Kulesinin Yüzde Defteri",
    place: "Kimya Atölyesi karışım gişesi",
    hook: "Kütlece yüzdeyi çözünenin toplam çözeltideki payı olarak kur.",
    scene: [
      { speaker: "Kule Bekçisi", text: "20 gram tuz ve 100 gram su. Deftere yüzde 20 yazıyorum." },
      { speaker: "Aion", text: "Payda su kabı değil. Tuz çözündükten sonra tartılan çözeltinin tamamı." },
    ],
    method: "Kütlece yüzde = 100 × çözünen kütlesi ÷ çözelti kütlesi. Çözeltinin kütlesi çözünen ve çözücünün toplamıdır. Yalnız su eklendiğinde çözünenin kütlesi değişmiyorsa yüzde düşer.",
    activity: { figureTitle: "Kütlece yüzde çözeltinin payıdır", instructions: "Çözünen ve su kütlelerini ayır. Yüzdeyi hesaplarken toplam kabın hangi parçalarını topladığını söyle." },
    relatedActivity: {
      figureTitle: comparedSolutionsTitle,
      instructions: "Bekçinin üç eşit kütleli kabı var. Ortadaki kap hangi örnekten derişik, hangisinden daha seyreltik?",
    },
    example: { question: "20 g tuzun tamamı 80 g suda çözülüyor. Kütlece yüzde tuz nedir?", steps: ["Çözelti kütlesi 20 + 80 = 100 g.", "20 ÷ 100 × 100 = %20."] },
    challenge: {
      title: "İkinci Tuz Tartısı",
      question: "30 g tuzun tamamı 120 g suda çözülüyor. Kütlece yüzde tuz nedir?",
      answers: [
        { label: "%25", feedback: "30’u çözücüye böldün. Payda 120 + 30 gram." },
        { label: "%20", correct: true, feedback: "Toplam 150 g çözelti. 30 ÷ 150 × 100 = %20." },
        { label: "%30", feedback: "30 bir kütle değeridir. Yüzdeyi toplam 150 g üzerinden bul." },
      ],
    },
    ending: "Bekçi defterin paydasına yalnız şişenin içindeki bütün çözeltiyi yazdı.",
  },
  {
    id: "damitma-kulesinin-secimi",
    lessonId: "koligatif-ayirma",
    title: "Damıtma Kulesinin Seçimi",
    place: "Kimya Atölyesi ayrım tezgâhı",
    hook: "Önce hangi ürünü elde etmek istediğini belirle.",
    scene: [
      { speaker: "Korsan", text: "Tuzlu sudan saf su alacağım. Bunu huniye dökeyim, iki katman çıkar." },
      { speaker: "Aion", text: "Tuz çözelti içinde. Suyu toplamamız gerekiyorsa buharı tekrar yoğunlaştır." },
    ],
    method: "Ayırma yöntemi karışımın özelliğine ve hedef ürüne göre seçilir. Uçucu çözücü ile uçucu olmayan çözünende damıtma çözücünün buharını yoğunlaştırır. Süzme, tanecikleri çözünmüş bir tuzu sudan ayırmaz.",
    activity: { figureTitle: "Ayırma hedefini önce seç", instructions: "Çözücüyü toplamak ve katıyı elde etmek için seçilen yöntemleri karşılaştır. Her birinde hangi maddenin nerede kaldığını izle." },
    relatedActivity: {
      figureTitle: brineThresholdTitle,
      instructions: "Kulenin iki kabı aynı basınçta. Tuzlu su saf suya göre hangi sıcaklıkta kaynamaya, hangi sıcaklıkta donmaya başlıyor?",
    },
    example: { question: "Tuzlu sudan çözünmüş tuzu katı olarak almak için hangi değişim kullanılabilir?", steps: ["Tuz uçucu değil, su buharlaşır.", "Su uzaklaşırken çözeltiden tuz kristalleri elde edilebilir."] },
    challenge: {
      title: "İkinci Çıkış Borusu",
      question: "Homojen tuzlu sudan suyu ayrı bir kapta sıvı olarak toplamak için hangi yöntem seçilir?",
      answers: [
        { label: "Süzme", feedback: "Süzgeç iri katıları tutar. Tuz iyonları homojen çözeltide sudan bu yolla ayrılmaz." },
        { label: "Ayırma hunisi", feedback: "Huni birbirine karışmayan sıvı katmanlarını ayırır. Tuzlu su tek sıvı faz." },
        { label: "Basit damıtma", correct: true, feedback: "Su buharlaştırılır ve ayrı kapta yoğunlaştırılır. Tuz büyük ölçüde ilk kapta kalır." },
      ],
    },
    ending: "Korsan huni tabelasını yağ ve su masasına taşıdı. Su için çıkış borusunu seçti.",
  },
  {
    id: "turnusol-kontesinin-uc-kabi",
    lessonId: "asit-baz-tuz-ozellikleri",
    title: "Turnusol Kontesi’nin Üç Kabı",
    place: "Kimya Atölyesi indikatör masası",
    hook: "İndikatörden sınıf hakkında kanıt al. Kesin pH için ölçümü ayır.",
    scene: [
      { speaker: "Kontes", text: "Kâğıt kırmızı oldu. pH kesin üç!" },
      { speaker: "Aion", text: "Kâğıt bir aralığı işaret ediyor. Tek başına kesin sayıyı yazamaz." },
    ],
    method: "25 °C’de sulu çözeltide pH 7’nin altı asidik, üstü bazik, 7 nötrdür. Mavi turnusol asidik ortamda kırmızılaşır. Kırmızı turnusol bazik ortamda mavileşir. İndikatörün renk aralığı kesin ölçüm yerine geçmez.",
    activity: { figureTitle: "İndikatör bir aralık okur", instructions: "Sulu ortamları değiştir ve indikatör renklerini karşılaştır. Aynı rengin farklı pH değerlerinde okunabildiğini göster." },
    example: { question: "25 °C’de pH’sı 9 ölçülen sulu çözelti nedir?", steps: ["Nötr referans 7.", "9 > 7 olduğu için çözelti baziktir."] },
    challenge: {
      title: "İkinci Turnusol Kaydı",
      question: "Bir sulu çözelti mavi turnusolü kırmızıya çeviriyor. Bu gözlemden hangi sonuç çıkar?",
      answers: [
        { label: "Çözelti asidiktir", correct: true, feedback: "Bu renk dönüşümü asidik ortam göstergesidir. Kesin pH için ek ölçüm gerekir." },
        { label: "Çözelti baziktir", feedback: "Bazik ortam kırmızı turnusolü maviye döndürür. Gözlenen yön ters." },
        { label: "pH kesin olarak 3’tür", feedback: "İndikatör bir değişim aralığı verir. Bu tek gözlem kesin pH vermez." },
      ],
    },
    ending: "Kontes renk defterine kesin sayı yerine gözlemi yazdı.",
  },
  {
    id: "notrlesme-masasinin-seyircileri",
    lessonId: "asit-baz-tepkimeleri",
    title: "Nötrleşme Masasının Seyircileri",
    place: "Kimya Atölyesi iyon masası",
    hook: "Su oluşumuna giren iyonları ve çözeltide kalanları ayır.",
    scene: [
      { speaker: "Masa Sorumlusu", text: "Seyircileri denklemden sildim, kaptan da yok oldular." },
      { speaker: "Aion", text: "Yalnız tepkimeye katılanları yazdın. Seyirciler çözeltide duruyor." },
    ],
    method: "Kuvvetli asit ve kuvvetli bazın sulu nötrleşmesinde H₃O⁺ + OH⁻ → 2H₂O yazılabilir. Sadeleştirilen seyirci iyonları çözeltide kalır. Tükenen ve artan iyonları eşdeğer sayısına göre hesapla.",
    activity: { figureTitle: "Seyirci iyon yok olmaz", instructions: "İyonların önceki ve sonraki yerlerini karşılaştır. Hangileri suya katılır, hangileri çözeltide kalır?" },
    example: { question: "Eşdeğer miktarda HCl ve NaOH sulu çözeltileri karışıyor. Na⁺ ve Cl⁻ nereye gider?", steps: ["H₃O⁺ ile OH⁻ su oluşturur.", "Na⁺ ve Cl⁻ çözeltide kalır."] },
    challenge: {
      title: "İkinci İyon Yoklaması",
      question: "Eşdeğer miktarda HNO₃ ve KOH sulu çözeltileri karışıyor. Hangi iyonlar seyircidir?",
      answers: [
        { label: "H₃O⁺ ve OH⁻", feedback: "Bu iki iyon su oluşumuna katılır. Seyirci iyonlar tepkime boyunca aynı kalır." },
        { label: "K⁺ ve NO₃⁻", correct: true, feedback: "K⁺ ve NO₃⁻ suda kalır. H₃O⁺ ile OH⁻ su oluşturur." },
        { label: "Yalnız OH⁻", feedback: "Eşdeğer yerde OH⁻ nötrleşmede tüketilir. Bazın K⁺ iyonu seyircidir." },
      ],
    },
    ending: "Masa sorumlusu çözeltide kalanlara ayırdığı sırayı geri açtı.",
  },
  {
    id: "metal-kapisinin-elektron-fisi",
    lessonId: "asit-baz-metaller",
    title: "Metal Kapısının Elektron Fişi",
    place: "Kimya Atölyesi kuramsal tepkime masası",
    hook: "Asitle tepkimeyi yorumlarken metal türü ve verilen koşulu birlikte oku.",
    scene: [
      { speaker: "Kapıcı", text: "Magnezyum gaz çıkardı. Bakır da aynı asitle aynı gazı kesin çıkarır." },
      { speaker: "Aion", text: "Metal değişti. Hidrojen iyonuna elektron verebilen tür, koşula göre değişir." },
    ],
    method: "Okul modelinde bazı etkin metaller yükseltgen olmayan asitlerle H₂ çıkarabilir. Tepkimede metal elektron verir, asit ortamındaki H⁺ indirgenir. Bakır, yükseltgen olmayan seyreltik HCl ile bu yolla H₂ oluşturmaz.",
    activity: { figureTitle: "Elektronu metal verir", instructions: "Denklemde elektron kaybeden ve alan türleri bul. Hidrojen gazındaki iki H atomunun kaynağını izle." },
    example: { question: "Zn + 2H⁺ → Zn²⁺ + H₂ denkleminde hangi tür elektron verir?", steps: ["Zn, yükseltgenme basamağını 0’dan +2’ye çıkarır.", "Bir Zn iki elektron verir. H⁺ indirgenir."] },
    challenge: {
      title: "İkinci Elektron Kararı",
      question: "Okul modelinde seyreltik HCl ile Mg ve Cu ayrı ayrı karşılaştırılıyor. Hangi metal bu koşulda H₂ oluşturabilir?",
      answers: [
        { label: "Yalnız Cu", feedback: "Bakır yükseltgen olmayan seyreltik HCl ile bu yolla H₂ vermez. Mg etkin metaldir." },
        { label: "İkisi de", feedback: "Asitli ortam tek başına yeterli değil. Metalin türü tepkimeyi değiştirir." },
        { label: "Yalnız Mg", correct: true, feedback: "Mg elektron verir ve H⁺ iyonları H₂’ye indirgenir. Bu koşulda Cu aynı tepkimeyi vermez." },
      ],
    },
    ending: "Kapıcı her metal için koşul ve gaz bilgisini ayrı fişe bağladı.",
  },
  {
    id: "kirec-arsivinin-uc-kimligi",
    lessonId: "hayatimizda-asit-baz",
    title: "Kireç Arşivinin Üç Kimliği",
    place: "Kimya Atölyesi madde arşivi",
    hook: "Kireç taşı, sönmemiş kireç ve sönmüş kireci formülle ayır.",
    scene: [
      { speaker: "Arşivci", text: "Üç etikette de kireç yazıyor. Üç klipsi aynı dosyaya sıkıştırdım." },
      { speaker: "Aion", text: "Üç maddeyi formülle ayır. Isıtma ve su ekleme aynı değişim değil." },
    ],
    method: "Kireç taşı CaCO₃, sönmemiş kireç CaO, sönmüş kireç Ca(OH)₂ olarak modellenir. Kalsiyum karbonat ısıtılınca CaO ve CO₂ oluşturabilir. CaO suyla tepkimeye girince Ca(OH)₂ oluşur.",
    activity: { figureTitle: "Kirecin üç ayrı adı", instructions: "Üç türü sırayla seç. Hangi okta gaz ayrıldığını, hangi okta suyun girdi olduğunu oku." },
    relatedActivity: {
      figureTitle: acidRainEffectsTitle,
      instructions: "Arşivdeki taş eserden göle geç. Temas yolunun ve etkinin nasıl değiştiğini söyle.",
    },
    example: { question: "CaCO₃ → CaO + CO₂ denkleminde katı ürünün yaygın adı nedir?", steps: ["Katı ürün CaO’dur. CO₂ gazdır.", "CaO sönmemiş kireçtir."] },
    challenge: {
      title: "İkinci Arşiv Kartı",
      question: "CaO + H₂O → Ca(OH)₂ denklemindeki ürünün yaygın adı nedir?",
      answers: [
        { label: "Sönmüş kireç", correct: true, feedback: "Ca(OH)₂ oluştu. Sönmüş kirecin formülü Ca(OH)₂’dir." },
        { label: "Sönmemiş kireç", feedback: "Bu giren CaO’nun yaygın adıdır. Su ile oluşan ürün Ca(OH)₂." },
        { label: "Kireç taşı", feedback: "Kireç taşı CaCO₃. Bu denklemde ürün karbon içermiyor." },
      ],
    },
    ending: "Arşivci klipsleri açtı. Isı ve su oklarını doğru dosyalara taktı.",
  },
] satisfies AcademyEpisode[];
