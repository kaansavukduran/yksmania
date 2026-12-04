import type { GuideSection, WorkedExample } from "./guides/types";
import { sphericalApertureRadius, sphericalRay } from "./mebiSphericalAperture";

export const specialMirrorTitle = "Özel ışınları yansıma yasasından türet";
export const specialMirrorSolutionTitle = "Tepede asal eksen normal olur";

export const specialMirrorPaths = [
  { label: "Çukur · paralel ışın", kind: "concave", aim: "parallel", height: 1 },
  { label: "Çukur · odaktan gelen ışın", kind: "concave", aim: "focus", height: 1 },
  { label: "Çukur · merkezden gelen ışın", kind: "concave", aim: "center", height: 2 },
  { label: "Çukur · tepeye gelen ışın", kind: "concave", aim: "vertex", height: 0 },
  { label: "Çukur · odakla merkez arası", kind: "concave", aim: -8, height: 2 },
  { label: "Çukur · tepeyle odak arası", kind: "concave", aim: -2, height: 2 },
  { label: "Tümsek · paralel ışın", kind: "convex", aim: "parallel", height: 1 },
  { label: "Tümsek · odağa yönelen ışın", kind: "convex", aim: "focus", height: 1 },
  { label: "Tümsek · merkeze yönelen ışın", kind: "convex", aim: "center", height: 2 },
  { label: "Tümsek · eğik gelen ışın", kind: "convex", aim: 12, height: 2 },
] as const;

type MirrorPath = typeof specialMirrorPaths[number];
type Vector = { x: number; y: number };

function unit(x: number, y: number): Vector {
  const length = Math.hypot(x, y);
  return { x: x / length, y: y / length };
}

export function calculateSpecialMirrorPath(path: MirrorPath) {
  const radius = sphericalApertureRadius;
  const reference = sphericalRay(path.height, path.kind);
  const impact = { x: reference.surface, y: path.height };
  const centerAt = reference.side * radius;
  const normal = { x: (impact.x - centerAt) / radius, y: impact.y / radius };
  const aimAt = path.aim === "parallel" || path.aim === "vertex" ? null :
    path.aim === "focus" ? reference.axisAt :
    path.aim === "center" ? centerAt : path.aim;

  const incoming = path.height === 0 ? unit(1, -1) :
    aimAt === null ? { x: 1, y: 0 } :
    unit(Math.abs(impact.x - aimAt), Math.sign(impact.x - aimAt) * impact.y);
  const dot = incoming.x * normal.x + incoming.y * normal.y;
  const outgoing = { x: incoming.x - 2 * dot * normal.x, y: incoming.y - 2 * dot * normal.y };
  const axisAt = Math.abs(outgoing.y) < 1e-10 ? null : impact.x - impact.y * outgoing.x / outgoing.y;
  const angle = Math.acos(Math.min(1, Math.abs(dot))) * 180 / Math.PI;
  return { impact, normal, centerAt, focusAt: reference.referenceFocus, aimAt, incoming, outgoing, axisAt, angle };
}

export const specialMirrorSection: GuideSection = {
  title: specialMirrorTitle,
  figureTitle: specialMirrorTitle,
  paragraphs: [
    "Önce ışının aynaya değdiği noktayı bul. Yüzey normali, bu noktayla M’yi birleştiren doğru üzerindedir. Geliş ve yansıma açılarını yüzeyden değil, normalden ölç. Tepede normal asal eksenle çakışır.",
    "Çukur aynada eksene yakın paralel ışın F yakınından geçer. Işığın yolu tersinir olduğu için bu noktadan gelip aynı yere değen ışın paralel döner. M doğrultusundaki ışın kendi yoluna döner. F ile M arasından gelen örnek ışının yansıması M’nin ötesinde; T ile F arasından gelen örnek ışının geri uzantısı ise aynanın arkasında ekseni keser.",
    "Tümsek aynada F ile M arkadadır. Paralel ışının geri uzantısı F yakınından geçer. Oraya yönelen ışın aynaya değer ve paralel çıkar. M’ye yönelen ışın kendi yoluna döner. Kesikli çizgi, ışığın izlemediği uzantıyı gösterir.",
    "Görüntü için iki farklı yansıyan ışının ya da iki geri uzantının kesişimini ara. Bir ışın düzlem aynadan çıktıktan sonra küresel aynaya merkez doğrultusunda değerse yansımadan sonra kendi yolunu geriye doğru izleyebilir. İki aynaya da gerçekten ulaştığını çizimde kontrol et.",
  ],
};

export const specialMirrorExample: WorkedExample = {
  title: "Tepeye 45° ile gelen ışın",
  prompt: "Çukur aynanın tam tepesine gelen ışın asal eksenle 45° yapıyor. Normal nerededir ve yansıma açısı kaç derecedir?",
  strategy: "Tepeyi M’ye bağla. Açıyı bu doğruya göre ölç.",
  steps: [
    { label: "Normal", expression: "Normal = TM doğrultusu", explanation: "Tepe ile merkez asal eksenin üzerindedir." },
    { label: "Yansıma", expression: "r = i = 45°", explanation: "Işın eksenin öbür tarafına simetrik döner.", figureTitle: specialMirrorSolutionTitle },
  ],
  answer: "Normal asal eksendir. Yansıma açısı 45°.",
  check: "İki ışın doğrusu tepeye ulaşır ve normalle eşit açılar yapar.",
  pitfall: "Aynanın başka bir noktasında da asal ekseni normal kabul etmek.",
};
