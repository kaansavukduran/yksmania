import type { AcademyEpisode } from "./academyEpisodes";
import { scienceEvidenceTitle } from "./mebiChemistryHistory";
import { analyticalBranchesTitle, flameAnalysisTitle } from "./disciplineBranches";
import { goldSignTitle } from "./symbolHistoryAndMatter";
import { labSafetyStagesTitle } from "./schoolLabSafety";
import { isotopeAxesTitle } from "./mebiIsotopeAxes";
import { txt, v, type FigureDef } from "./sectionFigures/figureKit";

const atomCard: FigureDef = {
  caption: "Sol üst kütle numarası, sol alt atom numarası, sağ üst iyon yükü.",
  alt: "Al sembolünün sol üstünde 27, sol altında 13, sağ üstünde 3 artı var.",
  maxHeight: 175,
  draw: () => ({
    els: [
      txt(v(0, 0), "Al", "c", { bold: true }),
      txt(v(-1, 0.6), "27", "c"),
      txt(v(-1, -0.6), "13", "c"),
      txt(v(1.1, 0.6), "3⁺", "c"),
    ],
  }),
};

export const academyTytChemistryStart = [
  {
    id: "simyacinin-kapali-terazisi",
    lessonId: "simyadan-kimyaya",
    title: "Simyacının Kapalı Terazisi",
    place: "Kimya Atölyesi tarih masası",
    hook: "Kütle ölçümünde kabın dışına çıkan maddenin hesabını tut.",
    scene: [
      { speaker: "Simyacı", text: "Kabın kütlesi azaldı. Maddenin yok olduğunu ilan ettim." },
      { speaker: "Aion", text: "Ölçüm sınırını çiz. Kap açıkken dışarı çıkan gazı tartı göremedi." },
    ],
    method: "Gözlemden bilimsel sonuç çıkarmak için neyi ölçtüğünü ve koşulları belirt. Kimyasal süreçte madde alışverişi olmayan kapalı sistemin toplam kütlesi korunur. Açık kapta dışarı çıkan gaz tartılan kütleyi azaltabilir.",
    activity: { figureTitle: "Kütleyi hangi sistemde ölçtüğünü belirle", instructions: "Açık ve kapalı sınırı karşılaştır. Tartıya hangi maddelerin dahil olduğunu göster." },
    relatedActivity: { figureTitle: scienceEvidenceTitle, instructions: "Gözlem, ölçüm ve sınama adımlarını aç. Tartıdan aldığın sayıyla bu sayıdan çıkardığın açıklamayı ayır." },
    example: { question: "Açık kaptan 2 g gaz çıkıyor. Tartı neden 2 g az okuyor?", steps: ["Gaz ölçüm sınırının dışına geçti.", "Madde kaybolmadı. Yalnız tartılan sistemden ayrıldı."] },
    challenge: {
      title: "Kapalı Kabın Defteri",
      question: "Kapalı kaptaki başlangıç toplam kütlesi 64 g. Tepkimede 7 g gaz oluşup kapta kalıyor. Son toplam kütle kaç g?",
      answers: [
        { label: "57", feedback: "Gaz kaptan kaçmadığı için 7 g hâlâ tartıya dahil." },
        { label: "64", correct: true, feedback: "Madde sınırdan geçmedi. Gaz da dahil kapalı sistemin kütlesi 64 g." },
        { label: "71", feedback: "7 g gaz, mevcut maddelerden oluştu. Kap dışından yeni kütle girmedi." },
      ],
    },
    ending: "Simyacı defterine kabın sınırını ve tartıya giren maddeleri çizdi.",
  },
  {
    id: "bilesim-dedektifi",
    lessonId: "kimya-disiplinleri",
    title: "Bileşim Dedektifinin İki Sorusu",
    place: "Kimya Atölyesi numune masası",
    hook: "Bir numunede ne bulunduğunu ve miktarını iki ayrı soru olarak ele al.",
    scene: [
      { speaker: "Dedektif", text: "Numunede kalsiyum var dedim. Bununla kaç gram olduğunu da söylemiş oldum." },
      { speaker: "Aion", text: "Adını bulman türü gösterir. Miktar için ikinci bir ölçüm gerekir." },
    ],
    method: "Analitik kimya bir numunenin bileşenlerini ve miktarlarını belirler. Nitel analiz ‘hangi madde?’, nicel analiz ‘ne kadar?’ sorusuna karşılık gelir. Bir rapor ikisini birlikte içerebilir.",
    activity: { figureTitle: flameAnalysisTitle, instructions: "Bir örnek seç. Madde adının mı, ölçülen miktarın mı verildiğini belirle." },
    relatedActivity: { figureTitle: analyticalBranchesTitle, instructions: "Su örneğini iki yoldan oku. Hangisinde bileşen adı, hangisinde sayı ve birim var?" },
    example: { question: "‘Numunede demir iyonu var.’ Bu ifade hangi bilgiyi verir?", steps: ["Bir türün varlığını söyler.", "Miktar veya derişim vermediğinden nitel bilgidir."] },
    challenge: {
      title: "Suyun Ölçüm Kartı",
      question: "Bir laboratuvar, içme suyu örneğinde kalsiyum derişimini 25 mg/L olarak bildiriyor. Hangi iş yapıldı?",
      answers: [
        { label: "Yalnız nitel tanıma", feedback: "Rapor türü ve sayıyla derişimini veriyor." },
        { label: "Nicel analiz", correct: true, feedback: "25 mg/L ölçülen miktarı hacme göre verir. Bu nicel analizdir." },
        { label: "Polimer sentezi", feedback: "Numune bileşimi ölçüldü. Yeni bir polimer üretilmedi." },
      ],
    },
    ending: "Dedektif raporuna ‘hangi tür’ ile ‘ne kadar’ için iki alan açtı.",
  },
  {
    id: "harf-etiketi-kapisi",
    lessonId: "sembolik-dil",
    title: "Harf Etiketinin Kapısı",
    place: "Kimya Atölyesi sembol rafı",
    hook: "İkinci harfin büyüklüğünü değiştirince kimliğin nasıl değiştiğini oku.",
    scene: [
      { speaker: "Yazıcı", text: "CO ve Co aynı harfler. İkisini de tek kutuya koydum." },
      { speaker: "Aion", text: "Element sembolü büyük harfle başlar. İkinci büyük harf yeni bir sembol başlatır." },
    ],
    method: "Element sembolünün ilk harfi büyük, varsa ikinci harfi küçüktür. Formülde her yeni büyük harf bir element sembolünün başlangıcı olabilir. Co tek başına kobaltı, CO ise C ve O içeren karbon monoksiti gösterir.",
    activity: { figureTitle: "Sembolü harf harf doğru oku", instructions: "Büyük ve küçük harfleri karşılaştır. Gösterimde kaç ayrı element olduğunu say." },
    relatedActivity: { figureTitle: goldSignTitle, instructions: "Dört gösterime bak. Yeni bir etiket yazarken altın için kullanılan güncel sembolü bul." },
    example: { question: "Co ve CO gösterimleri neden farklı?", steps: ["Co tek bir element sembolü, kobalt.", "CO iki ayrı sembol içerir. Bir karbon ve bir oksijen gösterir."] },
    challenge: {
      title: "İki Harfli Raf",
      question: "Hangisi klor elementinin doğru sembolü?",
      answers: [
        { label: "CL", feedback: "İkinci harf küçük olmalı. İki büyük harf tek element sembolü oluşturmaz." },
        { label: "cl", feedback: "Element sembolü büyük harfle başlar. İkinci harf küçük kalır." },
        { label: "Cl", correct: true, feedback: "Klorun sembolü büyük C ve küçük l ile Cl." },
      ],
    },
    ending: "Yazıcı büyük harfin yeni sembol başlattığı yerleri işaretledi.",
  },
  {
    id: "etiket-bekcisinin-isi",
    lessonId: "kimya-guvenlik",
    title: "Etiket Bekçisinin Tehlike İşareti",
    place: "Kimya Atölyesi güvenlik panosu",
    hook: "Bir maddenin tehlikesiyle maruziyet sırasında oluşan riski ayır.",
    scene: [
      { speaker: "Bekçi", text: "Kabı dolaba kaldırdım. Üstündeki tehlike etiketi artık gereksiz." },
      { speaker: "Aion", text: "Önlem riski azaltır. Maddenin zarar verme özelliği değişmedi." },
    ],
    method: "Tehlike maddenin zarar verme potansiyelidir. Risk, bu zararla hangi koşullarda karşılaşabileceğine bağlıdır. Etiket tehlikeyi tanıtır. Gerçek uygulamada yetişkin gözetimi ve kurumun güvenlik talimatları izlenir.",
    activity: { figureTitle: "Tehlike ve risk aynı bilgi değildir", instructions: "Maruziyet koşulunu değiştir. Maddenin uyarı işaretiyle riskin neden ayrı bilgiler olduğunu açıkla." },
    relatedActivity: { figureTitle: labSafetyStagesTitle, instructions: "Çatlak bir araç bulursan önce hangi adımı açacağını seç. Güvenlik sırasının başını ve sonunu oku." },
    example: { question: "Etiketli kabı kilitli dolaba almak hangi bilgiyi değiştirir?", steps: ["Maddenin özellikleri aynı kalır.", "Erişim ve maruziyet azaldığı için risk düşebilir."] },
    challenge: {
      title: "Gözetimli Raf",
      question: "Bir maddenin güvenli şekilde saklanması için erişim sınırlandı. Tehlike ve risk hakkında hangisi doğru?",
      answers: [
        { label: "Tehlike aynı, maruziyet riski azalabilir.", correct: true, feedback: "Maddenin tehlikeli özelliği duruyor. Daha az maruziyet riski azaltabilir." },
        { label: "Etiket çıkarılınca tehlike kalkar.", feedback: "Etiket bilgi verir. Maddenin fiziksel veya kimyasal özelliğini değiştirmez." },
        { label: "Erişim sınırlansa da risk değişemez.", feedback: "Risk maruziyet koşullarına bağlı. Erişimi sınırlamak bu koşulları değiştirir." },
      ],
    },
    ending: "Bekçi etiketi yerinde bıraktı. Dolabın erişim kuralını ayrıca yazdı.",
  },
  {
    id: "folyodaki-az-sapanlar",
    lessonId: "atom-modelleri",
    title: "Folyodaki Az Sapan Yolcular",
    place: "Kimya Atölyesi atom müzesi",
    hook: "Çok sık görülen sonuçla seyrek ama güçlü sapmanın birlikte ne söylediğini bul.",
    scene: [
      { speaker: "Müze Görevlisi", text: "Çoğu parçacık geçti. Az sayıda sapmayı listeden sildim." },
      { speaker: "Aion", text: "Seyrek sapma, pozitif yükün nerede yoğunlaştığına dair ayrı bir ipucu." },
    ],
    method: "Rutherford saçılma deneyinde alfa parçacıklarının çoğu folyodan az saparak geçti. Çok azı güçlü biçimde saptı. Bu iki gözlem atomun büyük ölçüde boşluk içerdiği ve pozitif yükün küçük bir çekirdekte yoğunlaştığı modelini destekledi.",
    activity: { figureTitle: "Rutherford: çoğu geçer, azı güçlü sapar", instructions: "Düz geçen yolları ve güçlü sapan yolları ayrı izle. İki gözlemi tek cümleyle açıkla." },
    example: { question: "Parçacıkların çoğunun geçmesi hangi yorumu destekler?", steps: ["Çoğu, güçlü saptıran küçük bölgeye yakın geçmedi.", "Atom hacminin büyük bölümünde yoğun bir engel bulunmadığı anlaşılır."] },
    challenge: {
      title: "Müzenin Geri Dönen Işını",
      question: "Alfa parçacıklarının az bir bölümü büyük açılarla sapıyor. Hangi model özelliği bu gözleme karşılık gelir?",
      answers: [
        { label: "Pozitif yük küçük bir çekirdekte yoğunlaşır.", correct: true, feedback: "Çekirdeğin yakınına gelen pozitif alfa parçacıkları güçlü şekilde itilebilir." },
        { label: "Pozitif yük atomun her yerine eşit yayılır.", feedback: "Yayılmış zayıf etki büyük açılı seyrek sapmaları açıklamakta yetersiz." },
        { label: "Atomun tamamı yoğun katı bir küredir.", feedback: "Öyle olsaydı parçacıkların çoğunun az sapmayla geçmesini açıklamak zorlaşırdı." },
      ],
    },
    ending: "Müze görevlisi seyrek gözlemlerin kaydını geri koydu. Modeli iki kanıtla birlikte anlattı.",
  },
  {
    id: "atom-kartindaki-uc-kose",
    lessonId: "atomun-temel-tanecikleri",
    title: "Atom Kartındaki Üç Köşe",
    place: "Kimya Atölyesi tanecik sayacı",
    hook: "Çekirdek sayılarıyla iyonun elektron sayısını ayrı oku.",
    scene: [
      { speaker: "Sayaç", text: "Sağ üstteki 3 artıyı gördüm. Üç proton ekledim." },
      { speaker: "Aion", text: "Proton sayısını atom numarası verir. İyon yükü protonlarla elektronların farkı." },
    ],
    method: "Atom numarası Z proton sayısıdır. Kütle numarası A = proton + nötron, dolayısıyla nötron A − Z. İyon yükü q, proton − elektron olduğundan elektron sayısı Z − q olur.",
    activity: { figureTitle: "Gösterimde dört konumu doğru oku", instructions: "Kütle, atom numarası, sembol ve yükün yerini bul. İyon yükü değişince elektron sayısını izle." },
    example: { question: "Z = 8, A = 16, yük −2. Proton, nötron ve elektron sayıları?", steps: ["Proton 8, nötron 16 − 8 = 8.", "Elektron 8 − (−2) = 10. Negatif iyon elektron almış."] },
    challenge: {
      title: "Alüminyum İyon Kartı",
      question: "Karttaki iyonun proton, nötron ve elektron sayıları sırasıyla nedir?",
      figure: atomCard,
      answers: [
        { label: "13, 14 ve 10", correct: true, feedback: "Proton 13. Nötron 27 − 13 = 14. Elektron 13 − 3 = 10." },
        { label: "13, 14 ve 16", feedback: "Pozitif iyonun elektron sayısı azalır. Üç elektron ekleme." },
        { label: "27, 13 ve 24", feedback: "27 proton sayısı değil, proton ve nötron toplamı." },
      ],
    },
    ending: "Sayaç iyon değiştirdiğinde çekirdeğe dokunmadı. Elektron satırını güncelledi.",
  },
  {
    id: "izotop-ikizlerinin-kimligi",
    lessonId: "izotop-izoton-izobar",
    title: "İzotop İkizlerinin Kimliği",
    place: "Kimya Atölyesi atom arşivi",
    hook: "Element kimliğini protonlarla, kütle farkını nötronlarla açıkla.",
    scene: [
      { speaker: "Arşivci", text: "Kütle numarası farklıysa element de kesin farklıdır." },
      { speaker: "Aion", text: "Önce proton sayısına bak. Aynı elementin nötron sayısı değişebilir." },
    ],
    method: "İzotopların atom numarası ve proton sayısı aynıdır, nötron sayısı farklıdır. İzotonlarda nötronlar eşit, izobarlarda kütle numarası eşittir. Her eşleşmede aynı kalan niceliği ayrı karşılaştır.",
    activity: { figureTitle: "Z–n grafiğinde çizgilerin anlamını kur", instructions: "Proton sayısı aynı noktaları bul. Nötron ve kütle sayılarının değişip değişmediğini oku." },
    relatedActivity: { figureTitle: isotopeAxesTitle, instructions: "İki klor kartını kütle ve nötron eksenlerinde karşılaştır. İkisinde de hangi sayı yerinde kaldı?" },
    example: { question: "Z = 6 ve A = 12 ile Z = 6 ve A = 14 olan atomların ilişkisi?", steps: ["İkisinin de proton sayısı 6.", "Nötronları 6 ve 8. Aynı elementin izotopları."] },
    challenge: {
      title: "İki Klor Kartı",
      question: "İki klor atomunun proton sayısı 17, kütle numaraları 35 ve 37. Hangi ilişki vardır?",
      answers: [
        { label: "İzobar", feedback: "İzobarlarda kütle numarası aynı olmalı. Burada 35 ve 37." },
        { label: "İzotop", correct: true, feedback: "Aynı proton sayısı 17. Nötronlar 18 ve 20 olduğu için izotoplar." },
        { label: "İzoton", feedback: "İzotonda nötron sayısı eşit. 35 − 17 ile 37 − 17 farklı." },
      ],
    },
    ending: "Arşivci iki kartı klor rafında tuttu. Nötron sayıları için ayrı etiket kullandı.",
  },
] satisfies AcademyEpisode[];
