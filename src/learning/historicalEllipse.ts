import type { WorkedExample } from "./guides/types";

export const historicalEllipseTitle = "Tarihsel elips sorusunda iki odak uzaklığını topla";
export const focusChoices = [0, 2, 3] as const;

export function ellipseFromFocusHeight(focus: number, height: number) {
  const near = height;
  const far = Math.hypot(2 * focus, height);
  const a = (near + far) / 2;
  const b = Math.sqrt(a ** 2 - focus ** 2);
  return { near, far, a, b };
}

export const historicalEllipseExample: WorkedExample = {
  title: "İki odak uzaklığından elipsin uzun eksenini bul",
  scopeNote: "2018 AYT’de görülen tarihsel elips yöntemi. 2026 TTKB bu derste çemberin analitiğini işler.",
  prompt: "Odakları E(−2; 0) ve F(2; 0) olan bir elips, K(2; 3) noktasından geçiyor. Uzun eksenin yarısı kaç birimdir?",
  strategy: "K’nın iki odağa uzaklıklarını bul. Elipste bu uzaklıkların toplamı uzun eksen uzunluğudur.",
  steps: [
    { label: "Düşey uzaklıktan başla", explanation: "K ile F aynı düşey doğru üzerinde. Yükseklik farkından |KF| = 3.", figureTitle: historicalEllipseTitle },
    { label: "Öteki odağa Pisagor uygula", explanation: "K ile E arasında yatay fark 4, düşey fark 3.", expression: "|KE| = √(4² + 3²) = 5" },
    { label: "Toplamın yarısını al", explanation: "Odaklara olan uzaklık toplamı 2a’dır.", expression: "a = (3 + 5) / 2 = 4" },
  ],
  answer: "4 birim",
  check: "Odak merkeze 2 birim uzaklıkta, sağ eksen ucu merkeze 4 birim uzaklıkta.",
  pitfall: "İki odak arasındaki mesafeyi uzun eksen olarak alma.",
};
