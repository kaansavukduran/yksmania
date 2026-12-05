import type { GuideSection } from "./guides/types";
import type { FigureDef } from "./sectionFigures/figureKit";
import { boardFig, type Card } from "./sectionFigures/historyFigures059Kit";

export const ottomanMisconceptionsTitle = "Kurumla ilgili sekiz yanlış çıkarımı düzelt";
export const ottomanMisconceptionsSource = "https://ogmmateryal.eba.gov.tr/panel/upload/files/pzkck2hrdnn.pdf#page=2";

const checks = [
  {
    name: "Üst grup", tag: "Kapıkulu", tone: "a",
    claim: "Kapıkulu yalnız Yeniçeri Ocağıdır.",
    what: "Yeniçeri, Kapıkulu piyadesinin bir parçasıdır. Kapıkulu içinde başka piyade ocakları ve süvariler de vardır.",
    question: "Verilen ad bütün teşkilatı mı, bir ocağı mı gösteriyor?",
  },
  {
    name: "Kişi kaynağı", tag: "Pençik", tone: "b",
    claim: "Pençik ile devşirme aynı yoldur.",
    what: "Pençikte başlangıç grubu savaş esirleridir. Devşirmede Osmanlı tebaasının belirli Hristiyan ailelerinden kurallı seçim yapılır.",
    question: "Kayıt savaş esirlerini mi, tebaa içinden seçimi mi anlatıyor?",
  },
  {
    name: "Mülkiyet", tag: "Toprak", tone: "c",
    claim: "Tımarlı sipahi toprağı satın almış olur.",
    what: "Sipahi hizmet karşılığında belirli gelirleri kullanır. Bu yetki toprağın özel mülkiyetinin devredildiğini göstermez.",
    question: "Düzenlenen şey toprağın mülkiyeti mi, gelirin tahsisi mi?",
  },
  {
    name: "Ödeme", tag: "Ulufe", tone: "warn",
    claim: "Tımarlı sipahi merkezden düzenli ulufe alır.",
    what: "Tımarlı sipahinin ayırıcı gelir kaynağı dirliktir. Ulufe, merkezden yapılan maaş ödemesidir.",
    question: "Ödeme kaydı merkez hazinesini mi, yerel dirlik gelirini mi gösteriyor?",
  },
  {
    name: "Yardımcılar", tag: "Azeb ve akıncı", tone: "a",
    claim: "Azeb ve akıncı doğrudan Kapıkulu ocaklarıdır.",
    what: "Azeb ve akıncı gibi kuvvetler yardımcı veya sınır görevleriyle ele alınır. Bir kuvvetin askerî hizmeti tek başına Kapıkulu üyeliğini göstermez.",
    question: "Kayıt merkez ocağı mı, yardımcı bir görev mi belirtiyor?",
  },
  {
    name: "Seçim", tag: "Devşirme", tone: "b",
    claim: "Devşirme bütün Hristiyan çocuklara uygulanır.",
    what: "Seçim belirli aileleri ve koşulları kapsıyordu. Uygulamayı bütün tebaa çocuklarına veya bütün dönemlere genelleme.",
    question: "Kaynak, her aileyi kapsayan bir kural mı veriyor?",
  },
  {
    name: "Cebelü", tag: "Yetiştirilen asker", tone: "c",
    claim: "Cebelü, sipahinin ücretli ev hizmetlisidir.",
    what: "Cebelü, tımarlı sipahinin yükümlülüğü kapsamında yetiştirilen donanımlı atlı askerdir.",
    question: "Kayıt askerî hizmeti ve sefere katılmayı mı gösteriyor?",
  },
  {
    name: "Barış zamanı", tag: "", tone: "warn",
    claim: "Askerî kurumlar yalnız savaşla ilgilenir.",
    what: "Tımar üretim, tahsil, güvenlik ve askerî hizmeti birbirine bağlar. Kapıkulu, merkez gücünün sürekliliğiyle de ilgilidir.",
    question: "Kayıtta sefer dışında hangi iş sürüyor?",
  },
] satisfies (Card & { claim: string; question: string })[];

export const ottomanMisconceptionsFigure: FigureDef = {
  ...boardFig(
    checks,
    2,
    "Bir başlık seç. Kayıttan hangi yanlış sonucun çıkarılabileceğini ve onu nasıl denetleyeceğini oku.",
    "Sekiz seçilebilir kutu üst grup, kişi kaynağı, mülkiyet, ödeme, yardımcı kuvvet, seçim kapsamı, cebelü ve barış zamanı başlıklarını gösterir.",
    "Önce yanlış çıkarımın dayandığı tek sözcüğü bul, sonra kayıttaki ilişkileri kontrol et.",
    5.3,
  ),
  source: { label: "OGM Tarih 10 · Ordu ve tımar", url: ottomanMisconceptionsSource },
  picks: checks.map(({ name, claim, what, question }) => ({ label: name, title: name, detail: [claim, what, question] })),
};

export const ottomanMisconceptionsSection: GuideSection & { summary: string } = {
  title: ottomanMisconceptionsTitle,
  figureTitle: ottomanMisconceptionsTitle,
  paragraphs: ["Kurum adını görür görmez kesin hüküm verme. Devşirme ve pençikte kişinin kaynağını, Kapıkulu ve tımarda ödeme biçimini, cebelü ve yardımcı kuvvetlerde görevi kontrol et."],
  summary: "Yanlış çıkarımı fark ettiğinde önce kaydın hangi kişiyi, geliri, görevi veya dönemi anlattığına bak.",
  table: {
    headers: ["Yanlış çıkarım", "İlk kontrol", "Düzeltme"],
    rows: checks.map(({ claim, question, what }) => [claim, question, what]),
    layout: "table",
    rowHeaders: true,
  },
};
