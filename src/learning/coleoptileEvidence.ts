import type { GuideSection } from "./guides/types";

export type LightTreatment = {
  name: string;
  cover?: "opaque" | "clear" | "base";
  cut?: boolean;
  separator?: "gel" | "mica";
  bends: boolean;
  finding: string;
};

export const lightTreatments: readonly LightTreatment[] = [
  { name: "Kontrol", bends: true, finding: "Uca soldan ışık ulaşır. Büyüyen kısım ışığa doğru kıvrılır." },
  { name: "Uç çıkarıldı", cut: true, bends: false, finding: "Uçla birlikte algılama ve sinyal üreten doku uzaklaşır. Yönelme görülmez." },
  { name: "Opak başlık", cover: "opaque", bends: false, finding: "Başlık uca ışık geçirmez. Yönelme görülmez, simetrik uzama sürebilir." },
  { name: "Saydam başlık", cover: "clear", bends: true, finding: "Başlık varken uca ışık ulaşabilir. Yönelme sürer." },
  { name: "Alt bölüm kapalı", cover: "base", bends: true, finding: "Alt kılıfın büyümeyi mekanik olarak engellemediği kabul edilir. Uç açıkken yönelme sürer." },
  { name: "Jelatin blok", separator: "gel", bends: true, finding: "Kesilen uç, madde geçirebilen jelatinle alt bölüme bağlanır. Yönelme sürer." },
  { name: "Mika engeli", separator: "mica", bends: false, finding: "Geçirimsiz mika bütün temas yüzeyini kapatır. Bu düzenekte yönelme görülmez." },
];

export const lightSetupsTitle = "Düzenek sonucunu üç soruyla çöz";
export const lightRecordTitle = "Koleoptil deneylerinde değişen koşulu karşılaştır";
export const wentSetupsTitle = "Yandaki agar kıvrılma yönünü sınar";
export const wentRecordTitle = "Went deneyinde uzama ve kıvrılma";
export const rootGravityTitle = "Gravitropizmada referans yerçekimidir";

type AgarTreatment = {
  name: string;
  block?: "plain" | "agarC" | "agarL" | "agarR";
  transfer?: boolean;
  growth: string;
  bend: -1 | 0 | 1;
  finding: string;
};

export const wentTreatments: readonly AgarTreatment[] = [
  { name: "Kesik uç", growth: "Gözlenmedi", bend: 0, finding: "Kesilen uç geri takılmaz. Bu kontrolde uzama veya kıvrılma gözlenmez." },
  { name: "Oksinsiz agar", block: "plain", growth: "Gözlenmedi", bend: 0, finding: "Tek başına agarın verilmesi, bu kontrolde uzama veya kıvrılma sağlamaz." },
  { name: "Uçtan agara", transfer: true, growth: "Bu aşamada ölçülmez", bend: 0, finding: "Ayrılan uç agarın üzerinde bekletilir. Uçtan geçebilen büyüme sinyali agarda birikir. Bu adım henüz sürgünde bir yanıt ölçmez." },
  { name: "Ortada oksinli agar", block: "agarC", growth: "Var", bend: 0, finding: "Merkezdeki agar iki tarafa sinyal sağlayabilir. Sürgün karanlıkta düz uzar." },
  { name: "Solda oksinli agar", block: "agarL", growth: "Var", bend: -1, finding: "Sol kenar daha fazla uzar. Sürgün sağa kıvrılır." },
  { name: "Sağda oksinli agar", block: "agarR", growth: "Var", bend: 1, finding: "Sağ kenar daha fazla uzar. Sürgün sola kıvrılır." },
];

const lightRecord: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Düzenek", "Işığa yönelme", "Gözlem"],
  rows: lightTreatments.map(treatment => [
    treatment.name, treatment.bends ? "Var" : "Yok", treatment.finding,
  ]),
};

const wentRecord: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Düzenek", "Uzama", "Kıvrılma"],
  rows: wentTreatments.map(treatment => [
    treatment.name,
    treatment.growth,
    treatment.transfer ? "Bu aşamada ölçülmez" : treatment.bend === 0 ? "Yok" : treatment.bend < 0 ? "Sağa" : "Sola",
  ]),
};

export const coleoptileSupplements = [
  { title: lightSetupsTitle, figureTitle: lightSetupsTitle, paragraphs: [] },
  { title: wentSetupsTitle, figureTitle: wentSetupsTitle, paragraphs: [] },
  { title: rootGravityTitle, figureTitle: rootGravityTitle, paragraphs: [] },
  {
    title: lightRecordTitle, paragraphs: [
      "Bir sürgünün tek taraftan gelen ışığa doğru büyümesi pozitif fototropizmadır. Örneğin pencere kenarında ışığa kıvrılan genç bir sürgün bu yön ilişkisini gösterir. Tepki türe ve organa bağlıdır. Bir kök için ışığa her zaman aynı yanıtı beklemeyiz.",
      "MEBİ karşılaştırmasında her koleoptile soldan ışık gelir. Önce kontrolü, uç çıkarma ve iki başlıkla karşılaştır. Sonra alt bölümü kapatan kılıfa bak. Son iki düzenek, uç dokusundan alt kısma sinyal geçişini sınar.",
      "Birinci soru ışığın uca ulaşıp ulaşmadığı. İkinci soru uç ile alt bölüm arasında sinyalin geçebileceği bir yol kalıp kalmadığı. Son soru alt bölümün iki yanının farklı uzayıp uzamadığı. Kıvrılmanın görüldüğü yer, ışığı algılayan yerden farklı olabilir.",
    ], table: lightRecord, appendSection: true as const,
    summary: "Kontrol, saydam başlık, ucu açık alt kılıf ve jelatinde yönelme görülür. Uç çıkarıldığında, opak başlıkla veya bütün kesiti kapatan mikayla yönelme görülmez. Yönelmenin kaybolması her durumda uzamanın bittiğini göstermez.",
  },
  {
    title: wentRecordTitle, paragraphs: [
      "Went örneğinde bütün düzenekler karanlıkta. Önce kesik uç ve oksinsiz agar kontrollerini karşılaştır. Deneyin üçüncü adımında ayrılan uç agar üzerinde bekletilir. Agar, denenecek maddeyi taşıyan jel görevi görür.",
      "Ortaya konan oksin içeren agar, uygun dozda iki tarafı da uzatır. Bir yana konduğunda o taraftaki uzama daha fazla olabilir ve sürgün karşı yana kıvrılır. Karanlıkta kıvrılma, oksinli agarın dağılımına verilen yanıttır. Yönlü ışık olmadan fototropizma sınanmış sayılmaz.",
      "Sinyal, koleoptilde uçtan tabana doğru yönlü olarak taşınabilir. Taşımanın yönü dokudaki düzenle ilişkilidir. Düzenek, oksinin yerçekimi yönünde serbestçe aktığını göstermez.",
    ], table: wentRecord, appendSection: true as const,
    summary: "Kesik uç ve oksinsiz agar kontrollerinde bu deneyde uzama gözlenmez. Ortadaki oksinli agar düz uzama, yandaki oksinli agar öbür tarafa kıvrılma oluşturur. Karanlıkta da uzama gerçekleşebilir.",
  },
];
