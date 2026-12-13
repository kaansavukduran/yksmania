import type { WorkedExample } from "./guides/types";

export const hydrogenRulerTitle = "Hidrojenin parlak ve koyu çizgileri neden çakışır?";
export type SpectrumModel = "rutherford" | "bohr";

// Air wavelengths from NIST's Strong Lines of Hydrogen. Closely spaced fine-structure
// components merge at the resolution of this classroom spectrum.
export const hydrogenLines = [
  { nm: 410.2, upper: 6, ink: "#cbc2ff" },
  { nm: 434.0, upper: 5, ink: "#b3bfff" },
  { nm: 486.1, upper: 4, ink: "#89e8ff" },
  { nm: 656.3, upper: 3, ink: "#ff9b93" },
] as const;
const decimal = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const lineLabel = (nm: number) => decimal.format(nm) + " nm";

export function hydrogenReading(center: number) {
  const low = center - 1, high = center + 1;
  const line = hydrogenLines.find(({ nm }) => nm >= low && nm <= high);
  const emission = line ? `${lineLabel(line.nm)} konumunda parlak çizgi.` : "Pencerede parlak çizgi yok.";
  const absorption = line ? `Aynı konumda, ${lineLabel(line.nm)} çizgisinde ışık zayıflıyor.` : "Sürekli zemin pencerede kesintisiz.";
  return { low, high, line, emission, absorption };
}

export function modelReading(center: number, model: SpectrumModel) {
  const { line } = hydrogenReading(center);
  if (model === "rutherford") return line
    ? "Rutherford’un küçük pozitif çekirdeği saçılma deneyini açıklar. Model, elektrona belirli enerji düzeyleri vermediği için bu iki çizginin yerini öngöremez."
    : "Çekirdeğin varlığı tek başına burada çizgi beklenip beklenmeyeceğini söylemez. Rutherford modelinde izinli elektron enerjilerini seçen bir kural yoktur.";
  return line
    ? `Bohr modelinde ${line.upper} → 2 geçişinde foton yayılır. Ters yönde 2 → ${line.upper} geçişi aynı enerjideki fotonu soğurur. Bu yüzden çizgilerin dalga boyu aynıdır.`
    : "Bohr modelinde ancak iki izinli düzeyin enerji farkına uygun foton yayılır ya da soğurulur. Bu pencerede görünen bölgedeki hidrojen geçişlerinden hiçbiri yoktur.";
}

export const hydrogenRulerExample: WorkedExample = {
  title: "İki kayıt, tek cetvel",
  prompt: "Bir öğrenci hidrojen lambasının tayfında 486,1 nm’de parlak bir çizgi görüyor. Sürekli ışığı uyarılmış hidrojen gazından geçirince aynı yerde koyu bir çizgi buluyor. Cetveli 540 nm’ye taşıdığında kayıtlarda çizgi görmüyor. Hangi bulgu Bohr’un enerji düzeylerini destekler?",
  strategy: "İki kaydı aynı dalga boyunda oku. Çizginin yerini ve çevresindeki ışığa göre daha parlak mı, daha koyu mu olduğunu ayrı ayrı belirt.",
  steps: [
    { label: "Eşleşmeyi bul", explanation: "486,1 nm’de hidrojen ışık yayabilir. Aynı dalga boyundaki ışık hidrojen gazından geçerken gözlem doğrultusunda zayıflar." },
    { label: "Ara bölgeyi dene", explanation: "539–541 nm penceresinde lambanın kaydında parlak bir çizgi yoktur. Gazın arkasındaki sürekli kayıtta da yeni bir koyu çizgi belirmez." },
    { label: "Modele dön", explanation: "Bohr modelinde 4 → 2 geçişi foton yayar. 2 → 4 geçişi aynı enerji farkı kadar enerji alır. Eşleşen çizgiler ile aradaki boşluk birlikte, enerjilerin belirli değerler alabildiğini destekler." },
  ],
  answer: "Hidrojenin seçili dalga boyunda hem ışık yayması hem ışığı soğurması belirli enerji farklarının kanıtıdır.",
  check: "656,3 nm’de ikinci bir parlak ve koyu çizgi çifti bulunur. Bu çift için üst düzey 3’tür.",
  pitfall: "Çizgilerin yerinden elektronun atom içinde izlediği yol çıkarılamaz.",
};

export const hydrogenRulerSupplement = {
  title: hydrogenRulerTitle, figureTitle: hydrogenRulerTitle, appendSection: true as const,
  paragraphs: [
    "Bir tayfölçer, ışığı dalga boyuna göre ayırır. Üst kayıt uyarılmış atomik hidrojen lambasından gelir. Alt kayıtta parlak bir sürekli ışık kaynağına daha serin bir atomik hidrojen gazının içinden bakılır. Gazda ikinci enerji düzeyinde bulunan atomlar vardır.",
    "Aynı cetveli iki kayıt üzerinde gezdir. Önce 486 nm, sonra 540 nm çevresine bak. Parlak çizgi ve koyu çizgi hangi konumda eşleşiyor? Rutherford ve Bohr modellerini seçip bu gözlemi hangisinin açıklayabildiğini karşılaştır.",
  ],
  summary: "Hidrojenin yayma ve soğurma çizgileri aynı dalga boylarında görülür. Bohr modeli bunu aynı iki enerji düzeyi arasındaki geçişin iki yönde gerçekleşmesiyle açıklar.",
  examples: [hydrogenRulerExample],
};
