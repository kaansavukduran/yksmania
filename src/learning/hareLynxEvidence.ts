import type { GuideSection } from "./guides/types";

export const hareLynxTitle = "Tavşan ve vaşak kayıtlarını aynı yıllarda oku";

type TradeRecord = readonly [year: number, hare: number, lynx: number];

// Hudson’s Bay Company trade counts, as reissued in the documented tsibbledata pelt series.
export const hareLynxRecords: readonly TradeRecord[] = [
  [1845, 19580, 30090],
  [1846, 19600, 45150],
  [1847, 19610, 49150],
  [1848, 11990, 39520],
  [1849, 28040, 21230],
  [1850, 58000, 8420],
  [1851, 74600, 5560],
  [1852, 75090, 5080],
  [1853, 88480, 10170],
  [1854, 61280, 19600],
  [1855, 74670, 32910],
  [1856, 88060, 34380],
  [1857, 68510, 29590],
  [1858, 32190, 21300],
  [1859, 12640, 13690],
  [1860, 21490, 7650],
  [1861, 30350, 4080],
  [1862, 2180, 4090],
  [1863, 152650, 14330],
  [1864, 148360, 38220],
  [1865, 85810, 60780],
  [1866, 41410, 70770],
  [1867, 14750, 72770],
  [1868, 2280, 42680],
  [1869, 5910, 16390],
  [1870, 9950, 9830],
  [1871, 10440, 5800],
  [1872, 70640, 5260],
  [1873, 50120, 18910],
  [1874, 50130, 30950],
  [1875, 101250, 31180],
  [1876, 97120, 46340],
  [1877, 86510, 45770],
  [1878, 72170, 44150],
  [1879, 38320, 36330],
  [1880, 10110, 12030],
  [1881, 7740, 12600],
  [1882, 9670, 18340],
  [1883, 43120, 35140],
  [1884, 52210, 43770],
  [1885, 134850, 65690],
  [1886, 134860, 79350],
  [1887, 103790, 51650],
  [1888, 46100, 32590],
  [1889, 15030, 22450],
  [1890, 24200, 16160],
  [1891, 41650, 14120],
  [1892, 52340, 20380],
  [1893, 53780, 33330],
  [1894, 70400, 46000],
  [1895, 85810, 51410],
  [1896, 56690, 46430],
  [1897, 16590, 33680],
  [1898, 6160, 18010],
  [1899, 2300, 8860],
  [1900, 12820, 7130],
  [1901, 4720, 9470],
  [1902, 4730, 14860],
  [1903, 37220, 31470],
  [1904, 69720, 60570],
  [1905, 57780, 63510],
  [1906, 28680, 54700],
  [1907, 23370, 6300],
  [1908, 21540, 3410],
  [1909, 26340, 5440],
  [1910, 53100, 11650],
  [1911, 68480, 20350],
  [1912, 75580, 32880],
  [1913, 57920, 39550],
  [1914, 40970, 43360],
  [1915, 24950, 40830],
  [1916, 12590, 30360],
  [1917, 4970, 17180],
  [1918, 4500, 6820],
  [1919, 11210, 3190],
  [1920, 56600, 3520],
  [1921, 69630, 9940],
  [1922, 77740, 20300],
  [1923, 80530, 31990],
  [1924, 73380, 42360],
  [1925, 36930, 49080],
  [1926, 4640, 53990],
  [1927, 2540, 52250],
  [1928, 1800, 37700],
  [1929, 2390, 19140],
  [1930, 4230, 6980],
  [1931, 19520, 8310],
  [1932, 82110, 16010],
  [1933, 89760, 24820],
  [1934, 81660, 29700],
  [1935, 15760, 35400],
];

const number = new Intl.NumberFormat("tr-TR");
export const formatPeltCount = (count: number) => number.format(count);

const peaks: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["İncelenen aralık", "Tavşan tepesi", "Vaşak tepesi", "Aradaki süre"],
  rows: [[1858, 1870], [1881, 1890]].map(([start, end]) => {
    const records = hareLynxRecords.filter(([year]) => year >= start && year <= end);
    const harePeak = records.reduce((peak, record) => record[1] > peak[1] ? record : peak);
    const lynxPeak = records.reduce((peak, record) => record[2] > peak[2] ? record : peak);
    const lag = lynxPeak[0] - harePeak[0];
    return [
      `${start}–${end}`,
      `${harePeak[0]} · ${formatPeltCount(harePeak[1])}`,
      `${lynxPeak[0]} · ${formatPeltCount(lynxPeak[2])}`,
      lag === 0 ? "Aynı yıl" : `${lag} yıl`,
    ];
  }),
};

export const hareLynxSupplements = [
  {
    title: hareLynxTitle,
    figureTitle: hareLynxTitle,
    appendSection: true as const,
    table: peaks,
    paragraphs: [
      "Kuzey Amerika kar ayakkabılı tavşanı ile Kanada vaşağına ait tarihsel serileri karşılaştır. Grafikte, yıllara göre ticarete kaydedilen kürkler aynı sayı ölçeğinde gösterilir. Ticaret kaydı yaban hayatı sayımı yerine kullanılamaz. Avlanma çabası ve ticaret koşulları da kaydedilen miktarı etkileyebilir.",
      "Önce 1858–1870, sonra 1881–1890 aralığına bak. Bir aralıkta iki tepe arasında dört yıl vardır. Diğerinde her iki kayıt da aynı yılda en yüksektir. Av bolluğu avcının besinini değiştirebilir. Gecikmenin uzunluğu her döngüde aynı kalmaz.",
    ],
    summary: "Tepe yıllarını aynı zaman ekseninden oku. Gözlenen sıra, etkileyen bütün nedenleri tek başına vermez.",
  },
  {
    title: "Av ve avcıda benzer görünüş farklı işe yarayabilir",
    appendSection: true as const,
    paragraphs: [
      "Birçok avcı avını duyu organlarıyla bulur. Çukur engerekleri, sıcaklığa duyarlı özel çukurlarıyla çevredeki ısı farklarını algılayabilir. Av canlısı görünürlüğünü azaltabilir, kaçabilir ya da mekanik ve kimyasal savunma kullanabilir.",
      "Arıya benzer bir çiçek sineği görünüşüyle avcıyı caydırabilir. Timsah kapan kaplumbağasının dilindeki solucan benzeri uzantı ise avı kendine yaklaştırabilir. İlkinde korunma, ikincisinde av çekme işi vardır. Her iki durumda da taklidin kimin davranışını etkilediğini sor.",
    ],
    summary: "Kamuflaj görünürlüğü azaltır. Taklit, başka bir canlıya veya nesneye benzeyerek alıcının davranışını etkileyebilir.",
  },
];
