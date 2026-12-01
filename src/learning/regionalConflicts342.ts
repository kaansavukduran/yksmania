import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const arabIsraeliTimelineTitle = "Arap–İsrail savaşlarında çatışma, karar ve antlaşmayı ayır";
export const iranIraqTimelineTitle = "İran–Irak Savaşı’nda karar ve ateşkesi ayır";

type Event = {
  year: number;
  date: string;
  short: string;
  kind: string;
  text: string;
};

const arabIsraeliEvents: readonly Event[] = [
  { year: 1948, date: "1948", short: "İlk savaş", kind: "Savaş",
    text: "İsrail’in kuruluşu ve BM’nin Filistin için önerdiği taksim etrafındaki anlaşmazlık sırasında İsrail ile komşu Arap devletleri savaştı. Filistinlilerin geniş çaplı yerinden edilmesi bölgenin kalıcı sorunlarından biri oldu." },
  { year: 1956, date: "1956", short: "Süveyş Krizi", kind: "Kriz ve askerî müdahale",
    text: "Mısır Süveyş Kanalı’nı millîleştirdi. İsrail harekât başlattı, Birleşik Krallık ve Fransa müdahaleye katıldı. BM’nin ilk Acil Durum Gücü ateşkesi ve geri çekilmeyi izledi." },
  { year: 1967, date: "1967", short: "Altı Gün Savaşı", kind: "Savaş",
    text: "İsrail, savaş sonunda Sina, Gazze, Batı Şeria, Doğu Kudüs ve Golan üzerinde askerî denetim kurdu. BM Güvenlik Konseyi’nin 242 sayılı kararı geri çekilme, devletlerin güvenliği ve kalıcı barış için ilkeler ortaya koydu." },
  { year: 1973, date: "1973", short: "Ekim Savaşı", kind: "Savaş ve ateşkes çağrısı",
    text: "Mısır ve Suriye, 1967’de kaybedilen alanlar için İsrail’e karşı savaştı. BM Güvenlik Konseyi 338 sayılı kararla ateşkes ve 242 sayılı kararın uygulanmasını istedi." },
  { year: 1978, date: "17 Eylül 1978", short: "Camp David", kind: "Barış çerçevesi",
    text: "ABD’nin arabuluculuğuyla Mısır ve İsrail, daha sonra imzalanacak barış antlaşması için çerçeve üzerinde anlaştı." },
  { year: 1979, date: "26 Mart 1979", short: "Mısır–İsrail Antlaşması", kind: "İkili barış antlaşması",
    text: "Mısır ve İsrail Washington’da barış antlaşmasını imzaladı. Metin Sina’dan çekilme takvimini ve iki ülkenin ilişkilerini düzenledi." },
];

const iranIraqEvents: readonly Event[] = [
  { year: 1980, date: "22 Eylül 1980", short: "Savaşın başlaması", kind: "Savaş",
    text: "Irak İran’a saldırdı. Şattülarap su yolu üzerindeki sınır çekişmesi, bölgesel güç rekabeti ve 1979 İran Devrimi sonrasındaki gerilim savaşın arka planındaydı." },
  { year: 1987, date: "20 Temmuz 1987", short: "598 sayılı karar", kind: "Ateşkes çağrısı",
    text: "BM Güvenlik Konseyi savaşın durmasını ve birliklerin tanınan uluslararası sınırlara çekilmesini istedi. Tarafların uygulaması sonraki yıl başladı." },
  { year: 1988, date: "9 ve 20 Ağustos 1988", short: "Gözlem ve ateşkes", kind: "Ateşkesin uygulanması",
    text: "619 sayılı kararla 9 Ağustos’ta BM gözlem grubu kuruldu. Ateşkes 20 Ağustos’ta yürürlüğe girdi. Savaş iki ülkede ağır can kaybı ve yıkım bıraktı." },
];

function timeline(events: readonly Event[], ticks: readonly number[]): FigureDef {
  const start = ticks[0];
  const end = ticks[ticks.length - 1];
  const x = (year: number) => 0.9 + 9.4 * (year - start) / (end - start);
  return {
    alt: `Yılları soldan sağa ilerleyen zaman şeridi. ${start}–${end} aralığı. Seçilen olayın tarihi ve olay türü çizimin altında okunur.`,
    caption: "İleri ile olayları sırayla aç. Aynı uzunluktaki iki parça eşit yıl aralığı gösterir.",
    steps: events.map(({ short }) => short),
    draw: (_value, index) => {
      const event = events[index];
      return {
        els: [
          seg(v(x(start), 1.8), v(x(end), 1.8), { tone: "muted" }),
          ...ticks.map((year) => txt(v(x(year), 1.2), String(year), "c", { small: true })),
          ...events.map((point, i) => ball(v(x(point.year), 1.8), i === index ? 0.17 : 0.09, i === index ? "a" : "ink")),
          seg(v(x(event.year), 2.05), v(x(event.year), 2.65), { tone: "a" }),
          txt(v(x(start) - 0.65, 0.55), "", "c"),
          txt(v(x(end) + 0.65, 3), "", "c"),
        ],
        readout: [`${event.date} · ${event.short} · ${event.kind}. ${event.text}`],
      };
    },
  };
}

function eventTable(events: readonly Event[]): GuideSection["table"] {
  return {
    layout: "table",
    headers: ["Tarih", "Olay", "Türü"],
    rows: events.map(({ date, short, kind }) => [date, short, kind]),
  };
}

