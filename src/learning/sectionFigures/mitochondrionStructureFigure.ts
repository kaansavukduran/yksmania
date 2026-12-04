import { A, C, S, T, mk } from "./biologyFigures060Kit";

const stages = [
  {
    name: "Dış zar",
    pointer: { x: 300, y: 101 },
    note: "Dış zar mitokondriyi çevreler ve organeli sitozolden ayırır.",
  },
  {
    name: "Zarlar arası boşluk",
    pointer: { x: 157, y: 117 },
    note: "İki zar arasındaki boşlukta, elektron taşıma zinciri çalışırken protonlar birikir.",
  },
  {
    name: "İç zar ve kristalar",
    pointer: { x: 223, y: 228 },
    note: "Krista iç zarın kıvrımıdır. Elektron taşıma zinciri ile ATP sentaz iç zarda yer alır. Kıvrımlar zarın yüzey alanını artırır.",
  },
  {
    name: "Matriks",
    pointer: { x: 277, y: 251 },
    note: "Matriks iç zarın çevrelediği bölmedir. Piruvatın asetil-CoA’ya dönüşümü ve Krebs döngüsünün çoğu burada gerçekleşir.",
  },
  {
    name: "Mitokondri DNA’sı",
    pointer: { x: 162, y: 267 },
    note: "Mitokondri DNA’sı matrikste bulunur. Mitokondrinin kullandığı proteinlerin çoğu çekirdek DNA’sındaki genlerden kodlanır.",
  },
  {
    name: "Ribozomlar",
    pointer: { x: 357, y: 256 },
    note: "Matriksteki mitokondri ribozomları, mitokondri DNA’sının kodladığı bazı proteinleri üretir.",
  },
];

export const mitochondrionStructureFigure = mk({
  caption: "Mitokondri kesiti modeli. Okla gösterilen yeri dıştan içe takip et. İç zarın kıvrıldığı yerde kristayı, iç zarın çevrelediği alanda matriksi bul. Çizimde yapılar görünürlük için büyütülmüştür.",
  alt: "Mitokondri kesiti. Dış sınır dış zardır. İkinci sınır olan iç zar üç yerde içeri kıvrılır. Zarlar arasında dar bir alan vardır. İçteki matrikste halkasal DNA ve ribozomlar bulunur. Ok her adımda seçilen yapıya yönelir.",
  h: 352,
  steps: stages.map(({ name }) => name),
  draw: (_value, step) => {
    const { name, pointer, note } = stages[step];
    return {
      els: [
        S([[132, 101], [380, 101], [468, 151], [481, 233], [420, 305], [129, 311], [55, 259], [49, 188]], { tone: "b", fill: "b", bold: true }),
        S([[145, 129], [181, 133], [194, 193], [221, 228], [236, 192], [235, 129], [270, 129], [281, 171], [308, 204], [322, 180], [322, 129], [358, 132], [362, 174], [391, 215], [405, 203], [406, 142], [453, 183], [448, 248], [397, 281], [145, 284], [83, 246], [87, 185]], { tone: "a", fill: "a", bold: true }),
        S([[162, 267], [134, 257], [145, 238], [181, 236], [202, 254], [190, 267]], { tone: "c", bold: true }),
        C(345, 250, 5, { tone: "c", fill: "c" }),
        C(357, 256, 5, { tone: "c", fill: "c" }),
        C(370, 245, 5, { tone: "c", fill: "c" }),
        T(pointer.x, 45, name, "c", { bold: true, tone: "warn" }),
        A(pointer.x, 64, pointer.x, pointer.y - 9, "warn", { bold: true }),
        C(pointer.x, pointer.y, 5, { tone: "warn", fill: "warn" }),
      ],
      readout: [note],
    };
  },
});
