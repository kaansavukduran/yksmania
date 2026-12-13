// Discrete teaching key for integer labels, not a manufacturer's calibration.
export const paperKey = [
  { first: 0, last: 2, color: "kırmızı", ink: "#c72a44" },
  { first: 3, last: 4, color: "turuncu", ink: "#ef8330" },
  { first: 5, last: 6, color: "sarı", ink: "#edcd37" },
  { first: 7, last: 7, color: "yeşil", ink: "#299568" },
  { first: 8, last: 10, color: "mavi", ink: "#386ac7" },
  { first: 11, last: 14, color: "mor", ink: "#7d48ae" },
].map(band => ({ ...band, ticks: band.first === band.last ? String(band.first) : band.first + "–" + band.last }));

export const ammonium = { name: "Amonyum klorür (NH₄Cl)", ph: 5 };
export const paperSamples = [
  { name: "Sirke", ph: 3 },
  { name: "Limon suyu", ph: 2 },
  { name: "Sabunlu su", ph: 10 },
  { name: "Sodyum klorür (NaCl)", ph: 7 },
  ammonium,
  { name: "Sodyum asetat (CH₃COONa)", ph: 9 },
  { name: "Hidroklorik asit (HCl)", ph: 1 },
  { name: "Sodyum hidroksit (NaOH)", ph: 13 },
  { name: "Çamaşır suyu", ph: 12 },
];

export function readPaper(ph: number) {
  const band = paperKey.find(b => ph >= b.first && ph <= b.last);
  if (!band || !Number.isInteger(ph)) throw new RangeError("Bu skala 0 ile 14 arasındaki tam sayıları gösterir.");
  return {
    band,
    kind: ph < 7 ? "asidik" : ph > 7 ? "bazik" : "nötr",
    relation: ph < 7 ? "7’den küçük" : ph > 7 ? "7’den büyük" : "7’ye eşit",
  };
}
