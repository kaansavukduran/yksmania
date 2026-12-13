export const meterBoardTitle = "Aynı iki direnci yeniden bağlayınca ölçü aleti ne gösterir?";
export type Wiring = "series" | "parallel";
export type Meter = "current" | "voltage";
export type Site = "source" | "r1" | "r2";
export const supply = 4.5;
export const resistors = {r1:150,r2:300} as const;
export const sites: readonly Site[] = ["source","r1","r2"];
export const wiringNames = {series:"Seri",parallel:"Paralel"};
export const meterNames = {current:"Ampermetre",voltage:"Voltmetre"};
export function siteName(site: Site, meter: Meter) {
  if (site==="source") return meter==="current" ? "Ana kol" : "Kaynak uçları";
  return site==="r1" ? "R₁ · 150 Ω" : "R₂ · 300 Ω";
}
export function boardReading(wiring: Wiring) {
  const {r1,r2} = resistors;
  const equivalent = wiring==="series" ? r1+r2 : (r1*r2)/(r1+r2);
  const source = 1000*supply/equivalent;
  const current = {
    source, r1: wiring==="series" ? source : 1000*supply/r1, r2: wiring==="series" ? source : 1000*supply/r2,
  };
  const voltage = {source:supply, r1:current.r1*r1/1000, r2:current.r2*r2/1000};
  return {equivalent,current,voltage};
}
const decimal = new Intl.NumberFormat("tr-TR",{maximumFractionDigits:2});
export function meterDisplay(wiring: Wiring, meter: Meter, site: Site) {
  return decimal.format(boardReading(wiring)[meter][site])+(meter==="current" ? " mA" : " V");
}
export const meterBoardSupplement = {
  title: meterBoardTitle, figureTitle: meterBoardTitle, appendSection: true as const,
  paragraphs: [
    "Okulun deney panosunda 4,5 V’luk pil kutusu, 150 Ω ve 300 Ω değerinde iki direnç var. Aynı parçaları önce bir akım yolu oluşturacak biçimde, sonra iki ayrı kol oluşturacak biçimde bağla. 300 Ω’luk dirençteki akımı ve gerilimi iki durumda karşılaştır.",
    "Modelde tellerin ve ampermetrenin direnci sıfır, voltmetrenin direnci sonsuzdur. Ampermetre ölçülecek akımın yoluna girer. Voltmetrenin uçları ölçülen elemanın iki ucuna değer. İdeal pil kutusu her iki bağlantıda da 4,5 V sağlar.",
  ],
  summary: "Seride eşdeğer direnç 450 Ω, ana akım 10 mA, direnç gerilimleri 1,5 ve 3 V olur. Paralelde eşdeğer direnç 100 Ω, ana akım 45 mA’dır. Her dirençte 4,5 V vardır, kollardan sırasıyla 30 ve 15 mA geçer.",
  recall: [{
    prompt: "Paralel düzende 300 Ω’luk direncin ampermetresi 15 mA gösteriyorsa ana koldaki ampermetre neden daha büyük bir değer gösterir?",
    answer: "Ana koldan her iki direncin akımı geçer. 150 Ω kolundaki 30 mA ile 300 Ω kolundaki 15 mA birleşince ana koldan 45 mA geçer.",
  }],
};
