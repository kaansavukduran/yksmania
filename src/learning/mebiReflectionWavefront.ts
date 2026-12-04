import type { GuideSection, WorkedExample } from "./guides/types";

export const reflectionWavefrontTitle = "Işın ve dalga cephesi aynı engelde";
export const reflectionWavefrontPhotoTitle = "Göl yüzeyinde yansıma ve dalga izleri";
export const reflectionWavefrontSolutionTitle = "Dalga cephesinden önce normali bul";

export function reflectedDirection(angle: number) {
  const radians = angle * Math.PI / 180;
  return { tangent: Math.sin(radians), normal: Math.cos(radians), surfaceAngle: 90 - angle };
}

export const reflectionWavefrontSection: GuideSection = {
  title: reflectionWavefrontTitle,
  figureTitle: reflectionWavefrontTitle,
  paragraphs: [
    "Işının yönü ile dalga cephesini ayır. Işın ilerleme yönünü gösteren oktur. Su dalgasında cephe, aynı anda aynı biçimde salınan noktaları birleştiren çizgidir. Doğrusal bir dalganın ilerleme oku dalga cephesine diktir.",
    "Düz bir kenardan yansımada geldiğin ortama dönersin. Hem su dalgası hem ışık için engelin normaliyle ölçülen gelme açısı yansıma açısına eşittir. Hareketin engele dik bileşeni ters yön alır. Engel boyunca olan bileşen aynı yönünü korur.",
    "Açıyı sıfıra getir. Işık geldiği doğrultu üzerinden geri döner. Su dalgasının cephesi engele paraleldir, ilerleme oku yansımadan sonra ters yönü gösterir. Sonra açıyı artır, üç hâli aynı açıyla karşılaştır.",
  ],
};

export const reflectionWavefrontPhotoSection: GuideSection = {
  title: reflectionWavefrontPhotoTitle,
  figureTitle: reflectionWavefrontPhotoTitle,
  paragraphs: [
    "Furzton Gölü fotoğrafında ağaçların suya düşen yansımaları ve ilerleyen kuşların bıraktığı dalga izleri aynı karede görülüyor. Çizimdeki düz engele gelen doğrusal dalga ideal bir örnektir. Fotoğraftaki dalga izleri bu ideal çizimin açısını ölçmek için kullanılmaz.",
  ],
};

export const reflectionWavefrontExample: WorkedExample = {
  title: "Su dalgası düz engelde hangi açıyla döner?",
  prompt: "Düz bir engelin doğrultusuyla 30° yapan doğrusal dalga cephesi engele doğru ilerliyor. İlerleme doğrultusu, yansımadan sonra engelin normaliyle kaç derece yapar?",
  strategy: "Cephenin dikini ilerleme yönü, engelin dikini normal olarak çiz. İki doğrultuyu 90° çevirmek aralarındaki küçük açıyı korur.",
  steps: [
    { label: "Gelme açısı", expression: "i = 30°", explanation: "Cephe ile engel arasındaki açı 30° ise, bu iki çizginin dikleri de 30° yapar." },
    { label: "Yansıyan dalga", expression: "r = i = 30°", explanation: "Yansıyan cephenin ilerleme doğrultusu normalin öbür yanında yine 30° yapar.", figureTitle: reflectionWavefrontSolutionTitle },
  ],
  answer: "Yansıyan dalganın ilerleme doğrultusu normalle 30° yapar.",
  check: "Yansımadan sonra ilerleme doğrultusu engelin kendisiyle 60°, onun normaliyle 30° yapar.",
  pitfall: "Dalganın ilerleme okunu dalga cephesinin üzerine çizip yanlış açıyı ölçme.",
};
