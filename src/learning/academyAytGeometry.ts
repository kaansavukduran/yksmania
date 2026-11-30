import type { AcademyEpisode } from "./academyEpisodes";
import { circle, pt, seg, txt, vec, v, type FigureDef } from "./sectionFigures/figureKit";

const coordinates = [
  vec(v(-4.8, 0), v(5.8, 0)),
  vec(v(0, -4.8), v(0, 4.8)),
  txt(v(5.8, 0), "x", "n"),
  txt(v(0, 4.8), "y", "e"),
];

const lineEvidence: FigureDef = {
  caption: "A ve B aynı doğru üzerindedir.",
  alt: "Doğru A(−2; 1) ve B(2; 3) noktalarından geçiyor.",
  draw: () => ({
    els: [
      ...coordinates,
      seg(v(-4, 0), v(4, 4), { tone: "b", bold: true }),
      pt(v(-2, 1), "A(−2; 1)", "nw", "a"),
      pt(v(2, 3), "B(2; 3)", "se", "a"),
    ],
  }),
};

const startEvidence: FigureDef = {
  caption: "Dönme ve ötelemeden önceki P noktası.",
  alt: "Koordinat düzleminde P(−1; 3) orijinin solunda ve üstünde.",
  draw: () => ({
    els: [...coordinates, seg(v(0, 0), v(-1, 3), { dash: true, thin: true }), pt(v(-1, 3), "P(−1; 3)", "nw", "a")],
  }),
};

const mirrorEvidence: FigureDef = {
  caption: "Yansıma öncesindeki nokta ve ayna doğrusu.",
  alt: "P(−2; 3), x ve y koordinatlarının eşit olduğu y = x doğrusunun üzerinde değil.",
  draw: () => ({
    els: [
      ...coordinates,
      seg(v(-4.2, -4.2), v(4.2, 4.2), { tone: "b", dash: true, bold: true }),
      txt(v(3.85, 3.85), "y = x", "se"),
      pt(v(-2, 3), "P(−2; 3)", "nw", "a"),
    ],
  }),
};

const circleEvidence: FigureDef = {
  caption: "M merkezli çember ve x = 5 doğrusu.",
  alt: "Çemberin merkezi M(2; −1), yarıçapı 3 birim. x = 5 doğrusu düşeydir.",
  draw: () => ({
    els: [
      ...coordinates,
      circle(v(2, -1), 3, { tone: "b" }),
      pt(v(2, -1), "M(2; −1)", "sw", "a"),
      seg(v(5, -4.2), v(5, 3.8), { tone: "a", bold: true }),
      txt(v(5, 3.8), "x = 5", "nw"),
    ],
  }),
};

