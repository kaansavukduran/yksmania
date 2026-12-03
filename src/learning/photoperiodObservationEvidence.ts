import type { GuideSection } from "./guides/types";

export const nightComparisonTitle = "Çilek ve hardal için geceyi karşılaştır";
export const photoperiodTypesTitle = "Kısa gün, uzun gün ve gün nötr bitkiler";
export const strawberryLeavesTitle = "Çilekte yaprak dönemi";
export const strawberryFlowersTitle = "Çilekte çiçeklenme";
export const mustardSeedlingTitle = "Hardalda genç yapraklar";
export const mustardFlowersTitle = "Hardalda çiçeklenme";

type TimeSpan = [start: number, end: number, light: boolean];
type NightExample = { name: string; segments: TimeSpan[] };
const threshold = 10;
export const nightExamples: NightExample[] = [
  { name: "Kısa gece", segments: [[0, 16, true], [16, 24, false]] },
  { name: "Uzun gece", segments: [[0, 10, true], [10, 24, false]] },
  { name: "Işıkla bölünen gece", segments: [[0, 10, true], [10, 17, false], [17, 17.5, true], [17.5, 24, false]] },
];
const hours = (value: number) => value.toLocaleString("tr-TR");

export function describeNight(example: NightExample) {
  const dark = example.segments.filter(([, , light]) => !light).map(([start, end]) => end - start);
  const longest = Math.max(...dark);
  const darkText = dark.map(hours).join(" ve ");
  return {
    darkText,
    longest,
    lengthText: `Kesintisiz en uzun karanlık: ${hours(longest)} saat.`,
    strawberry: longest > threshold,
    mustard: longest < threshold,
  };
}

const photoperiodTypes: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Çiçeklenme grubu", "Uygun ışık düzeni", "Örnek"],
  rows: [
    ["Kısa gün", "Yeterince uzun ve kesintisiz gece çiçeklenmeye hazırlığı destekler.", "Bazı mevsimlik çilekler ve kasımpatı çeşitleri"],
    ["Uzun gün", "Uygun koşullarda kısa gece veya uzun aydınlık dönem çiçeklenmeye hazırlığı destekler.", "Beyaz hardal, bazı tahıllar ve marul çeşitleri"],
    ["Gün nötr", "İncelenen koşullarda çiçeklenme tek bir gün uzunluğuna bağlı değildir.", "Bazı domates çeşitleri"],
  ],
};

export const photoperiodObservationSupplements = [
  {
    title: nightComparisonTitle, figureTitle: nightComparisonTitle, paragraphs: [
      "Fotoperiyot, 24 saatlik döngüde aydınlık süresidir. Fotoperiyodizm, bitkinin aydınlık ve karanlık düzenine verdiği gelişim yanıtıdır. Çiçeklenme, bazı tomurcukların dinlenmeye geçişi ve bazı türlerde çimlenme mevsim koşullarıyla ilişkilendirilebilir.",
      "MEBİ örneğinin karşılaştırmasını üç 24 saatlik şeritte izle. Açık renk aydınlık, koyu renk karanlık. Kesintisiz en uzun karanlığı hesapla. Bölünen örnekte yarım saatlik ışık 17. saatte başlar ve karanlığı 7 ve 6,5 saatlik parçalara ayırır.",
      "Bu öğretim modelinde örnek kısa gün çileği için 10 saatten uzun, uzun gün hardalı için 10 saatten kısa kesintisiz gece uygun sayılır. Bu eşik iki tür için ölçülmüş genel bir değer değildir. Gece darbesinin etkisi zamanına, dalga boyuna, şiddetine ve türe göre değişebilir.",
    ], appendSection: true as const,
    summary: "Kesintisiz en uzun geceyi bul. Örnek çilek uzun kesintisiz, örnek hardal kısa kesintisiz gece koşuluyla eşleşir. Gece arası ışık, toplam karanlığın parçalanmasına neden olur.",
  },
  {
    title: photoperiodTypesTitle, paragraphs: [
      "Kısa gün ve uzun gün terimleri, gündüzün her zaman geceden kısa veya uzun olduğu anlamına gelmez. Bitkinin kritik aralığıyla karşılaştırılır. Soğuk, bitkinin gelişim yaşı ve çeşit de çiçeklenme zamanını değiştirebilir.",
      "Gün nötr tanımı fotoperiyotla ilgili bir sınıflamadır. Gün nötr bitkiler büyümek için yine ışığa ve türüne uygun çevre koşullarına ihtiyaç duyar. Bütün çilek çeşitleri aynı çiçeklenme grubuna girmez.",
    ], table: photoperiodTypes, appendSection: true as const,
    summary: "Kısa ve uzun gün terimlerini bitkinin kritik koşuluna göre oku. Gün nötr bitkilerin çiçeklenmesi diğer çevre koşullarına bağlı olabilir.",
  },
  {
    title: strawberryLeavesTitle, figureTitle: strawberryLeavesTitle, paragraphs: [
      "Bahçe çileğinin bu büyüme kaydında üç yaprakçıklı yeşil yapraklar görünür. Fotoğraf, aydınlık ve karanlık süreleri karşılaştırılmış bir deney değildir. Çiçek gözlemini sonraki kareyle karşılaştır.",
    ], appendSection: true as const,
    summary: "Karede çileğin yaprakları görünür. Çiçeklenme koşulunu 24 saatlik deney modelinden incele.",
  },
  {
    title: strawberryFlowersTitle, figureTitle: strawberryFlowersTitle, paragraphs: [
      "Bahçe çileğinin büyüme dizisinin bu karesinde beyaz çiçekler açılmış. Bazı mevsimlik çeşitlerde kısa fotoperiyot çiçeklenmeye hazırlığı destekler. Tek bir çiçek fotoğrafıyla çeşidin kritik gece süresi ölçülemez.",
    ], appendSection: true as const,
    summary: "Beyaz çiçekler, yapraklardan ayrı bir gelişim evresini gösterir. Çiçeklenmeye hazırlık, ışık düzeni ve sıcaklığın ortak etkisine bağlı olabilir.",
  },
  {
    title: mustardSeedlingTitle, figureTitle: mustardSeedlingTitle, paragraphs: [
      "Beyaz hardalın genç fidesinde yuvarlağa yakın çenekler ve ilk gerçek yapraklar görülür. Bu fide fotoğrafı, uzun veya kısa gecede yetiştirildiği ölçülmüş bir kontrol grubu değildir.",
    ], appendSection: true as const,
    summary: "Beyaz hardalın genç fide görünümü. Henüz çiçek görünmez.",
  },
  {
    title: mustardFlowersTitle, figureTitle: mustardFlowersTitle, paragraphs: [
      "Bu beyaz hardal fotoğrafında sarı çiçekler sapların ucunda kümelenmiş. Beyaz hardal, uygun koşullarda uzun aydınlık dönemin çiçeklenmeye hazırlığı uyarabildiği bir uzun gün örneğidir. Fotoğraftaki bitkilerin gün uzunluğu ölçülmemiştir.",
    ], appendSection: true as const,
    summary: "Çiçekli beyaz hardalın salkımını gözle. Gece uzunluğunun etkisini ayrı olarak modelde karşılaştır.",
  },
];
