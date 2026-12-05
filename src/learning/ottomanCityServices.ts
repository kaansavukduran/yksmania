import type { GuideSection, WorkedExample } from "./guides/types";
import { seg, txt, v, type El, type FigureDef, type Tone } from "./sectionFigures/figureKit";
import { node } from "./sectionFigures/historyFigures059Kit";

export const ottomanCityServicesTitle = "Şehir dönüşümü: fetih, imar ve gündelik yaşam";
export const ottomanCityServicesSource = "https://ogmmateryal.eba.gov.tr/panel/upload/files/1cjgg2wctnl.pdf#page=3";

const services = [
  { name: "Cami", x: 2.35, y: 4.72, tone: "b", service: "İbadet", detail: "Cemaatin bir araya geldiği ibadet mekânıdır. Çevresindeki diğer yapılarla birlikte mahalle hayatının bir parçasıdır." },
  { name: "Medrese", x: 9.45, y: 4.05, tone: "c", service: "Eğitim", detail: "Öğretimi düzenler. Ders verilen bir yapının bulunması, vakıf finansmanının ayrıntılarını göstermeye yetmez." },
  { name: "İmaret", x: 2.35, y: 3.02, tone: "a", service: "Yemek ve yardım", detail: "Yemek ve yardım hizmeti sunabilir. Bu hizmetin gideri için hangi gelirin ayrıldığını kayıt üzerinden araştır." },
  { name: "Çarşı", x: 9.45, y: 2.16, tone: "b", service: "Üretim ve alışveriş", detail: "Esnafın ürün veya hizmetini sunduğu çevredir. Dükkân geliri, belgede ayrıldığı açıkça yazılıysa başka bir hizmeti de destekleyebilir." },
  { name: "Hamam", x: 2.35, y: 1.32, tone: "warn", service: "Yıkanma ve gündelik kullanım", detail: "Mahallenin gündelik ihtiyaçlarına yönelik bir yapıdır. Yakın konum, bütün yapıların aynı yılda kurulduğunu göstermez." },
] satisfies { name: string; x: number; y: number; tone: Tone; service: string; detail: string }[];

export const ottomanCityServicesFigure: FigureDef = {
  caption: "Bir yapı seç. Mahallede hangi gündelik ihtiyaca karşılık geldiğini gör.",
  alt: "Mahalle başlığına cami, medrese, imaret, çarşı ve hamam bağlanır. Yerleşim, hizmet ilişkilerini gösterir.",
  source: { label: "OGM Tarih 10 · Fetihle gelen dönüşüm", url: ottomanCityServicesSource },
  picks: services.map(({ name, service, detail }) => ({ label: name, title: service, detail: [detail] })),
  draw: (_value, _step, pick) => {
    const center = 5.9;
    const width = 3.6;
    const selected = pick === undefined ? undefined : services[pick];
    const els: El[] = [
      ...node(v(center, 6.0), 4.3, 0.95, "Mahalle", "muted", { small: false }),
      seg(v(center, 5.45), v(center, 1.32), { tone: "muted" }),
    ];
    for (const [index, entry] of services.entries()) {
      const on = index === pick;
      const near = entry.x < center ? entry.x + width / 2 : entry.x - width / 2;
      els.push(seg(v(center, entry.y), v(near, entry.y), { tone: on ? "a" : "muted" }));
      els.push(...node(v(entry.x, entry.y), width, 1.04, entry.name, entry.tone, { on, pick: index, small: false }));
    }
    els.push(txt(v(0, 6.7), " ", "c"), txt(v(11.8, 0.53), " ", "c"));
    return {
      els,
      readout: [selected ? `${selected.name}: ${selected.service}.` : "Yerleşim şeması beş hizmeti aynı mahallede gösteriyor."],
    };
  },
};

export const ottomanCityServicesExample: WorkedExample = {
  title: "Beş yapı bir mahallenin hangi ihtiyacını karşılar?",
  prompt: "Bir şehir kaydı cami, medrese, imaret, çarşı ve hamamı aynı çevrede sayıyor. İmaretin gideri için dükkân kirasının ayrıldığını da belirtiyor. Hangi hizmetler ve hangi finansman bağı belgelenmiş?",
  strategy: "Yapıların işini ayrı yaz. Gelir bağı için kayıttaki açık tahsis cümlesini bul.",
  steps: [
    { label: "İşlevleri ayır", explanation: "Yapılar ibadet, eğitim, yemek ve yardım, alışveriş ve yıkanma gibi farklı ihtiyaçlara karşılık geliyor.", figureTitle: ottomanCityServicesTitle },
    { label: "Gelirin izini sür", explanation: "Dükkân kirası, imarete açıkça ayrılmış gelir. İmaret bu gelirle yemek ve yardım hizmetini sürdürebilir." },
    { label: "Kanıtın sınırını çiz", explanation: "Kayıt beş yapının aynı tarihte kurulduğunu veya bütün giderlerinin tek gelirden karşılandığını söylemiyor." },
  ],
  answer: "Hizmet ağı çeşitleniyor. Belgelenen finansman bağı dükkân kirasından imarete gidiyor.",
  check: "Bir başka yapı için aynı gelir bağını kurabilmek adına belgede hangi ek bilgi gerekir?",
  pitfall: "Yapıların bir arada bulunmasını aynı kurucu, tarih veya gelir belgesi saymak.",
};

export const ottomanCityServicesSection: GuideSection & { summary: string; examples: WorkedExample[] } = {
  title: ottomanCityServicesTitle,
  figureTitle: ottomanCityServicesTitle,
  paragraphs: [],
  summary: "Mahallede ibadet, eğitim, sosyal yardım, alışveriş ve gündelik bakım ayrı hizmetlerdir. Her yapının kurucusu ve geliri kendi kaydından doğrulanır.",
  table: {
    headers: ["Yapı", "Mahalledeki işlevi"],
    rows: services.map(({ name, service }) => [name, service]),
    rowHeaders: true,
    layout: "table",
  },
  examples: [ottomanCityServicesExample],
};
