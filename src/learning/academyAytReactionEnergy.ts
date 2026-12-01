import type { AcademyEpisode } from "./academyEpisodes";
import { formationEnergyTitle } from "./formationEnergy";

import { seg, txt, vec, v, type FigureDef } from "./sectionFigures/figureKit";

const energyLevels = [
  { label: "Girenler", energy: 110, x: 0.7, tone: "b" },
  { label: "Ürünler", energy: 150, x: 3.4, tone: "a" },
] as const;

const enthalpyLevels: FigureDef = {
  caption: "Girenlerin ve ürünlerin aynı ölçekteki entalpi düzeyleri.",
  alt: energyLevels.map(({ label, energy }) => `${label} ${energy} kJ`).join(", ") + ".",
  draw: () => ({
    els: [
      vec(v(0, 0), v(0, 3.55)),
      txt(v(0, 3.55), "Entalpi (kJ)", "e"),
      ...energyLevels.flatMap(({ label, energy, x, tone }) => {
        const y = energy / 50;
        return [
          seg(v(0, y), v(x, y), { dash: true, thin: true }),
          txt(v(0, y), String(energy), "w"),
          seg(v(x, y), v(x + 1.65, y), { tone, bold: true }),
          txt(v(x + 0.825, y), label, "s"),
        ];
      }),
    ],
  }),
};

