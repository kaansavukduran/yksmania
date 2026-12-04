import type { WorkedExample } from "./guides/types";

export const carbonEnergyTitle = "Işık, kimyasal enerji ve karbonu ayrı dene";
export const carbonEnergyCases = [
  { name: "Her iki enerji kaynağı var", light: true, chemical: true, carbon: true },
  { name: "Işığı kapat", light: false, chemical: true, carbon: true },
  { name: "Kimyasal enerji desteğini kes", light: true, chemical: false, carbon: true },
  { name: "CO₂ girişini kapat", light: true, chemical: true, carbon: false },
] as const;

export function carbonAssimilation(light: boolean, chemical: boolean, carbon: boolean) {
  return { photo: light && carbon, chemo: chemical && carbon };
}

export const carbonEnergyTable = {
  headers: ["Özellik", "Oksijenli fotosentez örneği", "Kemosentez örneği"],
  rows: [
    ["Üretilen madde", "Organik madde", "Organik madde"],
    ["Karbon kaynağı", "CO₂", "CO₂"],
    ["İlk enerji girdisi", "Pigmentlerin soğurduğu ışık", "İnorganik maddenin oksidasyonu"],
    ["Elektron aktarımı", "Işık enerjisiyle beslenen aktarım", "Kimyasal tepkimeyle beslenen aktarım"],
    ["O₂’nin rolü", "Işığa bağlı tepkimelerde sudan O₂ açığa çıkar", "Oksijenli nitrifikasyon örneğinde O₂ tüketilir"],
    ["Ortak araçlar", "Enzimler ve ATP", "Enzimler ve ATP"],
    ["Karanlıkta sürekli üretim", "Işığa bağlı enerji girişi kesilir", "Kimyasal koşullar ve CO₂ uygunsa sürebilir"],
  ],
  layout: "table" as const,
};

export const carbonEnergyExample: WorkedExample = {
  title: "Işık kapanınca iki üretim yolunu karşılaştır",
  prompt: "Bir modelde oksijenli fotosentez yapan canlı ile kimyasal enerjiyle organik madde üreten canlı yan yana. İkisine de CO₂ geliyor. Diğer gereksinimler için uygun koşullar sürerken ışık kesiliyor. Hangi üretim sürebilir?",
  strategy: "İki yolun ilk enerji kaynağına ve ortak karbon kaynağına ayrı bak.",
  steps: [
    { label: "Işık yolunu izle", explanation: "Fotosentez örneğinde ışığa bağlı enerji girişi durur. Var olan taşıyıcılar kısa süre kullanılabilir. Burada karanlıkta sürekli üretim beklenmez.", figureTitle: carbonEnergyTitle },
    { label: "Kimyasal yolu izle", explanation: "İnorganik verici ve uygun alıcı hâlâ varsa kimyasal dönüşüm enerji sağlayabilir. CO₂’nin karbonu organik maddeye bağlanabilir." },
    { label: "Karbon kaynağını da denetle", explanation: "CO₂ kesilseydi bu iki örnekte de yeni karbon bağlanamazdı. Enerji kaynağı organik maddenin karbonu yerine geçmez." },
  ],
  answer: "Kemosentez, uygun kimyasal koşullar ve CO₂ sağlandığında sürebilir.",
  check: "Yalnız kimyasal desteği kesip ışığı açık bırakırsan bu kez fotosentez yolunun koşulları devam eder.",
  pitfall: "Karanlıkta üretim yapabilmeyi bütün koşullardan bağımsız sanma.",
};
