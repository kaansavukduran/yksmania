import { integralZeroCountTitle } from "./integralZeroCount";
import type { AcademyEpisode } from "./academyEpisodes";

import { seg, txt, vec, v, type FigureDef } from "./sectionFigures/figureKit";

const speed = (time: number) => time - 1;
const motion: FigureDef = {
  caption: "Vagonun hız–zaman grafiği. Hız birimi m/s, süre birimi s.",
  alt: "Hız doğrusu (0; −1) noktasından başlayıp (1; 0) ve (3; 2) noktalarından geçiyor.",
  draw: () => ({
    els: [
      vec(v(-0.08, 0), v(3.65, 0)),
      vec(v(0, -1.45), v(0, 2.6)),
      seg(v(0, speed(0)), v(3, speed(3)), { tone: "b", bold: true }),
      seg(v(3, 0), v(3, speed(3)), { dash: true, thin: true }),
      ...[1, 3].map((t) => txt(v(t, 0), String(t), "s")),
      ...[-1, 2].map((value) => txt(v(0, value), String(value).replace("-", "−"), "w")),
      txt(v(3.65, 0), "t (s)", "n"),
      txt(v(0, 2.6), "v (m/s)", "e"),
    ],
  }),
};

export const academyAytIntegral = [
  {
    id: "integral-ailesinin-asma-kilidi",
    lessonId: "ayt-belirsiz-integral",
    title: "İntegral Ailesinin Asma Kilidi",
    place: "Sembol Laboratuvarı yükseklik arşivi",
    hook: "Aynı türeve sahip eğrilerden verilen noktadan geçenini seç.",
    scene: [
      { speaker: "Arşivci", text: "İki eğrinin eğimi aynı. Üst raftakini fotokopi diye sildim." },
      { speaker: "Aion", text: "Dikey uzaklık eğimi değiştirmez. Hangi eğri verilen noktadan geçiyor?" },
    ],
    method: "Bir aralık üzerinde F′ = f ise belirsiz integral F(x) + C ailesidir. C’nin türevi sıfırdır, bu yüzden bütün üyeler aynı türevi verir. Başlangıç değeri gibi ek bir koşul C’yi belirler.",
    activity: { figureTitle: "Tek bir eğri yerine bir aile bulunur", instructions: "C sürgüsünü değiştir. Eğrinin yüksekliğinin değiştiğini ve aynı x’teki eğimin korunduğunu izle." },
    example: { question: "F′(x) = 2x ve F(1) = 4 ise F(x) nedir?", steps: ["F(x) = x² + C.", "F(1) = 1 + C = 4 olduğundan C = 3." ] },
    challenge: {
      title: "İkinci Eğri Kilidi",
      question: "F′(x) = 3x² ve F(2) = 10 ise F(x) hangisidir?",
      answers: [
        { label: "x³ + 2", correct: true, feedback: "F(x) = x³ + C. F(2) = 8 + C = 10 olduğundan C = 2." },
        { label: "x³", feedback: "Türevi uygun. Ancak x = 2 için 8 verir, başlangıç koşulunu karşılamaz." },
        { label: "3x³ + 2", feedback: "Türev 9x² olur. x³’ün türevi zaten 3x²’dir." },
      ],
    },
    ending: "Arşivci eğrinin rafını verilen noktayla belirledi.",
  },
  {
    id: "geri-giden-vagonun-birikim-fisi",
    lessonId: "ayt-belirli-integral",
    title: "Geri Giden Vagonun Birikim Fişi",
    place: "Sembol Laboratuvarı hareket hattı",
    hook: "Hız grafiğinin eksen altı parçasını yer değiştirme ve toplam yol için farklı kullan.",
    scene: [
      { speaker: "Vagon", text: "İleri gittim, sonra geri geldim. İstasyondaki yeni konumumu da kilometre sayacıyla buldum." },
      { speaker: "Aion", text: "Sayacın her hareketi toplar. Konum hesabı geri gidişi hangi işaretle sayar?" },
    ],
    method: "Hızın zamana göre belirli integrali yer değiştirmedir. Pozitif hızın alanı eklenir, negatif hızın mutlak alanı çıkarılır. Toplam yol, hızın mutlak değerinin integralidir. Yön değişiminde aralık hızı sıfır yapan noktalardan ayrılır.",
    activity: { figureTitle: "Hızdan yer değiştirme ile yolu ayır", instructions: "Süreyi hızın sıfır olduğu anın ötesine taşı. Yolun artmaya devam etmesiyle yer değiştirmenin azalmasını karşılaştır." },
    relatedActivity: { figureTitle: integralZeroCountTitle, instructions: "Vagonun başlangıç değerini değiştir. İşaretli alanlar aynı kalırken biriken değerin sıfıra ulaştığı noktaları izle." },
    example: { question: "Vagon önce 5 m ileri, sonra 2 m geri gidiyor. Yer değiştirme ve toplam yol nedir?", steps: ["İleri pozitif seçilirse yer değiştirme 5 − 2 = 3 m.", "Yol iki hareketin büyüklüğüdür, 5 + 2 = 7 m."] },
    challenge: {
      title: "İkinci Vagon Fişi",
      question: "Grafikte v(t) = t − 1 m/s ve 0 ≤ t ≤ 3 s. İleri yön pozitifse yer değiştirme ve toplam yol sırasıyla nedir?",
      figure: motion,
      answers: [
        { label: "2,5 m ve 1,5 m", feedback: "Bu iki sonucu ters yazdın. Toplam yol, yer değiştirme büyüklüğünden küçük olamaz." },
        { label: "1,5 m ve 2,5 m", correct: true, feedback: "0–1 s üçgeni 0,5 m geri, 1–3 s üçgeni 2 m ileri. Fark 1,5 m, büyüklüklerin toplamı 2,5 m." },
        { label: "2 m ve 2 m", feedback: "Yalnız pozitif hız bölgesi sayılmış. Başlangıçtaki geri hareketi ekle." },
      ],
    },
    ending: "Vagon konum fişiyle yol sayacını ayrı sakladı.",
  },
  {
    id: "dikdortgen-iscisinin-sol-ucu",
    lessonId: "ayt-alan-riemann",
    title: "Dikdörtgen İşçisinin Sol Ucu",
    place: "Sembol Laboratuvarı alan atölyesi",
    hook: "Riemann toplamında genişlik ile örnek noktadan okunan yüksekliği ayır.",
    scene: [
      { speaker: "İşçi", text: "Her şeritte sağa doğru daha yüksek yer var. Sol toplam için de en yüksek yerden kestim." },
      { speaker: "Aion", text: "Sol uç kuralını uyguluyorsan yüksekliği şeridin solundaki x’ten oku." },
    ],
    method: "Riemann toplamında her alt aralık için genişlik ile o aralıkta seçilen noktadaki fonksiyon değeri çarpılır. Sol, sağ ve orta nokta farklı örnek seçimleridir. Artan ve pozitif bir fonksiyonda eşit genişlikli sol uç toplamı alanın altında kalır.",
    activity: { figureTitle: "Sol, sağ ve orta örnek farklı seçimlerdir", instructions: "Aynı dört şeritte örnek seçimini değiştir. Genişliği koruyup yüksekliklerin nasıl değiştiğini izle." },
    example: { question: "f(x) = x + 1 için [0, 2] iki eşit parçaya bölünüyor. Sol uç toplamı nedir?", steps: ["Genişlik 1, sol uçlar 0 ve 1.", "Yükseklikler 1 ve 2. Toplam 1·1 + 1·2 = 3."] },
    challenge: {
      title: "İkinci Alan Tezgâhı",
      question: "f(x) = x + 2 için [0, 6] üç eşit alt aralığa bölünüyor. Sol uç Riemann toplamı kaçtır?",
      answers: [
        { label: "12", feedback: "Bu 2, 4 ve 6 yüksekliklerinin toplamıdır. Genişlik 2 ile çarpmalısın." },
        { label: "36", feedback: "Bunlar sağ uçların yüksekliklerinden çıkar. Soru sol uçları istiyor." },
        { label: "24", correct: true, feedback: "Genişlik 2, sol uçlar 0, 2, 4. Toplam 2(2 + 4 + 6) = 24." },
      ],
    },
    ending: "İşçi her şeride önce genişliğini, sonra ölçtüğü ucu yazdı.",
  },
] satisfies AcademyEpisode[];
