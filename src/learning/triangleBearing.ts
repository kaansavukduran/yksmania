import type { GuideSection, WorkedExample } from "./guides/types";

export const triangleBearingTitle = "İkizkenar rotasında dönüş yönünü bul";
export const triangleBearingExampleTitle = "Dönüş yolunda kuzeyi nasıl bulursun?";
export const routeBearingExample = 230;

export const routeHeading = (from: readonly [number, number], to: readonly [number, number]) =>
  (360 + Math.round(Math.atan2(to[0] - from[0], to[1] - from[1]) * 180 / Math.PI)) % 360;

export function triangleRoute(bc: number) {
  const a = [0, 0] as const;
  const b = [1, 0] as const;
  const radians = bc * Math.PI / 180;
  const c = [1 + Math.sin(radians), Math.cos(radians)] as const;
  const atB = 270 - bc;
  const returned = routeHeading(c, a);
  return { a, b, c, atB, atA: (180 - atB) / 2, returned, westOfNorth: 360 - returned };
}

const example = triangleRoute(routeBearingExample);

export const triangleBearingTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Yön", "Kuzeyden saat yönünde"],
  rows: [["A → B", "90°"], ["B → A", "270°"], ["B → C", `${routeBearingExample}°`], ["C → A", `${example.returned}°`]],
};

export const triangleBearingExample: WorkedExample = {
  title: triangleBearingExampleTitle,
  prompt: "A’dan B’ye ve B’den C’ye gidilen yollar eşit uzunlukta. Kuzeyden saat yönünde ölçülünce A → B yönü 90°, B → C yönü 230°. C’den A’ya dönerken kuzeyin kaç derece batısına gidilir?",
  strategy: "Önce B’den A’ya geri bakan yönü bul. Üçgenin B açısını o yönle B’den C’ye giden yön arasında ölç.",
  steps: [
    { label: "Aynı yolu ters açıyla oku", explanation: "A → B doğu, B → A batı. Ters yönde 180° fark olduğundan B → A yönü 270°.", figureTitle: triangleBearingTitle },
    { label: "Eşit kenarların karşısındaki açıları bul", explanation: "B’den görülen iki yön 270° ve 230°. İç açının büyüklüğü 40°. A ve C açıları eşit olduğundan ikisi de 70°.", expression: "(180° − 40°) ÷ 2 = 70°" },
    { label: "C’den A’ya bak", explanation: "C → B yönü 50°. Üçgenin içine doğru 70° dönünce kuzeyin 20° batısına gelirsin.", expression: "50° − 70° = −20° ≡ 340°" },
  ],
  answer: "Kuzeyin 20° batısı. Kuzeyden saat yönünde 340°.",
  check: "Çizimde C noktasından A’ya giden okun kuzeye bakıp batıya eğildiğini gör. Kuzeyin doğusundaki 20° ters tarafta kalır.",
  pitfall: "B açısı A → B ile ölçülürse üçgenin içindeki yönü kaybedersin. B açısının iki ışını da B’den çıkar.",
};
