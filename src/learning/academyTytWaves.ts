import type { AcademyEpisode } from "./academyEpisodes";
import { ball, poly, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

const twoPeaks: FigureDef = {
  caption: "İki işaret, yan yana gelen tepelere ait.",
  alt: "Dalga çiziminde yatay konum ekseni metre. Ardışık iki tepe x eşittir iki metre ve x eşittir altı metrede.",
  maxHeight: 250,
  draw: () => ({
    els: [
      vec(v(0, 0), v(9, 0), { tone: "muted" }),
      poly(Array.from({ length: 101 }, (_, i) => {
        const x = i * 0.08;
        return v(x, -Math.cos(Math.PI * x / 2));
      }), { tone: "b", open: true, bold: true }),
      ...[2, 6].flatMap((x) => [
        seg(v(x, 0), v(x, 1), { tone: "muted", dash: true }),
        ball(v(x, 1), 0.08, "a"),
        txt(v(x, 0), String(x), "s", { bold: true }),
      ]),
      txt(v(9, 0), "Konum (m)", "s"),
    ],
  }),
};

export const academyTytWaves = [
  {
    id: "tasirma-kabinin-bileti",
    lessonId: "sivilarin-kaldirma-kuvveti",
    title: "Taşırma Kabının Bileti",
    place: "Fizik Garajı denizaltı iskelesi",
    hook: "Cismin suya giren kısmıyla taşan suyu eşleştir.",
    scopeNote: "Ek pratik. Bu hikâyenin sayısal kuvvet hesabı, 2026 TTKB’nin nitel kaldırma kuvveti çalışmasını tamamlar.",
    scene: [
      { speaker: "Kaptan", text: "Teknenin tamamının hacmini kaldırma kuvvetine yazdım. Güverte su dışında ama sayı daha kolay." },
      { speaker: "Aion", text: "Su yalnız batan kısmın yerini boşaltıyor. O kadar suyun ağırlığını hesapla." },
    ],
    method: "Sıvının kaldırma kuvveti, cismin yer değiştirdiği sıvının ağırlığı kadardır. Fk = ρsıvı × g × Vbatan. Yüzen cisimde toplam hacim yerine yalnız sıvıda kalan hacmi kullan.",
    activity: { figureTitle: "Arşimet: yer değiştiren sıvının ağırlığı", instructions: "Cismi daha çok batır. Taşan sıvı hacmini ve kaldırma kuvvetini karşılaştır." },
    example: { question: "Suda 0,002 m³ hacim batan cisim için ρ = 1000 kg/m³ ve g = 10 m/s². Kuvvet?", steps: ["Yer değiştiren su 2 kg.", "Ağırlığı 2 × 10 = 20 N. Kaldırma kuvveti yukarı doğru."] },
    challenge: {
      title: "Güverte Hâlâ Kuru",
      question: "Toplam hacim 0,005 m³, suda kalan hacim 0,003 m³. Suyun özkütlesi 1000 kg/m³ ve g = 10 m/s². Kaldırma kuvveti kaç newton?",
      answers: [
        { label: "50", feedback: "Tam hacmi kullandın. Cisim tamamen batık olmadığı için 0,003 m³ kullan." },
        { label: "3", feedback: "3 kg yer değiştiren suyun kütlesi. Kuvvet için g ile çarp." },
        { label: "30", correct: true, feedback: "Yer değiştiren su 1000 × 0,003 = 3 kg. Ağırlık 3 × 10 = 30 N." },
      ],
    },
    ending: "Kaptan batan hacmi ayrı göstergeye bağladı. Güverteyi suyun üstünde bıraktı.",
  },
  {
    id: "dalga-mikseri",
    lessonId: "dalgalara-giris",
    title: "Dalga Mikserinin Tepeleri",
    place: "Fizik Garajı dalga mikseri",
    hook: "Ardışık tepelerin yatay aralığından dalga boyunu ölç.",
    scene: [
      { speaker: "Mikser", text: "Tepenin yüksekliğini ölçtüm. Bu benim dalga boyum." },
      { speaker: "Aion", text: "Yükseklik genliği anlatır. Bir tepeden sonraki tepeye yatay git." },
    ],
    method: "Dalga boyu, aynı fazda olan ardışık iki noktanın uzaklığıdır. Bir tepeyle sonraki tepe arasında bir tam dalga boyu vardır. Genlik ise denge konumundan en büyük uzanımdır.",
    activity: { figureTitle: "Genlik ile tepeden çukura uzaklık farklıdır", instructions: "Genlik ve tepe-çukur farkını düşey oku. Son adımda ilk tepeyi seç ve sonraki tepeye yatay ölç." },
    example: { question: "Tepeler 1 m ve 4 m konumlarında. Dalga boyu nedir?", steps: ["İşaretler aynı fazda, ikisi de tepe.", "Yatay konum farkı 4 − 1 = 3 m." ] },
    challenge: {
      title: "İki Tepe Arası",
      question: "Grafiğe göre dalga boyu kaç metre?",
      figure: twoPeaks,
      answers: [
        { label: "2", feedback: "2 m, ilk tepenin konumu ve aynı zamanda iki tepe arasındaki uzaklığın yarısı." },
        { label: "4", correct: true, feedback: "Ardışık iki tepe 2 m ve 6 m’de. Fark 6 − 2 = 4 m." },
        { label: "6", feedback: "6 m, ikinci tepenin konumu. Dalga boyu iki konumun farkı." },
      ],
    },
    ending: "Mikser genlik cetvelini düşey, dalga boyu cetvelini yatay yerleştirdi.",
  },
  {
    id: "yay-ucun-tersligi",
    lessonId: "yay-dalgalari",
    title: "Sabit Ucun Ters Cevabı",
    place: "Fizik Garajı gerilmiş yay",
    hook: "Ucu hareket edemeyen yayda atmanın nasıl döndüğünü izle.",
    scene: [
      { speaker: "Yaycı", text: "Sabit uca tepe yolluyorum. Dönerken yine tepe olarak kalacak." },
      { speaker: "Aion", text: "Uç denge konumunda kalmalı. Gelen uzanımı uçta götüren yansıma nasıl görünür?" },
    ],
    method: "İdeal sabit uçta ipin ucu yer değiştiremez. Yansıyan atma ters işaretli olur ve yayılma yönü geri döner. İdeal serbest uçta atma ters dönmeden yansır.",
    activity: { figureTitle: "Sabit uç neden ters yansıtır?", instructions: "Atmanın uca yaklaşmasını ve geri dönmesini adım adım izle. Uçtaki uzanımı kontrol et." },
    example: { question: "Sağa giden yukarı yönlü bir atma sabit sağ uca ulaşıyor. Yansıması?", steps: ["Atma sola geri gider.", "Uzanım işareti tersine döner, çukur olur."] },
    challenge: {
      title: "Sol Uç Deneyi",
      question: "Sol sabit uca sola ilerleyen bir çukur ulaşıyor. Yansıyan atma nasıl ilerler?",
      answers: [
        { label: "Sağa giden tepe", correct: true, feedback: "Yayılma yönü değişir. Sabit uçta çukur ters dönüp tepe olur." },
        { label: "Sağa giden çukur", feedback: "Yayılma yönü doğru. İdeal sabit uç uzanım işaretini de değiştirir." },
        { label: "Sola giden tepe", feedback: "Sabit uç uzanımı ters çevirir ama yansıma yay boyunca sağa geri gider." },
      ],
    },
    ending: "Yaycı ucu yerinde tuttu. Çukuru gönderince geri dönen tepeyi işaretledi.",
  },
  {
    id: "sigin-dalga-araligi",
    lessonId: "su-dalgalari",
    title: "Sığ Leğenin Dalga Aralığı",
    place: "Fizik Garajı iki derinlikli leğen",
    hook: "Dalga sınırı geçerken kaynağın ritmiyle tepe aralığını ayır.",
    scene: [
      { speaker: "Leğenci", text: "Dalga yavaşladı, kaynağın ritmi de yarıya inmiş olmalı." },
      { speaker: "Aion", text: "Kaynak aynı hızla titreşiyor. Hız değişince v = λf eşitliğini tepe aralığıyla dengele." },
    ],
    method: "Bir dalganın frekansı kaynakla belirlenir. Ortam sınırında frekans korunurken hız ve dalga boyu değişebilir. v = λf olduğundan sabit frekansta daha yavaş ortamda dalga boyu daha küçüktür.",
    activity: { figureTitle: "Kırılma açısını normalden denetle", instructions: "Sınırın iki tarafındaki dalga cephelerini izle. Frekans aynı kaldığında aralıkların nasıl değiştiğini bul." },
    example: { question: "f = 4 Hz. Sınırdan sonra hız 16 cm/s ise yeni dalga boyu?", steps: ["λ = v/f.", "λ = 16 ÷ 4 = 4 cm."] },
    challenge: {
      title: "İkinci Leğen",
      question: "Frekans 5 Hz kalırken su dalgası sığ bölgeye geçiyor ve hızı 15 cm/s oluyor. Yeni dalga boyu kaç cm?",
      answers: [
        { label: "15", feedback: "15 cm/s hız. Saniyedeki 5 dalgaya bölerek tek dalga boyunu bul." },
        { label: "75", feedback: "Frekansla çarpmak yerine hızı frekansa böl." },
        { label: "3", correct: true, feedback: "λ = 15 cm/s ÷ 5 Hz = 3 cm." },
      ],
    },
    ending: "Leğenci aynı ritmi sürdürdü. Sığ tarafta yan yana tepeler birbirine yaklaştı.",
  },
  {
    id: "yankinin-iki-yolu",
    lessonId: "ses-deprem-dalgalari",
    title: "Yankının Dönüş Bileti",
    place: "Fizik Garajı yankı tüneli",
    hook: "Ses duvara gidip sana dönerken yolu iki kez say.",
    scene: [
      { speaker: "Tünelci", text: "Yankıya kadar geçen süreyi hızla çarptım. Tünelin tek yön uzunluğu bu." },
      { speaker: "Aion", text: "Süre hem gidişi hem dönüşü kapsıyor. Duvara olan bir yönü bulmak için ikiye böl." },
    ],
    method: "Kaynak ve dinleyici aynı yerdeyse yansıyan ses duvara gider ve geri döner. Ses sürati sabit v ve süre t ise toplam yol vt, duvara uzaklık vt/2 olur.",
    activity: { figureTitle: "Yankıda mesafeyi iki kez say", instructions: "Sesi duvara kadar ve sonra dönüşte izle. Ölçülen sürenin iki parçaya ait olduğunu söyle." },
    example: { question: "Ses 340 m/s. Yankı 0,2 s sonra. Duvar uzaklığı?", steps: ["Toplam yol 340 × 0,2 = 68 m.", "Uzaklık 68 ÷ 2 = 34 m."] },
    challenge: {
      title: "İkinci Duvar",
      question: "Sürat 340 m/s ve yankı 0,4 s sonra geliyor. Ses kaynağı duvardan kaç metre uzakta?",
      answers: [
        { label: "136", feedback: "Bu toplam gidiş dönüş mesafesi. Tek yönü bulmak için ikiye böl." },
        { label: "68", correct: true, feedback: "340 × 0,4 = 136 m toplam. 136 ÷ 2 = 68 m uzaklık." },
        { label: "34", feedback: "0,2 saniyenin cevabı 34 m olurdu. Burada ölçüm 0,4 saniye." },
      ],
    },
    ending: "Tünelci gidiş ve dönüşe iki ayrı bilet kesti. Kronometrenin ikisini birlikte ölçtüğünü not etti.",
  },
] satisfies AcademyEpisode[];
