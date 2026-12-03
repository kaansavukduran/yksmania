import type { GuideSection } from "./guides/types";

export const dormancyComparisonTitle = "Su eksikliği ile dormansiyi ayır";
export const germinationFactorsTitle = "Sıcaklık, su ve oksijenin görevi";

export const dormancyRounds = [
  {
    name: "Kuru ortam", watered: false, roots: [false, false],
    detail: "Her iki tohum da canlı. Su yetersiz olduğunda ikisi de çimlenmez. Bu gözlem tek başına dormansiyi göstermez.",
  },
  {
    name: "Yeterli su", watered: true, roots: [true, false],
    detail: "Sıcaklık ve oksijen uygun. Su verilen ilk tohumun kökü çıkar. Aynı ortamda ikinci tohumun dormansisi hâlâ sürer.",
  },
  {
    name: "Dormansi bitti", watered: true, roots: [true, true],
    detail: "İkinci tohumun dormansisi sona erince uygun ortamda onun da embriyonik kökü çıkabilir.",
  },
] as const;

const factors: GuideSection["table"] = {
  layout: "table", rowHeaders: true,
  headers: ["Etken", "Ne değişir?", "Gözlemde neyi kontrol ederiz?"],
  rows: [
    ["Sıcaklık", "Su alımı, difüzyon ve enzimlerin çalışma hızı", "Her tür ve tohum partisi için uygun aralık farklı olabilir."],
    ["Su", "Tohum şişer, hücreler etkinleşir ve depolar kullanılabilir hâle gelir.", "Toprak tanecikleri suyu tutabilir. Tuzlu toprakta su bulunsa bile tohumun su alması zorlaşabilir."],
    ["Oksijen", "Solunum, depolanmış besinlerden ATP elde edilmesini sağlar.", "Doygun toprakta hava boşlukları azalır. Bazı sucul türler düşük oksijene daha dayanıklıdır."],
  ],
};

export const germinationConditionsSupplements = [
  {
    title: germinationFactorsTitle, appendSection: true as const, table: factors,
    paragraphs: [
      "Kuru tohum suyu emince şişer. Su, enzimlerin işlemesine, depo maddelerinin kullanılmasına ve büyümeye ortam sağlar. Tohumun su içeriği tür ve evreye bağlıdır. Tüm tohumlara uygulanabilen bir su yüzdesi veya sıcaklık sınırı yoktur.",
      "İlk büyümenin enerjisi büyük ölçüde depolanmış besinlerin solunumundan gelir. Oksijenli solunum, kabuğun açılmasını beklemeden başlayabilir. Aşırı sulanan kapta su artarken hava boşlukları azalabilir. Yaş ağırlığın suyla artması, kuru besin deposunun arttığı anlamına gelmez.",
    ],
    summary: "Tohumun kullanabildiği suyu, havalanmayı ve türe uygun sıcaklığı birlikte kontrol et.",
  },
  {
    title: dormancyComparisonTitle, figureTitle: dormancyComparisonTitle, appendSection: true as const,
    paragraphs: [
      "Dormansi, canlı tohumun kendisine uygun dış koşullar sağlandığında bile hemen çimlenememesidir. Bir tohum uygun ortam gelene kadar çimlenmeden kalabilir. Ortam düzelince hemen çimlenebiliyorsa gecikmenin nedeni dış koşuldur.",
      "Bazı tohumlarda kabuğun suyu geçirmemesi, bazılarında embriyonun fizyolojik durumu çimlenmeyi geciktirir. Absisik asit birçok türde dormansinin sürmesine, giberellinler uygun koşullarda çimlenmeye katkı verir. Hormon düzeyi ve tohumun buna duyarlılığı türe ve olgunlaşma evresine bağlıdır.",
      "Mevsimsel koşullar bazı tohumlarda dormansiyi giderir. Depoların durumu, kabuğun özellikleri ve saklama koşulları tohumun canlı kalma süresini etkiler. Çimlenmeyen tek bir tohum için canlılık, ortam ve dormansi ayrı kontrol edilir.",
    ],
    summary: "Su verilince çimlenme başlıyorsa dış koşulu, uygun dış koşullara karşın gecikme sürüyorsa olası dormansiyi araştır.",
  },
];
