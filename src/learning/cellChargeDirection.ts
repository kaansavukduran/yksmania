import type { WorkedExample } from "./guides/types";

export const dryCellTitle = "Kuru pil kesitinden dış devreyi oku";
export const rechargeableCellTitle = "Akü şarj olurken akım hangi yöne döner?";
export const rechargeableExampleTitle = "Akünün artı ucuna giren akım";

export function rechargeableCellDirection(charging: boolean) {
  return charging
    ? { conventional: "Dış akım akünün + ucuna girer.", energy: "Enerji şarj cihazından aküye aktarılır." }
    : { conventional: "Dış akım akünün + ucundan çıkar.", energy: "Enerji aküden dış devreye aktarılır." };
}

const example: WorkedExample = {
  title: rechargeableExampleTitle,
  prompt: "Yeniden doldurulabilir bir akünün artı ucuna dış devreden akım giriyor. Akü enerji alıyor mu, veriyor mu?",
  strategy: "Akım oku artı uca giriyor mu, artı uçtan çıkıyor mu? Şekilde önce bu bağlantıyı izle.",
  steps: [
    { label: "Akım okunu izle", expression: "Dış devre → akünün + ucu", explanation: "Ok gövdeye doğru. Akü bu durumda enerji alan alıcıdır.", figureTitle: rechargeableExampleTitle },
    { label: "Enerji yönünü yaz", expression: "Şarj cihazı → akü", explanation: "Yeniden doldurulabilir aküye aktarılan enerjinin bir bölümü kimyasal olarak depolanır." },
  ],
  answer: "Akü enerji alıyor. Akım yönü şarj durumuna karşılık gelir.",
  check: "Aynı akü lambayı beslerken dış akım artı uçtan çıkar. Şarjda artı uca girer.",
  pitfall: "Birbirine zıt akım oklarına bakıp + ve − uçların yer değiştirdiğini düşünme.",
};

export const dryCellSupplement = {
  title: dryCellTitle,
  figureTitle: dryCellTitle,
  paragraphs: [
    "Çinko-karbon kuru pilinde çinko gövde deşarj sırasında eksi uç ve anottur. Çinko yükseltgenirken elektron açığa çıkar. Ortadaki grafit çubuk artı uca bağlı akım toplayıcıdır. Çevresindeki karışım katot bölgesidir.",
    "Elektrolit iyonların pilin içinde yük taşımasını sağlar. Dış devrenin metal telindeki elektronlar eksi uçtan artı uca hareket eder. İçteki iyon yolu dıştaki elektron yolundan ayrıdır.",
  ],
  table: {
    headers: ["Yer", "Deşarj sırasında işlev"],
    rows: [
      ["Çinko gövde", "Eksi uç, anot. Elektron verir."],
      ["Grafit çubuk", "Artı uçla bağlantı. Akımı toplar."],
      ["Katot bölgesi ve elektrolit", "Katot tepkimesi ve içeride iyon taşınması."],
    ],
  },
  appendSection: true as const,
};

export const rechargeableCellSupplement = {
  title: rechargeableCellTitle,
  figureTitle: rechargeableCellTitle,
  paragraphs: [
    "Deşarjda akü bir lambaya enerji verir. Geleneksel akım dış devreye artı uçtan çıkar. Şarjda uygun bir şarj cihazı ters yönlü akım oluşturur ve bu kez akım akünün artı ucuna girer. Uç işaretleri iki çizimde aynı kalır.",
    "Şarjda verilen enerjinin bir bölümü kimyasal depoya döner. Bu karşılaştırma şarj edilebilir aküler içindir. Çinko-karbon kuru pil farklı bir pil türüdür.",
  ],
  summary: "Deşarjda akım artı uçtan çıkar. Şarjda artı uca girer. Aynı iki terminali izle.",
  table: {
    headers: ["Durum", "Artı uçtaki akım", "Enerji yönü"],
    rows: [false, true].map(charging => {
      const { conventional, energy } = rechargeableCellDirection(charging);
      return [charging ? "Şarj" : "Deşarj", conventional, energy];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
