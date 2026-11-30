import type { AcademyEpisode } from "./academyEpisodes";
import { circle, poly, pt, seg, txt, vec, v, type FigureDef } from "./sectionFigures/figureKit";

const vectors = { A: v(3, -2), B: v(-5, 4) };
const vectorDiagram: FigureDef = {
  caption: "İki ok aynı koordinat başlangıcından çizilmiş. Eksen ölçekleri eşit.",
  alt: "A oku başlangıçtan (3; −2) noktasına, B oku başlangıçtan (−5; 4) noktasına gidiyor.",
  draw: () => ({
    els: [
      vec(v(-6, 0), v(4.5, 0)),
      vec(v(0, -2.7), v(0, 4.8)),
      vec(v(0, 0), vectors.A, { tone: "a", bold: true }),
      vec(v(0, 0), vectors.B, { tone: "b", bold: true }),
      pt(vectors.A, "A(3; −2)", "ne", "a"),
      pt(vectors.B, "B(−5; 4)", "e", "b"),
      txt(v(4.5, 0), "x", "s"),
      txt(v(0, 4.8), "y", "e"),
    ],
  }),
};

const motionGraph: FigureDef = {
  caption: "Arabacığın hız–zaman kaydı. t saniye, v metre/saniye.",
  alt: "Hız doğrusu (0; 3) noktasından (2; 0) üzerinden (4; −3) noktasına iner. 4–6 saniye aralığında −3 m/s sabit kalır.",
  draw: () => ({
    els: [
      vec(v(-0.2, 0), v(6.8, 0)),
      vec(v(0, -3.8), v(0, 3.8)),
      seg(v(0, 3), v(4, -3), { tone: "b", bold: true }),
      seg(v(4, -3), v(6, -3), { tone: "a", bold: true }),
      seg(v(4, -3), v(4, 0), { dash: true, thin: true }),
      seg(v(6, -3), v(6, 0), { dash: true, thin: true }),
      txt(v(2, 0), "2", "ne"),
      txt(v(4, 0), "4", "n"),
      txt(v(6, 0), "6", "n"),
      txt(v(0, 3), "3", "w"),
      txt(v(0, -3), "−3", "w"),
      txt(v(6.75, 0), "t (s)", "n"),
      txt(v(0, 3.8), "v (m/s)", "e"),
    ],
  }),
};

const pulleyDiagram: FigureDef = {
  caption: "Şema, ideal ipin iki cisme bağlanışını gösterir. Masa sürtünmesizdir.",
  alt: "Solda yatay masanın üstünde 4 kg blok, sağda ideal makaranın altına asılı 1 kg blok. Bloklar aynı iple bağlı.",
  draw: () => ({
    els: [
      seg(v(0.25, 0), v(5.25, 0), { bold: true }),
      seg(v(5.25, 0), v(5.25, -1.85)),
      poly([v(1, 0), v(2.65, 0), v(2.65, 0.96), v(1, 0.96)], { tone: "b", fill: "b" }),
      txt(v(1.82, 0.48), "4 kg", "c"),
      seg(v(2.65, 0.68), v(5.3, 0.68), { tone: "ink" }),
      circle(v(5.3, 0.35), 0.33, { tone: "muted" }),
      seg(v(5.63, 0.35), v(5.63, -1.06), { tone: "ink" }),
      poly([v(5.14, -1.85), v(6.12, -1.85), v(6.12, -1.06), v(5.14, -1.06)], { tone: "a", fill: "a" }),
      txt(v(5.63, -1.46), "1 kg", "c"),
    ],
  }),
};