export const academyAytGeometry = [
  {
    id: "egim-terazisinin-ters-orani",
    lessonId: "dogrunun-analitigi",
    title: "Eğim Terazisinin Ters Oranı",
    place: "Sembol Laboratuvarı koordinat rayı",
    hook: "Eğimde aynı yönde alınan düşey farkı yatay farka böl.",
    scene: [
      { speaker: "Raycı", text: "Dört adım gittim, iki kat çıktım. Eğimi dört bölü iki yazdım." },
      { speaker: "Aion", text: "Kaç kat çıktığını her yatay adıma paylaştır. Pay ve paydayı hangi yönden ölçtün?" },
    ],
    method: "Düşey olmayan bir doğrunun eğimi m = (y₂ − y₁)/(x₂ − x₁) ile hesaplanır. Nokta sırasını değiştirmek iki farkın da işaretini değiştirir, oranı değiştirmez. Düşey doğruda yatay fark sıfırdır ve sonlu eğim tanımlı değildir.",
    activity: { figureTitle: "Eğim, yönlü iki değişimin oranıdır", instructions: "Düşey ve yatay değişimi aynı başlangıçtan izle. Nokta sırası değişince iki farkın birlikte nasıl değiştiğini düşün." },
    example: { question: "A(0; 2) ve B(3; 8) noktalarından geçen doğrunun eğimi nedir?", steps: ["Düşey fark 8 − 2 = 6, yatay fark 3 − 0 = 3.", "Eğim 6/3 = 2."] },
    challenge: {
      title: "İkinci Koordinat Rayı",
      question: "A ve B noktalarından geçen doğrunun eğimi nedir?",
      figure: lineEvidence,
      answers: [
        { label: "1/2", correct: true, feedback: "Düşey fark 3 − 1 = 2, yatay fark 2 − (−2) = 4. Eğim 2/4 = 1/2." },
        { label: "2", feedback: "Düşey ve yatay farkları yer değiştirdin." },
        { label: "−1/2", feedback: "A'dan B'ye hem x hem y büyür. Oran pozitiftir." },
      ],
    },
    ending: "Raycı eğim cetveline düşey farkı pay olarak işledi.",
  },
  {
    id: "donup-tasinan-kargo-pulu",
    lessonId: "donusum-oteleme-donme",
    title: "Dönüp Taşınan Kargo Pulu",
    place: "Sembol Laboratuvarı dönüşüm gişesi",
    hook: "Öteleme ve dönmeyi belirtilen sırada uygulayıp ara noktayı koru.",
    scene: [
      { speaker: "Damgacı", text: "İki talimatı aynı anda yaptım. Dönme önce yazılıydı ama ötelemeyi daha çok seviyorum." },
      { speaker: "Aion", text: "Birinci işlemin çıktısı ikinci işlemin girdisi. İki damga için ayrı koordinat yaz." },
    ],
    method: "Orijin etrafında saat yönünün tersine 90° dönme (x, y) noktasını (−y, x) yapar. (a, b) ile öteleme koordinatları ayrı ayrı a ve b kadar değiştirir. Bileşke için dönüşümleri istenen sırada uygula.",
    activity: { figureTitle: "Öteleme ve dönmede sıra genellikle önemlidir", instructions: "Şemadaki iki yolu başlangıçtan son noktaya izle. Ara noktaları ve işlem sırasını karşılaştır." },
    example: { question: "P(2; 1) önce orijin etrafında saat yönünün tersine 90° döndürülüp sonra (3; 1) vektörüyle ötelenirse sonuç nedir?", steps: ["Dönme P’yi (−1; 2) yapar.", "Öteleme (−1 + 3; 2 + 1) = (2; 3) verir."] },
    challenge: {
      title: "İkinci Kargo Pulu",
      question: "P önce orijin etrafında saat yönünün tersine 90° dönüyor, sonra (4; 2) vektörüyle öteleniyor. Son nokta hangisidir?",
      figure: startEvidence,
      answers: [
        { label: "(−5; 3)", feedback: "Önce öteleme, sonra dönme yapılırsa bu çıkar. Verilen sıra ters." },
        { label: "(1; 1)", correct: true, feedback: "(−1; 3) dönünce (−3; −1). (4; 2) eklenince (1; 1)." },
        { label: "(7; 3)", feedback: "Bu saat yönündeki dönüşü kullanır. Soru saat yönünün tersini istiyor." },
      ],
    },
    ending: "Damgacı ara noktanın pulunu taşıma fişine ekledi.",
  },
  {
    id: "ayna-cizgisinin-degisen-yerleri",
    lessonId: "donusum-yansima-simetri",
    title: "Ayna Çizgisinin Değişen Yerleri",
    place: "Sembol Laboratuvarı ayna odası",
    hook: "Ayna doğrusuna bakıp hangi koordinatların yer değiştireceğini bul.",
    scene: [
      { speaker: "Ayna", text: "Benim önümden geçen herkes yalnız x işaretini değiştiriyor. Aynanın hangi çizgide durduğu önemsiz!" },
      { speaker: "Aion", text: "Yansıma çizgisi bu kez y ekseni değil. Bu doğruda hangi iki koordinat zaten eşit?" },
    ],
    method: "y = x doğrusuna göre yansıma noktayı (y, x) yapar. y = −x doğrusu için görüntü (−y, −x) olur. Ayna görüntü noktalarının arasındaki parçanın orta dikmesidir. Önce sorudaki ayna doğrusunu belirle.",
    activity: { figureTitle: "y=x ve y=−x aynalarını koordinatla denetle", instructions: "P ve P′ arasındaki parçayı izle. Orta noktanın ayna üzerinde ve parçanın aynaya dik olduğunu doğrula." },
    example: { question: "A(4; −1) noktasının y = x’e göre görüntüsü nedir?", steps: ["Ayna y = x. Koordinatları yer değiştir.", "Görüntü (−1; 4) olur."] },
    challenge: {
      title: "İkinci Ayna Kaydı",
      question: "P noktasının çizilen y = x doğrusuna göre görüntüsü hangisidir?",
      figure: mirrorEvidence,
      answers: [
        { label: "(2; 3)", feedback: "Yalnız yatay işareti değiştirmek y eksenine yansımadır." },
        { label: "(−3; 2)", feedback: "Bu koordinat değişimi y = −x aynasına uyar." },
        { label: "(3; −2)", correct: true, feedback: "y = x aynasında P(−2; 3) noktasının koordinatları yer değiştirir." },
      ],
    },
    ending: "Ayna, kullandığı doğrunun denklemini çerçeveye yazdı.",
  },
  {
    id: "cemberde-tek-temas-fisi",
    lessonId: "cemberin-analitigi",
    title: "Çemberde Tek Temas Fişi",
    place: "Sembol Laboratuvarı teğet rayı",
    hook: "Merkezden doğruya dik uzaklığı yarıçapla karşılaştır ve tek temas noktasını bul.",
    scene: [
      { speaker: "Raycı", text: "Doğru çemberin yakınından geçiyor. İki kesişim bileti bastım." },
      { speaker: "Aion", text: "Yakın demek kaç birim? Merkezden doğruya dik in ve yarıçapla karşılaştır." },
    ],
    method: "Merkezden doğruya dik uzaklık yarıçaptan küçükse iki ortak nokta vardır, eşitse bir teğet noktası, büyükse ortak nokta yoktur. Teğet durumda dik ayağın kendisi ortak noktadır.",
    activity: { figureTitle: "Doğru ile çemberi önce merkez uzaklığıyla karşılaştır", instructions: "Doğrunun uzaklığını değiştir. Uzaklık yarıçapın altında, ona eşit ve üstünde olduğunda ortak nokta sayısını karşılaştır." },
    example: { question: "M(1; 2) merkezli, yarıçapı 2 olan çember y = 4 doğrusuna teğet mi?", steps: ["Düşey uzaklık |4 − 2| = 2, yarıçapla aynı.", "Teğet noktasının x’i merkezle aynı, yani (1; 4)."] },
    challenge: {
      title: "İkinci Teğet Fişi",
      question: "Merkez M ve yarıçap 3 birim olduğuna göre çemberin x = 5 doğrusu ile tek ortak noktası hangisidir?",
      figure: circleEvidence,
      answers: [
        { label: "(2; 2)", feedback: "Bu nokta çember üzerinde olabilir ama x = 5 doğrusunda değildir." },
        { label: "(5; 2)", feedback: "Doğrudadır, fakat merkeze uzaklığı √18 birimdir ve yarıçaptan büyüktür." },
        { label: "(5; −1)", correct: true, feedback: "Dik ayak, merkezle aynı y değerinde ve doğru üzerinde x = 5’tedir. Merkeze uzaklık 3." },
      ],
    },
    ending: "Raycı tek bileti tam dik ayağın üzerine bıraktı.",
  },
] satisfies AcademyEpisode[];