const treatyExample: WorkedExample = {
  title: "Barış çerçevesi ile antlaşma arasındaki farkı bul",
  prompt: "Bir belgede Mısır ve İsrail’in 1978’de barış için ortak çerçeve belirlediği, bir diğerinde 1979’da barış antlaşması imzaladığı yazıyor. İki belgeyi nasıl ayırırsın?",
  strategy: "Olayın tarihinden önce belgenin neyi düzenlediğine bak.",
  steps: [
    { label: "Çerçeveyi bul", explanation: "17 Eylül 1978 Camp David metinleri sonraki müzakere ve belge için ortak çerçeve oluşturdu.", figureTitle: arabIsraeliTimelineTitle },
    { label: "Antlaşmayı kontrol et", explanation: "26 Mart 1979’da imzalanan Mısır–İsrail Barış Antlaşması, iki ülkenin ilişkilerini ve Sina’dan çekilmeyi düzenledi." },
  ],
  answer: "1978 Camp David çerçevesi, 1979 Mısır–İsrail Barış Antlaşmasıdır.",
  check: "İlk olay müzakere, ikinci olay ikili antlaşma niteliğindedir.",
  pitfall: "Ateşkes çağrısını, müzakere çerçevesini ve antlaşma tarihini bir kabul etme.",
};

const ceasefireExample: WorkedExample = {
  title: "Karar yürürlüğe ne zaman girdi?",
  prompt: "BM’nin 598 sayılı kararı Temmuz 1987’ye, İran ile Irak’ın ateşkesi 20 Ağustos 1988’e aittir. Savaşın fiilen durduğu tarih için hangisini kullanırsın?",
  strategy: "Çağrının tarihiyle sahadaki uygulamanın tarihine ayrı bak.",
  steps: [
    { label: "Çağrıyı belirle", explanation: "598 sayılı karar, taraflardan ateşkes ve çekilme istedi.", figureTitle: iranIraqTimelineTitle },
    { label: "Yürürlüğü belirle", explanation: "Ateşkes 20 Ağustos 1988’de yürürlüğe girdi. BM gözlemcileri uygulamayı izlemek üzere görevlendirildi." },
  ],
  answer: "20 Ağustos 1988.",
  check: "1987 karar tarihi, 9 Ağustos 1988 gözlem grubunun kuruluşu, 20 Ağustos ise ateşkesin başlangıcıdır.",
  pitfall: "Gözlem grubunun kurulduğu günü ateşkesin başladığı gün diye işaretleme.",
};

export const arabIsraeliTimelineFigure = timeline(arabIsraeliEvents, [1948, 1956, 1967, 1979]);
export const iranIraqTimelineFigure = timeline(iranIraqEvents, [1980, 1984, 1988]);

export const regionalConflictSupplements = [
  {
    title: arabIsraeliTimelineTitle,
    figureTitle: arabIsraeliTimelineTitle,
    paragraphs: [
      "Arap–İsrail savaşları, farklı tarihlerde farklı devletlerin katıldığı çatışmalardır. 1948’de İsrail’in kuruluşu ve Filistin’in taksimi etrafındaki çatışma savaşla genişledi. 1956’da Süveyş Kanalı üzerindeki anlaşmazlık, Mısır ile İsrail’in yanı sıra Birleşik Krallık ve Fransa’yı da kapsadı.",
      "1967’de Altı Gün Savaşı sahadaki denetimi değiştirdi. 242 sayılı BM kararı bir barış çerçevesi önerdi. 1973’teki savaşın ardından çıkan 338 sayılı karar ateşkes ve 242’nin uygulanması çağrısı yaptı. 1978’de Camp David’de uzlaşılan çerçeve, 1979’daki Mısır–İsrail Barış Antlaşması’na giden adımlardan biriydi.",
    ],
    summary: "1967 ile 1973 savaşlarını, 242 ile 338 kararlarını ve Camp David ile 1979 ikili antlaşmasını ayrı tarih ve işlevlerle hatırla.",
    appendSection: true as const,
    table: eventTable(arabIsraeliEvents),
    examples: [treatyExample],
  },
  {
    title: iranIraqTimelineTitle,
    figureTitle: iranIraqTimelineTitle,
    paragraphs: [
      "Şattülarap, Dicle ile Fırat’ın birleşip Basra Körfezi’ne ulaştığı su yoludur. İran ve Irak bu su yolundaki sınır hakkında anlaşmazlık yaşadı. Bölgesel rekabet ve 1979 İran Devrimi sonrasındaki gerilim de savaşın bağlamındaydı. Irak 1980’de İran’a saldırdı.",
      "BM’nin 598 sayılı kararı Temmuz 1987’de ateşkes ve çekilme çağrısı yaptı. 619 sayılı kararla Ağustos 1988’de gözlem grubu kuruldu. Ateşkes 20 Ağustos’ta yürürlüğe girdi. Ağır can kaybı, yıkım ve ekonomik yük savaşın iki ülke üzerindeki başlıca sonuçlarındandı.",
    ],
    summary: "1980 savaşın başlangıcı, 1987 karar, 1988 gözlem ve ateşkesin uygulamaya geçişidir.",
    appendSection: true as const,
    table: eventTable(iranIraqEvents),
    examples: [ceasefireExample],
  },
];
