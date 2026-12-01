import type { AcademyEpisode } from "./academyEpisodes";
import { ball, poly, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

const trolley: FigureDef = {
  caption: "Oklar aynı cismin üstündeki yatay kuvvetleri gösteriyor.",
  alt: "Üç kilogramlık araba. Sağa doğru on sekiz newton, sola doğru altı newton kuvvet uygulanıyor.",
  maxHeight: 235,
  draw: () => ({
    els: [
      poly([v(-1, 0), v(1, 0), v(1, 1.1), v(-1, 1.1)], { tone: "b", fill: "b" }),
      txt(v(0, 0.53), "3 kg", "c", { bold: true }),
      vec(v(1, 0.5), v(4.6, 0.5), { tone: "a", bold: true }),
      vec(v(-1, 0.5), v(-2.2, 0.5), { tone: "c", bold: true }),
      txt(v(2.8, 0.78), "18 N", "n", { bold: true }),
      txt(v(-1.6, 0.78), "6 N", "n", { bold: true }),
    ],
  }),
};

const speedGraph: FigureDef = {
  caption: "Doğru parçası dört saniyelik hız kaydını gösteriyor.",
  alt: "Yatay zaman ekseni saniye, düşey hız ekseni metre bölü saniye. Başlangıçta hız iki, dört saniyede on dört.",
  maxHeight: 270,
  draw: () => {
    const start = v(0, 0.5);
    const end = v(4, 3.5);
    return { els: [
      vec(v(0, 0), v(5, 0), { tone: "ink" }),
      vec(v(0, 0), v(0, 4.4), { tone: "ink" }),
      seg(v(4, 0), end, { tone: "muted", dash: true }),
      seg(v(0, 3.5), end, { tone: "muted", dash: true }),
      seg(start, end, { tone: "b", bold: true }),
      ball(start, 0.065, "b"),
      ball(end, 0.065, "b"),
      txt(v(0, 0), "0", "sw"),
      txt(start, "2", "w"),
      txt(v(0, 3.5), "14", "w"),
      txt(v(4, 0), "4", "s"),
      txt(v(5, 0), "Zaman (s)", "s"),
      txt(v(0, 4.4), "Hız (m/s)", "w"),
    ] };
  },
};

export const academyTytPhysicsStart = [
  {
    id: "fizik-kayar-cetvel",
    lessonId: "fizik-bilimine-giris",
    title: "Sıfırı Kayıp Cetvel",
    place: "Fizik Garajı ölçüm masası",
    hook: "Cetvel sıfırdan başlamadığında iki uç arasındaki farkı ölç.",
    scene: [
      { speaker: "Cetvelci", text: "Cetvelin ucu kırık. Kalemi üçten koydum, on birde bitiyor. Boyu on bir santimetre." },
      { speaker: "Aion", text: "Okuduğun on bir, cetveldeki konum. Kalem yalnız üçle on bir arasını kaplıyor." },
    ],
    method: "Uzunluk, aynı ölçek üzerindeki iki uç konumunun farkıdır. İlk uç sıfıra denk gelmiyorsa başlangıç değerini son değerden çıkar. Aynı sabit sıfır kayması iki okumada da varsa farkta iptal olur.",
    activity: { figureTitle: "Kalibrasyon ve sıfır sapması", instructions: "Başlangıç ve bitiş okumalarını ayrı ayrı bul. Sıfır kaymasını değiştirince farkı hesapla." },
    example: { question: "Kalemin uçları 3 cm ve 11 cm işaretlerinde. Uzunluğu kaç cm?", steps: ["Başlangıç 3 cm. Bitiş 11 cm.", "Uzunluk 11 − 3 = 8 cm."] },
    challenge: {
      title: "Kırık Cetvel",
      question: "Aynı cetvelde bir kalemin uçları 6,4 ve 14,9 cm. Kalemin boyu kaç cm?",
      answers: [
        { label: "14,9", feedback: "Bu bitiş konumu. Başlangıç konumu 6,4 cm’yi çıkar." },
        { label: "8,5", correct: true, feedback: "14,9 − 6,4 = 8,5 cm. İki uç arasındaki uzaklığı buldun." },
        { label: "21,3", feedback: "Uçları toplamak aradaki mesafeyi vermez. Bitişten başlangıcı çıkar." },
      ],
    },
    ending: "Cetvelci her uzunluk fişine iki uç okumasını da yazdı.",
  },
  {
    id: "dev-karincanin-ozkutlesi",
    lessonId: "madde-ozkutle",
    title: "Dev Karıncanın Özkütle Krizi",
    place: "Fizik Garajı tartı atölyesi",
    hook: "Malzeme miktarı değişirken kütle ve hacmin oranını karşılaştır.",
    scene: [
      { speaker: "Karınca", text: "Aynı hamurdan iki kat aldım. Şimdi daha ağır, demek ki özkütlesi de daha fazla." },
      { speaker: "Aion", text: "Hacmi de iki katına çıktı. Malzemenin özkütlesi, ikisinin oranı." },
    ],
    method: "Özkütle ρ = m/V. Aynı tür homojen madde ve aynı sıcaklıkta örnek miktarı artarken kütle ve hacim aynı oranda artar. Gram ve santimetreküp kullanırsan sonuç g/cm³ olur.",
    activity: { figureTitle: "Özkütle oranı neden miktara bağlı değildir?", instructions: "Madde miktarını değiştir. Grafikte kütle ve hacim değişirken eğimin aynı madde için sabit kaldığını denetle." },
    example: { question: "45 g kütle ve 15 cm³ hacim. Özkütle nedir?", steps: ["Kütleyi hacme böl. 45 ÷ 15 = 3.", "Birim g/cm³. Dolayısıyla 3 g/cm³."] },
    challenge: {
      title: "İki Örnek",
      question: "A örneği 48 g ve 12 cm³. B örneği 54 g ve 18 cm³. Hangisinin özkütlesi daha büyük?",
      answers: [
        { label: "B", feedback: "B daha ağır ama hacmi de daha büyük. Kütleleri tek başına karşılaştırma." },
        { label: "Eşit", feedback: "48/12 ve 54/18 değerlerini ayrı hesapla. Birincisi 4, ikincisi 3." },
        { label: "A", correct: true, feedback: "A için 4 g/cm³, B için 3 g/cm³. A daha yoğundur." },
      ],
    },
    ending: "Karınca en ağır parçayla en yoğun parçayı iki ayrı raf etiketiyle ayırdı.",
  },
  {
    id: "koridor-sorfunun-hizi",
    lessonId: "dogrusal-hareket",
    title: "Koridor Sörfünün Hız Kaydı",
    place: "Fizik Garajı duruş pisti",
    hook: "Hızın zamanla ne kadar değiştiğini grafikten çıkar.",
    scopeNote: "Ek pratik. Bu hikâyedeki sayısal ivme hesabı, 2026 TTKB’nin 9.3.1.5 maddesindeki grafik yorumunu tamamlar.",
    scene: [
      { speaker: "Sörfçü", text: "Çizgi sağa doğru gidiyor. Grafiğin yüksekliği ivme herhâlde." },
      { speaker: "Aion", text: "Düşey eksen hızı veriyor. İvme için iki hız arasındaki farkı geçen süreye böl." },
    ],
    method: "Hız–zaman grafiğinde yükselme Δv, yatay aralık Δt’dir. Ortalama ivme Δv/Δt. Grafik doğruysa bu eğim her aralıkta aynıdır. (m/s) ÷ s = m/s².",
    activity: { figureTitle: "Grafik okurken önce eksenlere bak", instructions: "Zamanı değiştir. İlk iki adımda konum ve hızı, son iki adımda hız ve ivmeyi oku. Düşey eksenin birimini kontrol et." },
    example: { question: "Hız 3 saniyede 5 m/s’den 11 m/s’ye çıkıyor. Ortalama ivme?", steps: ["Hız değişimi 11 − 5 = 6 m/s.", "İvme 6 ÷ 3 = 2 m/s²."] },
    challenge: {
      title: "Dört Saniyelik Deneme",
      question: "Grafikteki hareketin ivmesi kaç m/s²?",
      figure: speedGraph,
      answers: [
        { label: "14", feedback: "14 m/s son hız. İvme, hızın bir saniyedeki değişimi." },
        { label: "3", correct: true, feedback: "Δv = 14 − 2 = 12 m/s. Süre 4 s. İvme 12/4 = 3 m/s²." },
        { label: "3,5", feedback: "Son hızı zamana bölmeden önce 2 m/s başlangıç hızını çıkar." },
      ],
    },
    ending: "Sörfçü hızla ivmeyi ayrı eksen ve birimlerle çizdi.",
  },
  {
    id: "iki-ekibin-arabasi",
    lessonId: "newton",
    title: "İki Ekibin Çekiş Arabası",
    place: "Fizik Garajı yatay test hattı",
    hook: "Aynı araca uygulanan iki okun net yönünü bul.",
    scene: [
      { speaker: "Koç", text: "İki ekip de çektiği için kuvvet sayılarını topladım." },
      { speaker: "Aion", text: "Oklar zıt yönlerde. Yönlerden birini pozitif seçip her sayıyı kendi işaretiyle yaz." },
    ],
    method: "İvmeyi cismin üzerindeki net kuvvet belirler. Sağı pozitif seçersen sağa kuvvet pozitif, sola kuvvet negatiftir. a = Fnet/m. Pozitif sonuç sağa, negatif sonuç sola ivme verir.",
    activity: { figureTitle: "İkinci yasa: önce yönlü toplamı bul", instructions: "Kuvvet oklarını değiştir. Aynı büyüklükte zıt oklar için net kuvveti ve ivmeyi kontrol et." },
    example: { question: "2 kg cisme sağa 10 N, sola 4 N etki ediyor. İvme nedir?", steps: ["Sağ pozitifken Fnet = 10 − 4 = 6 N.", "a = 6/2 = 3 m/s², sağa."] },
    challenge: {
      title: "Arabanın İvmesi",
      question: "Şekildeki arabanın yatay ivmesinin yönü ve büyüklüğü nedir?",
      figure: trolley,
      answers: [
        { label: "Sağa 8 m/s²", feedback: "Oklar zıt yönlü. 18 ile 6’nın büyüklüklerini toplama." },
        { label: "Sola 4 m/s²", feedback: "Büyüklük doğru. Sağa doğru kuvvet daha büyük." },
        { label: "Sağa 4 m/s²", correct: true, feedback: "Net 18 − 6 = 12 N sağa. 12 ÷ 3 = 4 m/s² sağa." },
      ],
    },
    ending: "Koç tabelayı kuvvet, kütle ve ivme için üçe böldü. Yön okunu sonuçta da tuttu.",
  },
  {
    id: "havada-tutulan-canta",
    lessonId: "enerji-ve-hareket",
    title: "Çanta Taşıyan Kaykaycı",
    place: "Fizik Garajı yatay parkur",
    hook: "İşi, kuvvetin hareket yönündeki bileşeniyle hesapla.",
    scene: [
      { speaker: "Kaykaycı", text: "Çantayı düz yolda taşırken kolum yoruldu. Yukarı kuvvet kesin pozitif iş yaptı." },
      { speaker: "Aion", text: "Kolun kuvveti yukarı, çantanın yer değiştirmesi yatay. Kuvvetin hareket boyunca bileşeni var mı?" },
    ],
    method: "Sabit kuvvetin işi W = Fd cosθ. θ, kuvvetle yer değiştirme arasındaki açıdır. Aynı yön pozitif, zıt yön negatif iş verir. Dik kuvvetin hareket yönünde bileşeni sıfırdır ve işi sıfırdır.",
    activity: { figureTitle: "Yorulmak ile fiziksel iş aynı değildir", instructions: "Kuvvet açısını 0°, 90° ve 180° yap. İşi ve kuvvetin yatay bileşenini birlikte karşılaştır." },
    example: { question: "8 N kuvvet, cismi kuvvet yönünde 3 m götürüyor. Kuvvetin işi?", steps: ["Açı 0°, cos 0° = 1.", "W = 8 × 3 × 1 = 24 J."] },
    challenge: {
      title: "Dik Çekiş",
      question: "Çanta sabit yükseklikte yatay 5 m taşınıyor. Çantaya yukarı doğru 12 N tutma kuvveti uygulanıyor. Bu kuvvetin yaptığı iş kaç joule?",
      answers: [
        { label: "60", feedback: "Bu ancak kuvvet yer değiştirmeyle aynı yöndeyse doğru. Burada iki yön dik." },
        { label: "0", correct: true, feedback: "Kuvvet ile yer değiştirme arasındaki açı 90°. cos 90° = 0 olduğundan bu kuvvetin işi sıfır." },
        { label: "−60", feedback: "Negatif iş için kuvvetin harekete ters bir bileşeni gerekir. Düşey kuvvetin yatay bileşeni sıfır." },
      ],
    },
    ending: "Kaykaycı yorgunlukla çantaya uygulanan kuvvetin işini iki ayrı not olarak kaydetti.",
  },
] satisfies AcademyEpisode[];
