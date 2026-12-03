import type { WorkedExample } from "./guides/types";

export const fluxProjectionTitle = "Manyetik alana dik görünen alanı karşılaştır";
export const squareSide = 16;
export const diskDiameter = 18;
export const rectangleWidth = 8;
export const rectangleHeight = 16;
const diskArea = 3 * (diskDiameter / 2) ** 2;
const rectangleArea = rectangleWidth * rectangleHeight;

export function fluxProjectionAt(degrees: number) {
  const fraction = Math.sin(degrees * Math.PI / 180);
  return {
    fraction,
    square: squareSide ** 2 * fraction,
    disk: diskArea,
    rectangle: rectangleArea,
  };
}

const fluxProjectionExample: WorkedExample = {
  title: "Kareyi eğ, akıları tekrar sırala",
  prompt: "Şekildeki K karesi 16 cm kenarlı. L dairesinin çapı 18 cm, M dikdörtgeninin kenarları 8 ve 16 cm. L ve M aynı düzgün B alanına dik. K’nın düzlemi B ile 30° yapıyor. π = 3 al. Akı büyüklüklerini sırala.",
  strategy: "Alan doğrultusundan bakıldığında yüzeyin ne kadarının göründüğünü hesapla.",
  steps: [
    { label: "Gerçek alanlar", expression: "Aₖ = 256, Aₗ = 3·9² = 243, Aₘ = 8·16 = 128 cm²", explanation: "Daire alanına çapı değil, çapın yarısını koy." },
    { label: "Alana dik izdüşüm", expression: "K: 256·sin30° = 128 cm². L: 243 cm². M: 128 cm².", explanation: "30° alan ile K’nın düzlemi arasındadır. Normal ile açı 60° olur. Sinüs 30 ve kosinüs 60 aynı sonucu verir.", figureTitle: fluxProjectionTitle },
    { label: "Akıların sırası", expression: "|Φₗ| > |Φₖ| = |Φₘ|", explanation: "Üçüne de aynı alan büyüklüğü etki ettiğinden izdüşüm alanlarını sıralamak yeterli." },
  ],
  answer: "|Φₗ| > |Φₖ| = |Φₘ|.",
  check: "K’nın gerçek alanı daha büyük olsa da eğim, alana dik görünen alanını yarıya indirir.",
  pitfall: "Düzlemle verilen 30°’yi normal açısı sanıp cos30° kullanmak.",
};

export const fluxProjectionSupplement = {
  title: fluxProjectionTitle,
  figureTitle: fluxProjectionTitle,
  appendSection: true as const,
  paragraphs: [
    "Aynı düzgün manyetik alanda akının büyüklüğü alana dik görünen yüzey büyüklüğüyle orantılıdır. Yüzeye dik alan doğrultusunda bakarsan alanın tamamı görünür. Yüzey alan çizgilerine paralelse kenarını görürsün ve akı sıfırdır.",
    "Alanla düzlem arasındaki açı α ise dik izdüşüm büyüklüğü A·sin α’dır. Alanla yüzey normali arasındaki açı θ verilirse A·cos θ kullanılır. Buradaki açılar 0° ile 90° arasındadır ve akının büyüklüğünü karşılaştırıyoruz.",
  ],
  summary: "Akı büyüklüğü için alanla normal arasındaki açının kosinüsünü, alanla düzlem arasındaki açının sinüsünü kullan. Aynı B’de dik izdüşümleri sırala.",
  examples: [fluxProjectionExample],
};