export const academyAytReactionEnergy = [
  {
    id: "entalpi-asansorunun-alt-kati",
    lessonId: "ayt-tepkimelerde-enerji",
    title: "Entalpi Asansörünün Alt Katı",
    place: "Kimya Atölyesi enerji ekranı",
    hook: "Ürünlerin ve girenlerin entalpilerini doğru sırayla çıkar.",
    scene: [
      { speaker: "Asansörcü", text: "Ürünler aşağı indi. Asansör okunda enerji her zaman pozitif diye bir düğme var." },
      { speaker: "Aion", text: "Son kattaki değer başlangıçtan küçük. Farkın işaretini yaz." },
    ],
    method: "Tepkime entalpisi ürünlerin entalpisi eksi girenlerin entalpisidir. Sabit basınçta ekzotermik süreç çevreye ısı verir ve ΔH negatiftir. Endotermik süreç çevreden ısı alır ve ΔH pozitiftir.",
    activity: { figureTitle: "Ekzotermik ve endotermik hangi tarafa göre?", instructions: "Giren ve ürün seviyelerini karşılaştır. Son eksi ilk işleminin işaretini her iki eğri için kontrol et." },
    example: { question: "Girenler 90 kJ, ürünler 65 kJ seviyesinde. ΔH nedir?", steps: ["Ürünlerden girenleri çıkar.", "65 − 90 = −25 kJ. Model ekzotermik." ] },
    challenge: {
      title: "İkinci Asansör Fişi",
      question: "Verilen iki entalpi düzeyine göre tepkime entalpisi ve ısı akışının yönü nedir?",
      figure: enthalpyLevels,
      answers: [
        { label: "+40 kJ, sistem çevreden ısı alır.", correct: true, feedback: "Ürünler daha yüksek seviyede. 150 − 110 = +40 kJ." },
        { label: "−40 kJ, sistem çevreye ısı verir.", feedback: "Girenlerden ürünleri çıkarmışsın. Son eksi ilk +40 kJ." },
        { label: "+260 kJ, sistem çevreden ısı alır.", feedback: "İki seviyeyi toplamak yerine ürünlerin seviyesinden girenleri çıkar." },
      ],
    },
    ending: "Asansörcü ok etiketine son eksi ilk işlemini yazdı.",
  },
  {
    id: "hess-haritasinin-ters-otobusu",
    lessonId: "ayt-entalpi-bag-hess",
    title: "Hess Haritasının Ters Otobüsü",
    place: "Kimya Atölyesi enerji rotaları",
    hook: "Bir tepkimeyi ters çevirince entalpi işaretini ve denklemin yönünü birlikte değiştir.",
    scene: [
      { speaker: "Şoför", text: "B’den C’ye dönüyorum. Önceki gidiş fişindeki eksi işaretini aynen bıraktım." },
      { speaker: "Aion", text: "Ters rotada başlangıç ve son değişir. Farkın işaretini yeniden kur." },
    ],
    method: "Hess yasasında tepkime entalpisi başlangıç ve son hâllere bağlıdır. Basamakları toplayarak hedef denklemi elde edebilirsin. Bir denklemi ters çevirirsen ΔH işaret değiştirir. Katsayılar ölçeklendiğinde ΔH aynı oranda ölçeklenir.",
    activity: { figureTitle: "Hess: farklı yol, aynı başlangıç ve son", instructions: "Doğrudan yol ve basamaklı yolu karşılaştır. Başlangıç ve bitiş aynı olduğunda toplamın ne olduğunu oku." },
    relatedActivity: { figureTitle: formationEnergyTitle, instructions: "Su sıvıyken ve gazken ürün düzeyini karşılaştır. Okun uzunluğunun neden değiştiğini söyle." },
    example: { question: "A → B için +10 kJ ve B → C için −7 kJ veriliyor. A → C nedir?", steps: ["B ara hâli iki denklemde sadeleşir.", "ΔH = +10 − 7 = +3 kJ." ] },
    challenge: {
      title: "İkinci Ters Rota Fişi",
      question: "A → B için +40 kJ, C → B için −10 kJ. A → C rotasının entalpisi kaç kJ?",
      answers: [
        { label: "+50 kJ", correct: true, feedback: "C → B ters çevrilince B → C +10 kJ olur. 40 + 10 = 50." },
        { label: "+30 kJ", feedback: "İkinci denklem için verilen yönde −10 kullandın. Hedef B → C gerektiriyor." },
        { label: "−50 kJ", feedback: "Bu, hedef rotanın tersinin entalpisi olur." },
      ],
    },
    ending: "Şoför ters yola geçtiğinde enerji fişinin işaretini de çevirdi.",
  },
  {
    id: "hiz-tablosunun-kapali-sutunu",
    lessonId: "ayt-tepkime-hizi",
    title: "Hız Tablosunun Kapalı Sütunu",
    place: "Kimya Atölyesi kinetik ölçüm masası",
    hook: "Her karşılaştırmada yalnız bir derişimi değiştirerek deneyden hız derecesini çıkar.",
    scene: [
      { speaker: "Ölçümcü", text: "İki düğmeyi birden çevirdim. Hız artınca ilk düğmeye bütün payı verdim." },
      { speaker: "Aion", text: "Önce B’nin sabit kaldığı iki satırı bul. Sonra A sabitken diğerini ölç." },
    ],
    method: "Deneysel hız bağıntısı r = k[A]ᵐ[B]ⁿ olarak verilirse, üsleri bulmak için diğer derişim sabit tutulur. Bir derişim iki katına çıkarken hız dört katına çıkarsa üssü 2’dir. Hız değişmiyorsa bu veride ilgili üs 0’dır.",
    activity: { figureTitle: "Deney tablosundan üsleri bul", instructions: "Karşılaştırılan satırlarda hangi derişimin sabit tutulduğunu işaretle. Hız oranını derişim oranından ayrı oku." },
    example: { question: "B sabitken A iki katına çıkıyor ve hız ikiye katlanıyor. A derecesi kaçtır?", steps: ["Hız oranı 2, A derişimi oranı 2.", "2ᵐ = 2 olduğundan m = 1." ] },
    challenge: {
      title: "İkinci Başlangıç Hızı Deneyi",
      question: "Tablodaki ölçümlere ve r = k[A]ᵐ[B]ⁿ modeline göre m ve n sırasıyla nedir?",
      table: {
        caption: "Başlangıç derişimleri ve hız",
        columns: ["Deney", "[A] (mol/L)", "[B] (mol/L)", "Hız (mol/(L·s))"],
        rows: [
          ["D1", "0,10", "0,10", "0,02"],
          ["D2", "0,20", "0,10", "0,08"],
          ["D3", "0,20", "0,20", "0,08"],
        ],
      },
      answers: [
        { label: "2 ve 0", correct: true, feedback: "D1 → D2: A iki kat, hız dört kat. D2 → D3: B iki kat, hız aynı." },
        { label: "1 ve 1", feedback: "D1 → D2'de hız iki kat yerine dört katına çıkıyor. D2 → D3'te hız değişmiyor." },
        { label: "0 ve 2", feedback: "Etki sırasını ters çevirdin. A ilk, B ikinci karşılaştırmada değişiyor." },
      ],
    },
    ending: "Ölçümcü tabloya değişen derişimi ayrı işaretledi ve her karşılaştırmada tek düğme kullandı.",
  },
] satisfies AcademyEpisode[];