export const academyAytMotion = [
  {
    id: "vektor-postasinin-iki-izi",
    lessonId: "vektorler",
    title: "Vektör Postasının İki İzi",
    place: "Fizik Atölyesi yönlü teslimat masası",
    hook: "Vektörlerin yatay ve düşey katkılarını işaretleriyle ayrı topla.",
    scene: [
      { speaker: "Postacı", text: "A doğrultusunda biraz gittim, B de uzun. Paketleri iki uzunluğu yan yana sayarak taşıdım." },
      { speaker: "Aion", text: "İkinci ok birincinin ucuna taşınınca bazı yönler birbirinden eksilebilir." },
    ],
    method: "Bileşke, vektörlerin yönlü toplamıdır. Koordinatları aynı eksen takımında yaz. x bileşenlerini kendi aralarında, y bileşenlerini kendi aralarında topla. Okun yerini değiştirmek yönünü ve büyüklüğünü değiştirmiyorsa aynı vektörü temsil eder.",
    activity: { figureTitle: "Toplamı uçlarla ve sayılarla kur", instructions: "Uç uca yerleştirmeyi ve bileşen toplamını karşılaştır. İki yöntemde hangi uç noktanın aynı çıktığını göster." },
    example: { question: "(2; −3) + (4; 1) nedir?", steps: ["x için 2 + 4 = 6.", "y için −3 + 1 = −2. Sonuç (6; −2)."] },
    challenge: {
      title: "İkinci Teslimat Oku",
      question: "Şekildeki A + B bileşkesinin bileşenleri nelerdir?",
      figure: vectorDiagram,
      answers: [
        { label: "(−2; 2)", correct: true, feedback: "x: 3 − 5 = −2. y: −2 + 4 = 2." },
        { label: "(8; 6)", feedback: "Büyüklükleri aynı yöne saydın. İki eksende de karşıt yön bileşenleri var." },
        { label: "(2; −2)", feedback: "Bu doğru bileşkenin tersidir. Yatayda sola, düşeyde yukarı katkı baskın." },
      ],
    },
    ending: "Postacı her okun yönünü kargo fişine ayrı bastı.",
  },
  {
    id: "hareketli-peronun-sifir-kamerasi",
    lessonId: "bagil-hareket",
    title: "Hareketli Peronun Sıfır Kamerası",
    place: "Fizik Atölyesi hareketli peron",
    hook: "Ölçülen hızı, hangi gözlemcinin ölçtüğüne göre hesapla.",
    scene: [
      { speaker: "Kameracı", text: "Tren önümde usulca geriye gitti. Yerdeki tabelaya göre de geriye gitmiş olmalı." },
      { speaker: "Aion", text: "İkiniz de ileri gidiyor olabilirsiniz. Kameranın hızını hesaba kat." },
    ],
    method: "A'nın B'ye göre hızı vₐ − vᵦ’dir. Önce iki hızı aynı referansa ve aynı yön tercihine göre yaz. Negatif bağıl hız yer referansında mutlaka negatif hareket anlamına gelmez.",
    activity: { figureTitle: "Gözlenen eksi gözlemci", instructions: "Gözlemciyi değiştir. Aynı cismin bağıl hızının nasıl farklılaştığını, yer hızını değiştirmeden izle." },
    example: { question: "İki araç doğuya 20 ve 14 m/s gidiyor. İlk aracın ikinciye göre hızı nedir?", steps: ["Doğu pozitif. 20 − 14 = 6.", "İlk araç ikinciye göre doğuya 6 m/s gider."] },
    challenge: {
      title: "İkinci Kamera Ölçümü",
      question: "A doğuya 6 m/s, B doğuya 10 m/s gidiyor. A'nın B'ye göre hızı nedir?",
      answers: [
        { label: "Doğuya 4 m/s", feedback: "B'nin A'ya göre hızı doğuya 4 olur. Soruda gözlenen A." },
        { label: "Batıya 4 m/s", correct: true, feedback: "Doğu pozitifken vₐ − vᵦ = 6 − 10 = −4 m/s." },
        { label: "Doğuya 16 m/s", feedback: "Hızları topladın. Gözlemcinin aynı referanstaki hızı çıkarılır." },
      ],
    },
    ending: "Kameracı raporda her hızın yanına kimin ölçtüğünü yazdı.",
  },
  {
    id: "nehir-biletinin-iki-rotasi",
    lessonId: "nehir-problemleri",
    title: "Nehir Biletinin İki Rotası",
    place: "Fizik Atölyesi deney kanalı",
    hook: "Karşı kıyıya varma süresini kıyıya dik hız bileşeninden bul.",
    scene: [
      { speaker: "Kayıtçı", text: "Akıntı tekneyi hızlandırdı. Karşı kıyıya her zaman daha erken varmayı bekliyorum." },
      { speaker: "Aion", text: "Akıntı kıyı boyunca akıyor. Karşı kıyıya doğru olan bileşen değişti mi?" },
    ],
    method: "Teknenin yere göre hızı, suya göre hızı ile akıntının vektörel toplamıdır. Akıntı kıyıya paralelse geçiş süresini dik bileşen belirler. Sürüklenme kıyıya paralel hız bileşeninin bu süreyle çarpımıdır.",
    activity: { figureTitle: "Sürüklenme ve alınan yollar", instructions: "Geçiş ile akıntıya paralel yer değiştirmeyi çizimde ayrı izle. Sürenin hangi hız bileşeniyle hesaplandığını oku." },
    example: { question: "Kanal 18 m geniş. Yüzücü suya göre dik yönde 3 m/s, akıntı doğuya 1 m/s. Süre ve sürüklenme nedir?", steps: ["Geçiş 18/3 = 6 s.", "Doğuya sürüklenme 1·6 = 6 m."] },
    challenge: {
      title: "İkinci Kanal Bileti",
      question: "24 m genişlikte kanalda tekne suya göre kıyıya dik 4 m/s gidiyor. Akıntı doğuya 2 m/s. Karşıya varış ve sürüklenme nedir?",
      answers: [
        { label: "4 s ve doğuya 8 m", feedback: "Yatay akıntı hızını dik geçiş hızına ekledin." },
        { label: "6 s ve doğuya 12 m", correct: true, feedback: "Süre 24/4 = 6 s, paralel sürüklenme 2·6 = 12 m." },
        { label: "12 s ve doğuya 24 m", feedback: "2 m/s genişliğe dik bileşen değil, akıntı hızıdır." },
      ],
    },
    ending: "Kayıtçı iki rota için aynı saati, farklı yönleri yazdı.",
  },
  {
    id: "makara-bekcisinin-tek-denklemi",
    lessonId: "ayt-newton-hareket-yasalari",
    title: "Makara Bekçisinin Tek Denklemi",
    place: "Fizik Atölyesi sürtünmesiz masa",
    hook: "Bağlı cisimler aynı büyüklükte ivmelenirken her cisme etki eden kuvvetleri ayrı yaz.",
    scene: [
      { speaker: "Bekçi", text: "Asılı kütlenin ağırlığını gördüm. O zaman ip gerilmesi her an aynı değerdedir." },
      { speaker: "Aion", text: "Yük düşerken hızlanıyorsa net kuvvet sıfır olamaz. Asılı cisim için kuvvetleri ayrı yaz." },
    ],
    method: "Sürtünmesiz yatay masadaki m₁ ile ideal ip ve makaraya bağlı asılı m₂ aynı büyüklükte ivmelenir. m₂g − T = m₂a ve T = m₁a. İki denklemi birleştirince a = m₂g/(m₁ + m₂) olur. Modelin ideal varsayımları belirtilmelidir.",
    activity: { figureTitle: "Sabit ideal makara: gerilmeyi alt cisimden doğrula", instructions: "Masa ve asılı cisim denklemlerini karşılaştır. İp gerilmesinin toplam sistem hesabında nasıl elendiğini izle." },
    example: { question: "m₁ = 3 kg, m₂ = 2 kg ve g = 10 m/s² iken ivme nedir?", steps: ["Sistemi hareket ettiren yük 2·10 = 20 N.", "Toplam kütle 5 kg. İvme 20/5 = 4 m/s²."] },
    challenge: {
      title: "İkinci İp Fişi",
      question: "Şekildeki 4 kg ve 1 kg blokların bağlı olduğu ideal ipin gerilmesi kaç N? g = 10 m/s².",
      figure: pulleyDiagram,
      answers: [
        { label: "10 N", feedback: "Asılı kütle hızlandığı için gerilme ağırlığına eşit olmaz." },
        { label: "2 N", feedback: "2 sayısı ivmenin değeri. Gerilme için masadaki 4 kg ile çarp." },
        { label: "8 N", correct: true, feedback: "İvme 10/(4 + 1) = 2 m/s². Masadaki cisim için T = 4·2 = 8 N." },
      ],
    },
    ending: "Bekçi toplam sistem fişine bir, her cisme ayrı iki denklem yazdı.",
  },
  {
    id: "yon-defterinin-kare-muhru",
    lessonId: "bir-boyutta-sabit-ivmeli-hareket",
    title: "Yön Defterinin Kare Mührü",
    place: "Fizik Atölyesi doğrusal ray",
    hook: "Bir büyüklük karesinden yönü okumak için zaman veya hareket koşulunu da denetle.",
    scene: [
      { speaker: "Raycı", text: "Kareyi gördüm, kökü aldım. İşareti de her zaman artıya bastım." },
      { speaker: "Aion", text: "Aynı kare iki işaretten çıkabilir. Hangi anda ve hangi yönde gidiyorsun?" },
    ],
    method: "Sabit ivmede v² = v₀² + 2aΔx bağıntısı süratin karesini verir, yönü tek başına belirlemez. Yönü gerekirse v = v₀ + at ve zamana ait bilgilerle kontrol et. Hız ve ivme aynı eksene göre işaretlenir.",
    activity: { figureTitle: "Zamansız bağıntı yön bilgisini kareler", instructions: "Hız işaretlerini ve kareli değerleri karşılaştır. Aynı süratin farklı yönlerde gerçekleşebildiği zamanı bul." },
    example: { question: "v₀ = 6 m/s, a = −2 m/s². t = 4 s için hız nedir?", steps: ["v = 6 − 2·4 = −2 m/s.", "Hareket seçilen pozitif yönün tersine." ] },
    challenge: {
      title: "İkinci Yön Mührü",
      question: "v₀ = 4 m/s, a = −2 m/s². t = 5 s sonunda hız nedir?",
      answers: [
        { label: "−6 m/s", correct: true, feedback: "v = 4 − 2·5 = −6 m/s. Negatif işaret yönü bildirir." },
        { label: "6 m/s", feedback: "Bu sürat büyüklüğüdür. Soru yönlü hızı istiyor." },
        { label: "−10 m/s", feedback: "−10 hız değişimi. Başlangıç hızını ekle." },
      ],
    },
    ending: "Raycı kare mühürle yön etiketini birbirine karıştırmadı.",
  },
  {
    id: "hiz-grafiginin-geri-bileti",
    lessonId: "sabit-ivmeli-hareket-grafikleri",
    title: "Hız Grafiğinin Geri Bileti",
    place: "Fizik Atölyesi kayıt ekranı",
    hook: "İşaretli alanı okuyup toplam yol ile yer değiştirmeyi ayır.",
    scene: [
      { speaker: "Kayıtçı", text: "Çizginin altındaki alanın eksi olmasına itirazım var. Alanların hepsi pozitif!" },
      { speaker: "Aion", text: "Geometrik alan pozitif. Hızın alanını yer değiştirmeye çevirirken yön işaretini de taşı." },
    ],
    method: "Hız–zaman grafiğinde işaretli alan yer değiştirmeyi verir. Eksenin üstü pozitif, altı negatiftir. Alınan yol için iki yönün büyüklükleri toplanır. Bunun birimi (m/s)·s = m’dir.",
    activity: { figureTitle: "Hız grafiğinin altında kalan alan işaretlidir", instructions: "Eksen üstü ve altı parçaları ayır. Yer değiştirme hesabında hangi büyüklüğün çıkarıldığını göster." },
    example: { question: "Pozitif alan 7 m, negatif bölgenin mutlak alanı 3 m. Yer değiştirme nedir?", steps: ["İleri yön +7, geri yön −3 m katkı verir.", "Net 7 − 3 = 4 m." ] },
    challenge: {
      title: "İkinci Hız Kaydı",
      question: "Grafikteki iki aralık için net yer değiştirme kaç metredir?",
      figure: motionGraph,
      answers: [
        { label: "−6 m", correct: true, feedback: "0–4 saniyedeki +3 ve −3 m üçgenler birbirini götürür. Son iki saniye −3·2 = −6 m." },
        { label: "12 m", feedback: "12 m alınan yoldur. Geri yönün işaretini net hesapta koru." },
        { label: "0 m", feedback: "İlk 4 saniyenin toplamı sıfır. Son iki saniyenin geri hareketi eksik." },
      ],
    },
    ending: "Kayıtçı alanı aynı okudu, iki farklı sonuç için işaretleri ayrı kullandı.",
  },
] satisfies AcademyEpisode[];
