import { nextSphereContact, refractionThroughSphereNormal } from "./mebiGlassSphere";
import type { GuideSection, WorkedExample } from "./guides/types";

export const rainbowPhotoTitle = "Alaska’da birincil gökkuşağı";
export const rainbowRayTitle = "Su damlasında birincil gökkuşağı ışınının yolu";
export const rainbowRaySolutionTitle = "Güneşin karşısından yaklaşık 42°";
export const rainbowIndices = [
  { color: "Kırmızı", index: 1.331 },
  { color: "Mor", index: 1.343 },
] as const;
const degrees = (radians: number) => radians * 180 / Math.PI;

export function rainbowRayAt(height: number, index: number) {
  const entry = { x: -Math.sqrt(1 - height ** 2), y: height };
  const inside = refractionThroughSphereNormal({ x: 1, y: 0 }, { x: -entry.x, y: -height }, 1 / index);
  const reflectedAt = nextSphereContact(entry, inside);
  const perpendicularAmount = inside.x * reflectedAt.x + inside.y * reflectedAt.y;
  const reflected = {
    x: inside.x - 2 * perpendicularAmount * reflectedAt.x,
    y: inside.y - 2 * perpendicularAmount * reflectedAt.y,
  };
  const exit = nextSphereContact(reflectedAt, reflected);
  const emergent = refractionThroughSphereNormal(reflected, exit, index);
  const angularRadius = degrees(Math.atan2(Math.abs(emergent.y), -emergent.x));
  return { entry, reflectedAt, exit, emergent, angularRadius };
}

export function rainbowPeak(index: number) {
  // The turning point of 4 asin(b / n) − 2 asin(b) occurs at b² = (4 − n²) / 3.
  const height = Math.sqrt((4 - index ** 2) / 3);
  return { height, ...rainbowRayAt(height, index) };
}

export const rainbowPhotoSection: GuideSection = {
  title: "Birincil gökkuşağının renk sırası",
  figureTitle: rainbowPhotoTitle,
  paragraphs: [
    "Fotoğrafta ufka yakın, daha parlak olan yayı seç. Bu birincil gökkuşağının dış kenarında kırmızı, iç kenarında mavi ve mor tonlar görünür. Soluk ikinci yayda renk sırası tersine döner. İkinci yay, damla içindeki iki yansımayla oluşur.",
  ],
};

export const rainbowRaySection: GuideSection = {
  title: rainbowRayTitle,
  figureTitle: rainbowRayTitle,
  paragraphs: [
    "Güneş arkandaysa yağmur damlaları ön tarafta bir gökkuşağı oluşturabilir. Güneş ışığı bir damlaya girerken kırılır. Damlaya giren ışığın bir bölümü iç yüzeyde bir kez yansır, sonra dışarı çıkarken tekrar kırılır. Birincil gökkuşağında bu yol izlenir.",
    "Kırmızı ve mor ışık suda farklı indislerle ilerler. Benzer giriş konumlarındaki ışınların biriktiği açılar biraz farklıdır. Kırmızı yaklaşık 42° ile dış kenara, mor yaklaşık 40–41° ile iç kenara gelir. Açılar, gözlemci için Güneş’in karşı yönüyle ölçülür.",
    "Damlanın üstündeki giriş yerini seç. Çizimdeki ışın yönleri ölçekli. Çıkış açılarını kaydırıcıyla değiştirince bir aralıkta çok az değiştiklerini görürsün. Gökyüzündeki yayın farklı noktalarından gelen ışık, birçok ayrı damladan ulaşır.",
  ],
};

export const rainbowRayExample: WorkedExample = {
  title: "Gökkuşağının kırmızı ve mor kenarı",
  prompt: "Güneş arkandayken birincil gökkuşağında kırmızı ışığın açı sınırı yaklaşık 42°, morunki yaklaşık 41°. Yayın dış kenarında hangi renk görünür?",
  strategy: "İki açıyı Güneş’in karşı yönündeki aynı merkezden ölç.",
  steps: [
    { label: "Yayların açısı", expression: "Kırmızı ≈ 42°; mor ≈ 41°", explanation: "İki renk farklı kırılma indisi nedeniyle farklı yönlerde çıkış biriktirir." },
    { label: "Dış kenar", expression: "42° > 41°", explanation: "Ortak merkezden açısı daha büyük olan kırmızı dış kenara gelir.", figureTitle: rainbowRaySolutionTitle },
  ],
  answer: "Dış kenar kırmızıdır.",
  check: "Yayın iki renginde açıyı aynı doğrultudan ölç.",
  pitfall: "Damla yüzeyindeki gelme açısıyla gökkuşağı yayının açı yarıçapını karıştırmak.",
};
