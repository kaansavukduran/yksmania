import type { WorkedExample } from "./guides/types";

export const tacomaTwistingPhotoTitle = "Tacoma köprüsünde tablanın burulması";
export const tacomaCollapsePhotoTitle = "Tacoma köprüsünün çöküşü";
export const selimiyeDomePhotoTitle = "Selimiye Camii’nin iç yüzeyleri";
export const roomReflectionTitle = "Doğrudan ses ve ilk duvar yansıması";
export const roomReflectionExampleTitle = "Yankının gecikmesi kaç milisaniye?";

const listenerDistanceM = 4;
const soundSpeedMPerS = 343;

export function roomReflection(wallDistanceM: number) {
  const directPathM = listenerDistanceM;
  const reflectedPathM = 2 * Math.hypot(listenerDistanceM / 2, wallDistanceM);
  const directMs = directPathM / soundSpeedMPerS * 1000;
  const reflectedMs = reflectedPathM / soundSpeedMPerS * 1000;
  return { directPathM, reflectedPathM, directMs, reflectedMs, delayMs: reflectedMs - directMs };
}

export const roomReflectionExample: WorkedExample = {
  title: roomReflectionExampleTitle,
  prompt: "Düz duvarın 3 m önünde bir ses kaynağı ve bir dinleyici var. Aralarında 4 m var. Sesin sürati 343 m/s. Duvardan bir kez yansıyan ses, doğrudan sesten ne kadar sonra gelir?",
  strategy: "İki yolun uzunluklarını karşılaştır. Süre farkı, yol farkının ses süratine bölümüdür.",
  steps: [
    { label: "İki yolu bul", expression: "Doğrudan 4 m; yansıyan 2√(2² + 3²) ≈ 7,21 m", explanation: "Düz duvara aynı uzaklıktaki kaynak ve dinleyici için yansıma noktası, duvar üzerinde ikisinin tam ortasına denk gelir.", figureTitle: roomReflectionTitle },
    { label: "Gecikmeyi hesapla", expression: "Δt = (7,21 − 4) / 343 ≈ 0,0094 s = 9,4 ms", explanation: "İki ses aynı havada hareket ediyor. Yansıyan sesin daha uzun yolu, süre farkını oluşturur." },
  ],
  answer: "İlk duvar yansıması yaklaşık 9,4 ms sonra gelir.",
  check: "Doğrudan yol yaklaşık 11,7 ms, yansımalı yol yaklaşık 21,0 ms sürer. Süre farkı hesaplanırken yuvarlanmamış değerler kullanılır.",
  pitfall: "Yansıyan sesin çıkıştan itibaren geçen süresiyle, doğrudan sesten sonraki gecikmesini karıştırma.",
};

export const acousticObservationSupplements = [
  {
    title: tacomaTwistingPhotoTitle,
    figureTitle: tacomaTwistingPhotoTitle,
    appendSection: true as const,
    paragraphs: [
      "1940 Tacoma Narrows Köprüsü’nün arşiv karelerinde yolun iki kenarının farklı yüksekliklere geldiği görülüyor. Aynı kesitte bir kenar yükselirken öteki alçalabilir. Bu hareket burulmadır.",
      "Washington eyaleti ulaşım kurumuna göre başlıca açıklama, rüzgârla yapı hareketinin birbirini kuvvetlendirebildiği aerodinamik burulma kararsızlığıdır. İki diyapazon modelinde ikinci diyapazonu, frekansı baştan belirlenmiş bir dış kaynak sürer. Köprüde tablanın hareketi, çevresindeki hava akışını da değiştirir.",
    ],
    summary: "Diyapazonda dış uyarının frekansını doğal frekansla karşılaştır. Tacoma arşiv karelerinde burulmayı gözle. Köprüde hava akışı ile tablanın hareketi birbirini etkiler.",
  },
  {
    title: tacomaCollapsePhotoTitle,
    figureTitle: tacomaCollapsePhotoTitle,
    appendSection: true as const,
    paragraphs: ["Bu arşiv karesinde tablanın bir bölümü kopup suya doğru düşüyor. Burulmanın ne kadar büyüdüğünü incelemek için önceki kare dizisini kullan. Mekanizmayı değerlendirmek için karelerin yanında hareket ölçümleri ve rüzgâr tüneli denemeleri de gerekir."],
    summary: "Kare kopan tablayı gösterir. Hareketi anlayabilmek için önceki kareleri ve yapı incelemelerini birlikte kullan.",
  },
  {
    title: selimiyeDomePhotoTitle,
    figureTitle: selimiyeDomePhotoTitle,
    appendSection: true as const,
    paragraphs: ["Edirne’deki Selimiye Camii’nin bu fotoğrafında ana kubbe ve çevresindeki kavisli yüzeyler görülüyor. Bir iç mekânda yüzeylerin biçimi yansıyan sesin yollarını etkiler. Malzemeler, dinleyici konumu ve doluluk da duyulan sonucu değiştirir.", "Fotoğraftan yüzey biçimini incele. Bir sonraki çizimde tek bir düz duvarın yansımasını hesaplayarak geometriyle ses yolu arasındaki ilişkiyi gör."],
    summary: "Kubbenin ve diğer yüzeylerin biçimi yansıma yollarını etkiler. Sesin süresi ve şiddeti için ölçüm verisi gerekir.",
  },
  {
    title: roomReflectionTitle,
    figureTitle: roomReflectionTitle,
    appendSection: true as const,
    paragraphs: [
      "Bir kaynaktan çıkan ses kulağa doğrudan ve yüzeylerden yansımış yollarla gelebilir. Sert tek bir düz duvarı ele al. Kaynak ile dinleyici arasındaki 4 m sabit. Duvar ikisine eşit uzaklıkta.",
      "Duvar uzaklaştıkça ilk yansımanın yolu uzar. Bu yüzden yansıyan ses, doğrudan sesten daha geç gelir. Yankının ayrı bir ses olarak duyulması; gecikmeye, seslerin süre ve güçlerine, diğer yansımalara bağlıdır.",
      "Bu çizim ölçülebilir tek yansımayı gösteren örnek bir salon modelidir. Duyulması istenen konuşma ya da müziğe karışan sesler gürültü oluşturabilir. Gerçek salonlarda yansıma ve soğurmayı birlikte değerlendir.",
    ],
    summary: "Doğrudan ve yansımalı yolları ayrı ölç. Yansıma gecikmesi, yol farkı bölü ses süratidir. Çizim tek düz duvar içindir.",
    examples: [roomReflectionExample],
  },
];
