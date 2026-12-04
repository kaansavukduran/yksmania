import { A, B, L, mk } from "./biologyFigures060Kit";

const control = [
  {
    label: "CO₂ artar",
    box: "CO₂ ve pH değişimi",
    detail: "Kandaki CO₂ arttığında bir bölümü beyin omurilik sıvısına geçer. Buradaki asitlik artabilir ve pH düşebilir.",
  },
  {
    label: "Sinyal merkeze gelir",
    box: "Beyin sapı solunum ağı",
    detail: "Omurilik soğanı ve pons solunum düzenine katılır. Merkezi algılayıcılar çevrelerindeki pH değişimine yanıt verir. Şah damarı ve aort çevresindeki algılayıcılar kandaki değişimlerle ilgili sinyal gönderir.",
  },
  {
    label: "Kaslar hareket eder",
    box: "Diyafram ve kaburga kasları",
    detail: "Beyin sapından çıkan motor sinyaller solunum kaslarına ulaşır. Soluklar sıklaşabilir veya derinleşebilir.",
  },
  {
    label: "CO₂ uzaklaştırılır",
    box: "Daha çok CO₂ uzaklaşır",
    detail: "Daha çok CO₂ atıldığında başlangıçtaki CO₂ artışı azalabilir ve pH eski düzeyine yaklaşır. Bu geri bildirim, değişimin yönüne ters etki eder.",
  },
];

export const respirationControlFigure = mk({
  caption: "CO₂ değişiminin solunum kaslarına nasıl ulaştığını ve geriye nasıl etki ettiğini gösteren nitel model.",
  alt: "Dört kutuda CO₂ ve pH değişimi, beyin sapı, solunum kasları ve CO₂’nin uzaklaşması. Aşağı oklar sırayı izler. Kenardaki kesik ok son etkiden başlangıca geri döner.",
  h: 422,
  steps: control.map(({ label }) => label),
  draw: (_value, step) => {
    const ys = [58, 151, 244, 337];
    const els = control.flatMap((entry, index) => {
      const active = index === step;
      const center = ys[index];
      return [
        ...B(260, center, entry.box, { w: 324, h: 55, tone: active ? "a" : "muted", fill: active ? "a" : undefined, bold: active }),
        ...(index < 3 ? [A(260, center + 30, 260, ys[index + 1] - 31, active ? "a" : "muted")] : []),
      ];
    });
    const returnTone = step === 3 ? "warn" : "muted";
    els.push(L(429, 337, 471, 337, { tone: returnTone, dash: true }));
    els.push(L(471, 337, 471, 58, { tone: returnTone, dash: true }));
    els.push(A(471, 58, 429, 58, returnTone, { dash: true, bold: step === 3 }));
    return { els, readout: [control[step].detail] };
  },
});
