import type { GuideSection, WorkedExample } from "./guides/types";
import type { FigureDef } from "./sectionFigures/figureKit";
import { boardFig, type Card } from "./sectionFigures/historyFigures059Kit";

export const anatolianTeachersTitle = "Toplumsal aktarımın farklı taşıyıcıları";
export const anatolianTeachersSource = "https://ogmmateryal.eba.gov.tr/panel/upload/files/1cjgg2wctnl.pdf#page=1";

const people = [
  {
    name: "Yesevî", fullName: "Ahmet Yesevî", tag: "Hikmet · Sohbet", tone: "b",
    clue: "Hikmet geleneği ve Yesevîlik",
    what: "Öğretisinde hikmet, sohbet ve ahlak öne çıkar. Kendini tanıma, insanın olgunlaşmasıyla ilişkilidir.",
  },
  {
    name: "Mevlânâ", fullName: "Mevlânâ Celâleddîn-i Rûmî", tag: "İyilik · Merhamet", tone: "c",
    clue: "Mesnevî ve Mevlevîlik çevresi",
    what: "Öğretisinde iyilik, cömertlik, merhamet ve alçak gönüllülük vurgulanır.",
  },
  {
    name: "Yunus Emre", fullName: "Yunus Emre", tag: "Türkçe · Şiir", tone: "a",
    clue: "Halk diline yakın Türkçe şiir",
    what: "İnsan sevgisini, kardeşliği ve ilahî aşkı anlaşılır bir Türkçeyle işleyen şiirleriyle tanınır.",
  },
  {
    name: "Hacı Bektâş", fullName: "Hacı Bektâş-ı Velî", tag: "Bilgi · Dayanışma", tone: "warn",
    clue: "Bektaşîlik ve herkese eşit yaklaşım",
    what: "Akıl, bilgi ve insanlara eşit bakma düşüncesini toplumsal dayanışmayla birleştirir.",
  },
  {
    name: "Hacı Bayrâm", fullName: "Hacı Bayrâm-ı Velî", tag: "Hizmet · Olgunlaşma", tone: "c",
    clue: "Ankara çevresi ve Bayramîlik",
    what: "Kendini tanıma, olgunlaşma ve başkalarına hizmetle öne çıkar.",
  },
  {
    name: "Ahî Evran", fullName: "Ahî Evran", tag: "Zanaat · Meslek ahlakı", tone: "b",
    clue: "Esnaf ve zanaatkârların Ahilik yoluyla örgütlenmesi",
    what: "Zanaatkârların bir araya gelmesini, iyi iş ahlakını ve meslek dayanışmasını öne çıkarır.",
  },
] satisfies (Card & { fullName: string; clue: string })[];

export const anatolianTeachersFigure: FigureDef = {
  ...boardFig(
    people,
    2,
    "Bir isim seçip ayırt edici kaynak ipucuna bak.",
    "Altı isim seçilebilir. Ahmet Yesevî, Mevlânâ, Yunus Emre, Hacı Bektâş-ı Velî, Hacı Bayrâm-ı Velî ve Ahî Evran.",
    "Sevgi, ahlak ve dayanışma birden çok kişinin öğretisinde görülebilir. Eser, çevre veya mesleğe dair ayrıntı daha kesin eşleşme sağlar.",
    5.6,
    1.18,
  ),
  source: { label: "OGM Tarih 10 · Anadolu’nun kandilleri", url: anatolianTeachersSource },
  picks: people.map(({ name, fullName, what, clue }) => ({ label: name, title: fullName, detail: [what, clue] })),
};

export const anatolianTeachersExample: WorkedExample = {
  title: "Dayanışma tek başına kimi gösterir?",
  prompt: "Bir kayıtta dayanışma anlatılıyor. Yeni satırda, aynı işi yapan zanaatkârların bir araya geldiği ve meslek ahlakının öğretildiği yazıyor. Hangi kişiyle ilişki daha güçlü?",
  strategy: "Önce ortak değeri fark et. Sonra örgütlenme veya eser gibi ayırt edici kanıtı bul.",
  steps: [
    { label: "Ortak değeri işaretle", explanation: "Dayanışma, birden çok isimle ilişkilidir. Bu sözcük tek başına seçime yetmez.", figureTitle: anatolianTeachersTitle },
    { label: "Yeni eylemi oku", explanation: "Zanaatkârların örgütlenmesi ve meslek ahlakı Ahiliği düşündürür.", figureTitle: anatolianTeachersTitle },
    { label: "Karşı olasılığı denetle", explanation: "Kayıtta bunun yerine halk dilindeki şiir ve ilahî aşktan söz edilseydi Yunus Emre daha güçlü bir eşleşme olurdu.", figureTitle: anatolianTeachersTitle },
  ],
  answer: "Ahî Evran. Belirleyici kanıt zanaatkârların meslek etrafında örgütlenmesidir.",
  check: "Hangi ifade başka kişilere de uyuyor? Hangi ifade Ahilikle doğrudan bağlantı kuruyor?",
  pitfall: "Ortak bir değeri okuyup kişinin adını ayırıcı kanıt aramadan seçmek.",
};

export const anatolianTeachersSection: GuideSection & { summary: string; examples: WorkedExample[] } = {
  title: anatolianTeachersTitle,
  figureTitle: anatolianTeachersTitle,
  paragraphs: [],
  summary: "Eser, anlatım dili, yer veya örgütlenme biçimi üzerinden altı kişiyi ayır.",
  table: {
    headers: ["Kişi", "Öne çıkan yön", "Ayırt edici ipucu"],
    rows: people.map(({ fullName, tag, clue }) => [fullName, tag.replaceAll(" · ", ", "), clue]),
    rowHeaders: true,
    layout: "table",
  },
  examples: [anatolianTeachersExample],
};
