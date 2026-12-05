import type { GuideSection, WorkedExample } from "./guides/types";

export const sphereRefractionTitle = "Cam kürede iki temas ve iki normal";
export const sphereRefractionSolutionTitle = "Merkezden geçen ışın iki sınırda da dik";
export const glassSphereRadius = 10;

export type SpherePoint = { x: number; y: number };

function dot(a: SpherePoint, b: SpherePoint) {
  return a.x * b.x + a.y * b.y;
}

export function refractionThroughSphereNormal(direction: SpherePoint, inward: SpherePoint, ratio: number): SpherePoint {
  const normalAmount = dot(direction, inward);
  const tangent = {
    x: ratio * (direction.x - normalAmount * inward.x),
    y: ratio * (direction.y - normalAmount * inward.y),
  };
  const projection = Math.sqrt(Math.max(0, 1 - dot(tangent, tangent)));
  return { x: tangent.x + projection * inward.x, y: tangent.y + projection * inward.y };
}

export function nextSphereContact(surface: SpherePoint, direction: SpherePoint) {
  const chordLength = -2 * dot(surface, direction);
  return { x: surface.x + chordLength * direction.x, y: surface.y + chordLength * direction.y };
}

export function glassSphereRay(offset: number) {
  const radius = glassSphereRadius;
  const air = { x: 1, y: 0 };
  const entry = { x: -Math.sqrt(radius ** 2 - offset ** 2), y: offset };
  const towardCenter = { x: -entry.x / radius, y: -entry.y / radius };
  const inside = refractionThroughSphereNormal(air, towardCenter, 2 / 3);
  const exit = nextSphereContact(entry, inside);
  const outward = { x: exit.x / radius, y: exit.y / radius };
  const after = refractionThroughSphereNormal(inside, outward, 3 / 2);
  const angle = (u: SpherePoint, v: SpherePoint) => Math.acos(Math.min(1, dot(u, v))) * 180 / Math.PI;
  return { entry, inside, exit, after, entryAngle: angle(air, towardCenter), glassAngle: angle(inside, towardCenter), exitAngle: angle(after, outward) };
}

export const sphereRefractionSection: GuideSection = {
  title: sphereRefractionTitle,
  figureTitle: sphereRefractionTitle,
  paragraphs: [
    "Küresel yüzeyde normal, ışının değdiği noktadan kürenin merkezine uzanan doğrudur. Yüzey eğri olduğu için giriş ve çıkışta iki farklı temas noktası ve çoğu zaman iki farklı normal vardır.",
    "Işın merkez doğrultusuna girerse camın iki yüzüne de dik gelir. Hava–cam ve cam–hava geçişlerinde sürat değişse de yön değişmez.",
    "Işını merkezden uzaklaştır. Havadan cama girerken ilk normale yaklaşır. Camdan havaya çıkarken ikinci normalden uzaklaşır. İki açıyı çizerken ayrı normallere göre ölç; girişteki normali camın öbür yüzüne taşımaya çalışma.",
  ],
};

export const sphereRefractionExample: WorkedExample = {
  title: "Cam küreyi merkezinden geçen ışın",
  prompt: "Yatay gelen ışın kürenin merkezine doğrultulmuş. Camın iki sınırında da ışının yönü değişir mi?",
  strategy: "Giriş ve çıkış noktasındaki normali ayrı çiz.",
  steps: [
    { label: "Giriş", expression: "i₁ = 0°", explanation: "Gelen ışın giriş noktasını merkeze bağlayan yarıçap doğrultusunda ilerler." },
    { label: "Çıkış", expression: "i₂ = r₂ = 0°", explanation: "Çıkışta da aynı çap doğrultusunda normal geliş olur.", figureTitle: sphereRefractionSolutionTitle },
  ],
  answer: "İki sınırda da ışının yönü düz kalır. Işığın sürati camın içinde azalır, tekrar havada artar.",
  check: "Hat, giriş noktası, merkez ve çıkış noktasından geçmeli.",
  pitfall: "Yönün değişmemesiyle hızın değişmemesini bir tutmak.",
};
