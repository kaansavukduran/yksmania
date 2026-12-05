import type { GuideSection, WorkedExample } from "./guides/types";

export type LightVector = readonly [x: number, y: number];

export const waterGlintPhotoTitle = "Denizde gün ışığının parlak şeritleri";
export const waterGlintTitle = "Dalgalı yüzeyde normal ve ışının yönü";
export const waterGlintSolutionTitle = "Bir eğim ışının yönünü iki kat değiştirir";

const toRad = Math.PI / 180;
export const sunlightAngle = 28;
export const sunlightDirection: LightVector = [Math.sin(sunlightAngle * toRad), -Math.cos(sunlightAngle * toRad)];
export const samplePositions = [-3, -1.5, 0, 1.5, 3] as const;
export const rippleHeight = (x: number, amplitude: number) => amplitude * Math.sin(x);

export function waterReflection(slope: number) {
  const length = Math.hypot(slope, 1);
  const normal: LightVector = [-slope / length, 1 / length];
  const dot = sunlightDirection[0] * normal[0] + sunlightDirection[1] * normal[1];
  const reflected: LightVector = [sunlightDirection[0] - 2 * dot * normal[0], sunlightDirection[1] - 2 * dot * normal[1]];
  return { normal, reflected, angle: Math.atan2(reflected[0], reflected[1]) / toRad };
}

export function waterGlintSamples(amplitude: number) {
  return samplePositions.map(x => {
    const slope = amplitude * Math.cos(x);
    return { x, height: rippleHeight(x, amplitude), ...waterReflection(slope) };
  });
}

export const waterGlintPhotoSection: GuideSection = {
  title: waterGlintPhotoTitle,
  figureTitle: waterGlintPhotoTitle,
  paragraphs: [
    "Kıyıdaki gerçek fotoğrafta su yüzeyindeki açık renkli çizgileri ve karanlık aralıkları bul. Başını başka bir konuma getiren bir gözlemci aynı su parçasını farklı parlaklıkta görebilir.",
  ],
};

export const waterGlintSection: GuideSection = {
  title: waterGlintTitle,
  figureTitle: waterGlintTitle,
  paragraphs: [
    "Her noktada normal, suyun oradaki yüzeyine dik olan doğrudur. Durgun ve düz suyun normalleri paraleldir. Aynı yönden gelen ışınlar da aynı yöne yansır.",
    "Dalga oluştuğunda yüzeyin eğimi noktadan noktaya değişir. Bu, normali döndürür. Her noktada geliş ve yansıma açıları kendi normaline göre eşittir. Yansıyan ışınlar bu yüzden farklı yönlere gidebilir.",
    "Işık göze ulaştığında parlak bir parça görünür. Çizim, bütün parlaklık dağılımı yerine beş yüzey noktasının yansıma yönünü hesaplar. Sürgüyü hareket ettirerek yönlerin nasıl açıldığını gör.",
  ],
};

export const waterGlintExample: WorkedExample = {
  title: "Yerel normal dönünce ışık nereye gider?",
  prompt: "Işın durgun yüzeyde düşeyin sağına 28° ile yansıyor. Su parçası eğilince yüzey normali 10° sola yatıyor. Gelen ışının doğrultusu sabit. Yeni yansıma yönü düşeye göre kaç derecedir?",
  strategy: "Normal 10° dönerse simetriyle kurulan yansıma yönü aynı yöne 20° döner.",
  steps: [
    { label: "Düz su", expression: "28° sağ", explanation: "Düşey normalle ölçülen ilk yansıma açısı 28°." },
    { label: "Eğik yüzey", expression: "28° − 2 × 10° = 8°", explanation: "Yeni yansıma yönü düşeyin sağında 8° olur.", figureTitle: waterGlintSolutionTitle },
  ],
  answer: "Düşeyin sağında 8°.",
  check: "Yeni normale göre gelen ve yansıyan ışınların açıları 18° olarak eşleşir.",
  pitfall: "Normal 10° değiştiği için yansıyan ışının da yalnız 10° döndüğünü düşünmek.",
};
