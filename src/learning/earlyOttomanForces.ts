import type { GuideSection, WorkedExample } from "./guides/types";
import type { FigureDef } from "./sectionFigures/figureKit";
import { boardFig, type Card } from "./sectionFigures/historyFigures059Kit";

export const earlyOttomanForcesTitle = "Orhan Bey: yaya ve müsellem";
export const earlyOttomanForcesSource = "https://ogmmateryal.eba.gov.tr/panel/upload/files/pzkck2hrdnn.pdf#page=1";

const forces = [
  { name: "Alp ve gazi", tag: "uç çevresi", what: "Kuruluşun ilk fetihlerinde Osman Bey çevresinde yer alan uç savaşçıları.", tone: "muted", clue: "İlk fetih ve uç gönüllüleri" },
  { name: "Uç toplulukları", tag: "dayanışma", what: "Ahiler, gaziler, derviş çevreleri ve kaynaklarda anılan kadın toplulukları farklı türde katkılar sundu.", tone: "muted", clue: "Dayanışma ve yerleşme bağlamı" },
  { name: "Yaya", tag: "düzenli piyade", what: "Orhan Bey döneminde kurulan düzenli yaya birliği. OGM özetinde savaşta gündelik, barışta üretim ve muafiyet anlatılır.", tone: "c", clue: "İlk düzenli piyade" },
  { name: "Müsellem", tag: "düzenli atlı", what: "OGM özetinde Orhan Bey dönemindeki düzenli atlı birlik. Görevleri daha sonraki dönemlerde değişebildi.", tone: "c", clue: "Kuruluş döneminin düzenli atlı birliği" },
  { name: "Azeb", tag: "yardımcı piyade", what: "Gönüllüler arasından seçilebilen hafif piyade. Sefer ve öncü görevleriyle ilişkilidir.", tone: "b", clue: "Gönüllü hafif piyade ve öncü görev" },
  { name: "Akıncı", tag: "sınırda atlı", what: "Uçta ve sınır boyunda keşif, öncülük ve akınla anılan atlı kuvvet.", tone: "b", clue: "Sınır ve keşif görevi" },
] satisfies (Card & { clue: string })[];

export const earlyOttomanForcesFigure: FigureDef = {
  ...boardFig(
    forces,
    2,
    "Uç çevreleri, ilk düzenli birlikler ve yardımcı kuvvetler üç satırda yer alır. Bir kutu seçip birliğin görevini ve döneme ait ipucunu incele.",
    "Seçilebilir üç satır. Üstte alp ve gazi ile uç toplulukları, ortada yaya ve müsellem, altta azeb ve akıncı. Her kutuda ayırıcı bir terim vardır.",
    "Atlı veya piyade bilgisini dönem ve görevle birlikte kullan.",
    5,
  ),
  source: { label: "OGM Tarih 10 · İlk düzenli birlikler", url: earlyOttomanForcesSource },
};

export const earlyOttomanForcesExample: WorkedExample = {
  title: "İki atlı kuvveti görev ve dönemle ayır",
  prompt: "Bir kayıtta Orhan Bey döneminde kurulan düzenli atlı birlik anlatılıyor. İkinci kayıt sınır boyunda keşif yapan atlı kuvveti anlatıyor. Hangi birlik adları daha uygun olur?",
  strategy: "İki kayıtta da atlı sözcüğü geçiyor. İlkinde kuruluş dönemini ve düzenli oluşu, ikincisinde görevin yerini ve türünü kullan.",
  steps: [
    { label: "Kuruluş dönemini bul", explanation: "Orhan Bey döneminde düzenli atlı birlik için müsellem karşılığı uygundur.", figureTitle: earlyOttomanForcesTitle },
    { label: "Sınır görevini bul", explanation: "Sınır boyunda atlı keşif kuvveti için akıncı karşılığı uygundur." },
    { label: "Ölçütün yeterliliğini sınayalım", explanation: "Dönem ile görev ipuçları kaldırılırsa yalnız atlı sözcüğü iki birliği ayırmaya yetmez." },
  ],
  answer: "İlk kayıt müsellemi, ikinci kayıt akıncıyı destekler.",
  check: "İki birliği ayırmak için ilk kayıtta hangi dönem, ikinci kayıtta hangi görev kullanıldı?",
  pitfall: "Atlı sözcüğünden tek başına akıncı, müsellem veya tımarlı sipahi sonucuna varmak.",
};

export const earlyOttomanForcesSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: earlyOttomanForcesTitle,
  figureTitle: earlyOttomanForcesTitle,
  paragraphs: [
    "Beylik büyüdükçe sefer, kuşatma ve kaleyi koruma gibi işlerde daha düzenli komuta ve askerî hizmet gerekir. Uç savaşçılarının yanında Orhan Bey döneminde düzenli yaya ve müsellem birlikleri kurulur.",
    "Sınırdaki keşif ve öncülük gibi görevlerde yardımcı kuvvetler de yer alır. Düzenli birlik kurulunca önceki veya yardımcı bütün kuvvetlerin ortadan kalktığı sonucu çıkarılamaz.",
  ],
  summary: "İlk düzenli piyade yaya, kuruluş dönemi düzenli atlısı müsellemdir. Alp ve gazi çevreleri ile azeb ve akıncı farklı ihtiyaçlara karşılık verir.",
  table: {
    headers: ["Birlik veya çevre", "Kayıtta aranacak ipucu", "Ne anlatır?"],
    rows: forces.map(({ name, clue, what }) => [name, clue, what]),
    layout: "table",
    rowHeaders: true,
  },
  examples: [earlyOttomanForcesExample],
};
