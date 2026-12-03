import type { AcademyEpisode } from "./academyEpisodes";
import { lewisStructureComparisonTitle } from "./lewisBudgetMethods";
import { naclCellTitle } from "./mebiNaClCell";
import { ball, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

const dipoles: FigureDef = {
  caption: "Oklar bağ elektron yoğunluğunun hangi uca kaydığını gösteriyor.",
  alt: "Doğrusal O C O molekülü. Eş büyüklükte bir ok merkezden sola, öteki merkezden sağa oksijenlere yöneliyor.",
  maxHeight: 170,
  draw: () => ({
    els: [
      seg(v(-2.3, 0), v(2.3, 0), { tone: "muted", bold: true }),
      ...[-2.3, 0, 2.3].map((x) => ball(v(x, 0), 0.17, x ? "b" : "a")),
      txt(v(-2.3, 0), "O", "s", { bold: true }),
      txt(v(0, 0), "C", "s", { bold: true }),
      txt(v(2.3, 0), "O", "s", { bold: true }),
      vec(v(-0.2, 0.66), v(-2.05, 0.66), { tone: "b", bold: true }),
      vec(v(0.2, 0.66), v(2.05, 0.66), { tone: "b", bold: true }),
    ],
  }),
};

export const academyTytBonds = [
  {
    id: "lewis-ciftleri-gisesi",
    lessonId: "kimyasal-turler-lewis",
    title: "Lewis Çiftlerinin Gişesi",
    place: "Kimya Atölyesi elektron gişesi",
    hook: "İki atom arasında paylaşılan çiftleri, tek atomda duran çiftlerden ayır.",
    scene: [
      { speaker: "Gişeci", text: "Sudaki bütün elektron çiftlerini bağ çizgisine çevirdim." },
      { speaker: "Aion", text: "Bir çift iki atom arasındaysa bağ yapar. Oksijenin yalnız çiftleri başka atomla paylaşılmıyor." },
      { speaker: "Gişeci", text: "Hidrojen klorüre de amonyağa da sekizer bilet kesmişim. Şimdi kimin yalnız oturduğunu koltuk planından sayacağım." },
    ],
    method: "Lewis gösteriminde değerlik elektronları kullanılır. Tek bağ iki ortak elektron demektir. Bir atom üzerinde paylaşıma girmeyen iki elektron, yalnız çift olarak gösterilir.",
    activity: { figureTitle: "Bağ çifti ile yalnız çifti ayır", instructions: "Çizgi ve nokta çiftlerini ayrı say. Hangisinin iki atom arasında olduğunu göster." },
    relatedActivity: { figureTitle: lewisStructureComparisonTitle, instructions: "HCl, su ve amonyak için sekiz elektronu bul. Üçünde de aynı sayıda bağ çifti var mı? CO₂’ye geçip bütçeyi tekrar say." },
    example: { question: "H₂O’da O üzerinde kaç yalnız çift bulunur?", steps: ["O’nun 6 değerlik elektronundan ikisi iki O–H bağına katılır.", "Geri kalan 4 elektron, 2 yalnız çift."] },
    challenge: {
      title: "Amonyak Kartı",
      question: "NH₃’ün Lewis yapısında N 5 değerlik elektronu taşır ve üç tek bağ kurar. N’de kaç yalnız çift kalır?",
      answers: [
        { label: "0", feedback: "Üç bağ için N’den üç elektron kullanılır. İki elektron kalır." },
        { label: "1", correct: true, feedback: "N’nin kalan 2 elektronu bir yalnız çift oluşturur." },
        { label: "2", feedback: "2 kalan elektron sayısı. İki elektron bir çift eder." },
      ],
    },
    ending: "Gişeci yalnız çiftlere ayrı koltuk verdi. Bağ çizgilerini iki atom arasına koydu.",
  },
  {
    id: "iyonlarin-zit-cekimi",
    lessonId: "iyonik-bag-ve-guclu-etkilesimler",
    title: "Zıt Yüklerin Çekim Salonunda",
    place: "Kimya Atölyesi iyon salonu",
    hook: "İyonun oluşmasıyla oluşan iyonlar arasındaki çekimi ayır.",
    scene: [
      { speaker: "Sunucu", text: "Elektron el değiştirirken bağı da taşıdı. Sonra iyonlar ayrı kaldı." },
      { speaker: "Aion", text: "Elektron aktarımı iyonları oluşturur. Zıt yüklere sahip bu iyonların çekimi bağı kurar." },
      { speaker: "Sunucu", text: "Merkezdeki sodyum iyonuna tek kişilik komşu koltuğu ayırmıştım. Altı klorür iyonu kapıda. Küpün krokisini getirin!" },
    ],
    method: "Elektron kaybeden atom katyon, elektron alan atom anyon olabilir. İyonik bağ zıt yüklü iyonlar arasındaki elektrostatik çekimdir. İyonik katıda iyonlar düzenli bir örgü oluşturur.",
    activity: { figureTitle: "Elektron alışverişi iyonu oluşturur; bağ çekimdir", instructions: "Önce nötr atomları, sonra oluşan iyonları incele. İyonları bir arada tutan etkileşimi anlat." },
    relatedActivity: { figureTitle: naclCellTitle, instructions: "Merkezdeki Na⁺’ın komşularına geç. Sağ, sol, ön, arka, üst ve alttaki altı Cl⁻’yi say." },
    example: { question: "Na⁺ ve Cl⁻ iyonları yan yana. Aralarındaki çekim neye dayanır?", steps: ["İyonların yük işaretleri zıt.", "Zıt yüklerin elektrostatik çekimi iyonik bağdır."] },
    challenge: {
      title: "Magnezyum ve Oksijen",
      question: "Mg²⁺ ve O²⁻ içeren bir kristali hangi etkileşim bir arada tutar?",
      answers: [
        { label: "İyonlar arasındaki elektrostatik çekim", correct: true, feedback: "Pozitif Mg²⁺ ile negatif O²⁻ birbirini çeker." },
        { label: "İki nötr atomun ortak elektron çifti", feedback: "Verilenler nötr atomlar değil. Yükleri zıt iki iyon." },
        { label: "Eşit yüklü iyonların çekimi", feedback: "Mg²⁺ ve O²⁻ işaretçe zıt. Eşit işaretli yükler iter." },
      ],
    },
    ending: "Sunucu elektron alışverişiyle iyonların çekimi için iki ayrı sahne kurdu.",
  },
  {
    id: "tuzun-notr-etiketi",
    lessonId: "iyonik-bilesik-adlandirma",
    title: "Tuz Etiketinin Nötr Hesabı",
    place: "Kimya Atölyesi formül yazıcısı",
    hook: "İyon adetlerini toplam yük sıfır olacak şekilde seç.",
    scene: [
      { speaker: "Yazıcı", text: "Bir artı iyon, bir eksi iyon yazdım. İşaretleri farklı olunca denge tamam." },
      { speaker: "Aion", text: "Büyüklükleri de oku. +2 ile −1 tek tek olunca toplam sıfır çıkmıyor." },
    ],
    method: "İyonik bileşik formülünde katyon ve anyon yüklerinin toplamı sıfırdır. En küçük tam sayı adedini kullan. Adlandırmada katyon önce, anyon sonra söylenir.",
    activity: { figureTitle: "Formülü en küçük nötr oranla kur", instructions: "İyon adetlerini değiştir. Nötr olan ilk tam sayı oranını bul." },
    example: { question: "Ca²⁺ ve Cl⁻ için en küçük nötr formül?", steps: ["Bir Ca²⁺ için iki Cl⁻ toplamda −2 verir.", "Formül CaCl₂, adı kalsiyum klorür."] },
    challenge: {
      title: "İkinci Tuz Kartı",
      question: "Al³⁺ ve O²⁻ iyonlarıyla en küçük nötr oran nedir?",
      answers: [
        { label: "AlO", feedback: "Bir artı üç ve bir eksi iki toplam artı bir verir." },
        { label: "Al₃O₂", feedback: "Toplam +9 − 4 = +5. İyon adedi ile yükü karıştırma." },
        { label: "Al₂O₃", correct: true, feedback: "İki Al³⁺ toplam +6, üç O²⁻ toplam −6. En küçük nötr oran 2:3." },
      ],
    },
    ending: "Yazıcı önce yükleri topladı. Sıfır veren en küçük oranı etikete bastı.",
  },
  {
    id: "paylasan-elektronlarin-halesi",
    lessonId: "kovalent-bag-polar-apolar",
    title: "Paylaşılan Elektronların Halesi",
    place: "Kimya Atölyesi ortak bağ masası",
    hook: "Bir bağın kutupluluğunu ortak elektronların dağılımından çıkar.",
    scene: [
      { speaker: "Bağcı", text: "İki atom elektronu paylaştıysa kesin eşit paylaşmıştır." },
      { speaker: "Aion", text: "Bir atom bağdaki elektron yoğunluğunu kendine daha çok çekebilir." },
    ],
    method: "Kovalent bağda iki atom bir veya daha çok elektron çiftini ortaklaşa kullanır. Aynı elementin iki atomunda bağ elektronları simetrik dağılır. Farklı çekim eğilimi bağda kutupluluk oluşturabilir.",
    activity: { figureTitle: "Dipol okunu hangi uca yönelttiğini açıkla", instructions: "İki atomlu bağı değiştir. Ortak yoğunluğun hangi atoma kaydığını izle." },
    example: { question: "Cl–Cl bağı neden apolardır?", steps: ["İki atom aynı element ve aynı çekim eğiliminde.", "Bağ içinde kalıcı yönlü yük dağılımı yoktur."] },
    challenge: {
      title: "İki Ayrı Bağ",
      question: "Cl–Cl ile H–Cl bağları sırasıyla nasıl sınıflanır?",
      answers: [
        { label: "İkisi de apolar", feedback: "H–Cl farklı çekim eğilimleri nedeniyle kutupludur." },
        { label: "Apolar, polar", correct: true, feedback: "Cl–Cl simetrik. H–Cl’de Cl ortak elektron yoğunluğunu daha çok çeker." },
        { label: "Polar, apolar", feedback: "Aynı iki atomun bağı simetriktir. Kutupluluk H–Cl bağında." },
      ],
    },
    ending: "Bağcı paylaşımla eşit paylaşımın iki farklı soruya cevap verdiğini gördü.",
  },
  {
    id: "oklarin-geometri-yarisi",
    lessonId: "molekullerde-polarlik-apolarlik",
    title: "Molekül Oklarının Yarışı",
    place: "Kimya Atölyesi molekül haritası",
    hook: "Bağ oklarını molekülün gerçek biçiminde birlikte topla.",
    scene: [
      { speaker: "Haritacı", text: "İki polar bağ gördüm. Molekülün bütünü de kesin polar." },
      { speaker: "Aion", text: "Okların yönünü de gör. Eşit ve zıt yönlü iki ok birbirini götürebilir." },
    ],
    method: "Molekülün net dipolü bağ dipollerinin yönlü toplamına bağlıdır. Doğrusal CO₂’de iki eş ve zıt C–O bağ dipolü birbirini götürür. Açılı H₂O’da benzer şekilde birbirini götürmez.",
    activity: { figureTitle: "CO₂ ile H₂O: eş bağların farklı yönleri", instructions: "Doğrusal ve açılı geometrileri değiştir. Net dipol okunup okunmadığını karşılaştır." },
    example: { question: "H₂O’daki iki bağ dipolü neden iptal olmaz?", steps: ["H₂O doğrusal değildir.", "İki ok arasındaki açı 180° olmadığı için net dipol sıfır olmaz."] },
    challenge: {
      title: "Doğrusal İki Ok",
      question: "Şekildeki CO₂ molekülünün net dipolü ne olur?",
      figure: dipoles,
      answers: [
        { label: "Sola yönelir", feedback: "Sol ok kadar güçlü sağ ok da var." },
        { label: "Sağa yönelir", feedback: "Sağ yönün karşısında aynı büyüklükte sol ok var." },
        { label: "Sıfır olur", correct: true, feedback: "İki dipol eşit büyüklükte ve zıt yönde. Yönlü toplam sıfır." },
      ],
    },
    ending: "Haritacı molekül biçimini okların yanına çizdi. Bileşke gözden kaçmadı.",
  },
  {
    id: "on-ek-yazicisinin-oyunu",
    lessonId: "kovalent-adlandirma-metalik-bag",
    title: "Ön Ek Yazıcısının Oyunu",
    place: "Kimya Atölyesi isim tezgâhı",
    hook: "İki ametalli bileşikteki atom adetlerini doğru ön eklerle söyle.",
    scene: [
      { speaker: "Yazıcı", text: "Bir karbon, iki oksijen var. Adına karbon monoksit yazdım." },
      { speaker: "Aion", text: "Oksijen sayısı iki. İkinci elementte iki için di kullanılır." },
    ],
    method: "İki ametalli yaygın kovalent bileşiklerin adında mono bir, di iki, tri üç anlamına gelir. İlk elementte bir varsa mono çoğunlukla atlanır. İkinci elementin son eki elemente göre düzenlenir, oksijen için oksit kullanılır.",
    activity: { figureTitle: "Atom sayısından ön eki, ön ekten adı üret", instructions: "İki atomun alt indislerini ayrı oku. Ön ekleri sayılardan çıkar." },
    example: { question: "CO₂’de hangi ön ek gerekir?", steps: ["İlk element C tek, ilk sırada mono atlanır.", "İkinci iki O için dioksit. Adı karbon dioksit."] },
    challenge: {
      title: "İkinci Formül",
      question: "SO₂ bileşiğinin adı hangisi?",
      answers: [
        { label: "Kükürt trioksit", feedback: "Tri üç demektir, burada iki oksijen var." },
        { label: "Kükürt dioksit", correct: true, feedback: "Bir S ve iki O için kükürt dioksit." },
        { label: "Kükürt monoksit", feedback: "Mono bir oksijeni anlatır. SO₂’de iki O bulunur." },
      ],
    },
    ending: "Yazıcı her ön ekin yanına bir atom sayısı koydu.",
  },
] satisfies AcademyEpisode[];
