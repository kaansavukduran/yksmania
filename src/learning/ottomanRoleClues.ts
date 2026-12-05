import type { GuideSection, WorkedExample } from "./guides/types";
import { txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";
import { node } from "./sectionFigures/historyFigures059Kit";

export const ottomanRoleCluesTitle = "Kurum ve görevi verilen işten bul";
export const ottomanRoleCluesSource = "https://ogmmateryal.eba.gov.tr/panel/upload/files/1cjgg2wctnl.pdf#page=2";

const clues = [
  { role: "Medrese", key: "Düzenli öğretim", detail: "Dinî ve aklî ilimlerde düzenli öğretim yapan kurum.", limit: "Sohbet veya barınma tek başına medrese olduğuna kanıt vermez." },
  { role: "Tekke ve zaviye", key: "Sohbet ve terbiye", detail: "Tasavvufi terbiye, dinî sohbet ve dayanışmayla ilişkilidir. Bazı örneklerde konaklama da görülür.", limit: "Bir sohbet kaydı aynı ders programını veya belgeyi kanıtlamaz." },
  { role: "Kadı", key: "Hüküm ve kayıt", detail: "Mahkeme hükmü ve kayıt yanında şehir yönetimi, noterlik ve vakıf denetimi gibi işler yapabilir.", limit: "Kadıya başvurulması, bir dinî-hukuki görüşün mahkeme kararı olduğu anlamına gelmez." },
  { role: "Müderris", key: "Ders verme", detail: "Medresede ders veren görevli.", limit: "Medrese binasının adı, ders veren kişinin unvanı yerine kullanılmaz." },
  { role: "Müftü", key: "Fetva verme", detail: "Dinî-hukuki bir soruya fetva, yani görüş bildirir.", limit: "Görüş ile mahkemenin bir uyuşmazlık hakkındaki hükmü ayrı işlemlerdir." },
  { role: "Vakıf", key: "Hizmete gelir", detail: "Belirli mal veya gelirin bir hizmet için ayrılmasını sağlar.", limit: "Bir hizmetten söz edilmesi, tek başına giderin hangi vakıftan karşılandığını kanıtlamaz." },
];

export const ottomanRoleCluesFigure: FigureDef = {
  caption: "Her adımda bir eylem ile onu açıklayan kişi ya da kurum arasındaki bağı izle.",
  alt: "İki kutuyu ok bağlar. Adım değiştikçe üstte verilen eylem, altta eyleme uyan tarihsel kişi veya kurum belirir.",
  source: { label: "OGM Tarih 10 · İlmiye, medrese ve tekke", url: ottomanRoleCluesSource },
  steps: clues.map(({ role }) => role),
  draw: (_value, step) => {
    const { key, role, detail, limit } = clues[step];
    const els: El[] = [
      ...node(v(3.6, 3.7), 6.1, 1.05, key, "a", { small: false }),
      vec(v(3.6, 3.1), v(3.6, 2.0), { tone: "muted", thin: true }),
      ...node(v(3.6, 1.38), 6.1, 1.05, role, "c", { small: false }),
      txt(v(0, 4.4), " ", "c"),
      txt(v(7.2, 0.55), " ", "c"),
    ];
    return { els, readout: [detail, limit] };
  },
};

export const ottomanRoleCluesExample: WorkedExample = {
  title: "Aynı şehirde iki farklı eğitim kaydı",
  prompt: "İlk kayıt bir öğretmenin medresede düzenli ders verdiğini söylüyor. İkincisinde yolculara geçici barınma ve halka tasavvufi sohbet sunuluyor. İlk kayıttaki görevliyi ve ikinci kayıtta öne çıkan kurumu belirle.",
  strategy: "Özneyi ayır. Birinde görevli, diğerinde kurum aranıyor. Her biri için eylemden kanıt bul.",
  steps: [
    { label: "Öğreten kişiyi tanı", explanation: "Medresede ders veren görevli müderristir.", figureTitle: ottomanRoleCluesTitle },
    { label: "Sohbet kaydını oku", explanation: "Tasavvufi sohbet ve barınmanın birlikte anlatılması tekke veya zaviye işlevini destekler.", figureTitle: ottomanRoleCluesTitle },
    { label: "Kurum ile görevi karıştırma", explanation: "Medrese bir kurum, müderris öğretim görevlisidir. İki kayıtta da eğitimle ilgili bir eylem görülmesi kurumları aynı yapmaz.", figureTitle: ottomanRoleCluesTitle },
  ],
  answer: "İlk kayıt müderrisi, ikinci kayıt tekke veya zaviyeyi işaret ediyor.",
  check: "İkinci kayıtta yalnız barınma yazsaydı, kurumun türünü belirlemek için ek kanıt aranırdı.",
  pitfall: "Soruda arananın kişi mi kurum mu olduğunu okumadan her eğitim kaydına medrese demek.",
};

export const ottomanRoleCluesSection: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: ottomanRoleCluesTitle,
  figureTitle: ottomanRoleCluesTitle,
  paragraphs: ["Önce kaydın bir kişiyi, kurumu veya gelir düzenini anlattığını ayır. Sonra yapılan işi ve verilen koşulu birlikte oku."],
  summary: "Öğretim, sohbet, hüküm, ders verme, görüş ve geliri hizmete ayırma altı farklı kanıt verir.",
  appendSection: true,
  table: {
    headers: ["Kurum veya görevli", "İşlev", "Kanıtın sınırı"],
    rows: clues.map(({ role, detail, limit }) => [role, detail, limit]),
    rowHeaders: true,
    layout: "table",
  },
  examples: [ottomanRoleCluesExample],
};
