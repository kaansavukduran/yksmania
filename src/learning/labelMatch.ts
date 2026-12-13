import { workplacePictograms } from "./workplacePictograms";
import type { WorkedExample } from "./guides/types";

export const labelMatchTitle = "Kaptaki işaret hangi önlemi açıklıyor?";
type Sign = typeof workplacePictograms[number]["code"];
type Label = { risk: string; caution: string; clue: string; other: Sign };

export const labels = {
  GHS02: { risk: "Alevlenir sıvı", caution: "Açık alevden ve kıvılcımdan uzak tut.",
    clue: "Tek alev, bu örnekte ürünün kolay tutuşabileceğini anlatır.", other: "GHS03" },
  GHS03: { risk: "Yangını şiddetlendirebilen oksitleyici", caution: "Yanıcı malzemelerden ayrı tut.",
    clue: "Alttaki çemberi ara. Yakıcı bir madde başka bir maddenin yanmasını hızlandırabilir.", other: "GHS02" },
  GHS05: { risk: "Metalleri aşındırabilir", caution: "Aşınmaya dayanıklı uygun kap gerektirir.",
    clue: "Elin yanındaki yüzeye de damla düşüyor. Bu örnekte yazı özellikle metal yüzeydeki hasarı belirtiyor.", other: "GHS07" },
  GHS07: { risk: "Cildi tahriş eder", caution: "Cilt temasını önleyen uygun eldiven gerekir.",
    clue: "Ünlem birden fazla uyarı taşıyabilir. Burada cilt tahrişi yazısı hangi önlemin arandığını belirliyor.", other: "GHS05" },
  GHS06: { risk: "Yutulması hâlinde zehirlidir", caution: "Çalışma alanında yiyecek ve içecek bulundurma.",
    clue: "Kafatası kısa sürede ciddi zehirlenme tehlikesini gösterir. Burada yazılı uyarı ağız yolunu belirtiyor.", other: "GHS04" },
  GHS04: { risk: "Basınçlı gaz içerir", caution: "Güneş ışığından koru.",
    clue: "Eğik tüp basınçlı gazı anlatır. Kap ısındığında iç basınç artabilir.", other: "GHS06" },
  GHS08: { risk: "Solunması alerjik belirtilere yol açabilir", caution: "Buharını solumaktan kaçın.",
    clue: "Göğsündeki yıldızla insan silüeti ciddi sağlık tehlikelerine işaret eder. Bu etikette solunum yolu belirtilmiş.", other: "GHS09" },
  GHS09: { risk: "Sudaki canlılar için çok zehirlidir", caution: "Çevreye ve su yollarına karışmasını önle.",
    clue: "Kuru ağaçla balık, sudaki canlılara yönelik tehlikeyi anlatır.", other: "GHS08" },
  GHS01: { risk: "Patlama tehlikesi", caution: "Darbeye ve sürtünmeye karşı koru.",
    clue: "Merkezden saçılan parçalar patlama tehlikesi için kullanılan işarettir.", other: "GHS09" },
} as const satisfies Record<Sign, Label>;

export const signOrder = Object.keys(labels) as Sign[];
export type Choice = { index: number; risk?: Sign; caution?: Sign };
export function labelMatch({ index, risk, caution }: Choice) {
  const id = signOrder[index];
  if (!id) throw new RangeError("Etiket bulunamadı.");
  const sign = workplacePictograms.find(p => p.code === id)!;
  const label = labels[id];
  const options = [id, label.other].sort();
  const precautions = [id, signOrder[(index + 3) % signOrder.length]].sort();
  const recognized = id === risk;
  const solved = recognized && id === caution;
  const message = !recognized ? (risk ? "Tekrar bak. " + sign.shape + "." : "Önce kırmızı çerçevenin içindeki biçimi incele.")
    : solved ? label.clue + " " + label.caution
    : caution ? "Tehlikenin yazılı ifadesini tekrar oku. " + label.clue
    : sign.meaning + " Şimdi yazılı uyarıya uygun önlemi bul.";
  return { sign, label, options, precautions, recognized, solved, message };
}

const example: WorkedExample = {
  title: "İki alev, iki farklı uyarı",
  prompt: "İki kapta da alev var. İkinci işarette alevin altında bir çember görüyorsun. Hangi etikette “Yangını şiddetlendirebilir” ifadesini ararsın?",
  strategy: "Önce şekillerin farklı kısmına, sonra tehlike ifadesine bak.",
  steps: [
    { label: "İlk etiketi oku", explanation: "Tek alev bu örnekte alevlenir bir sıvıyı gösteriyor. Kıvılcım uyarısı tutuşmayı önlemeye yöneliktir." },
    { label: "Çemberi bul", explanation: "İkinci kaptaki işaret oksitleyiciyi gösterir. Başka bir madde yanarken yangını şiddetlendirebilir." },
  ],
  answer: "İkinci etikette. Yanıcı malzemelerden ayrı tutma uyarısı bu tehlikeyle ilişkilidir.",
  check: "Alevin altında çember görünce oksitleyici ifadesini ara.",
  pitfall: "İki işarette de alev olduğu için yanıcı ile yakıcıyı aynı sanmak.",
};

export const labelMatchNote = {
  title: labelMatchTitle, figureTitle: labelMatchTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Kimyasal formül hangi atomların bulunduğunu gösterir. Kırmızı çerçeveli tehlike işareti ise bir ürünün nelere yol açabileceğine dikkat çeker. Aynı işaret farklı tehlike ifadeleriyle birlikte görülebilir.",
    "Etikette “Cildi tahriş eder” olası zararı, “Koruyucu eldiven kullan” ise önlemi anlatır. Bu alıştırmada her etiketten bir uyarı ve onunla bağlantılı bir önlem seçildi. Bunlar tam ürün etiketi değildir.",
    "Yalnızca ekrandaki örnekleri incele. Gerçek bir kabın etiketi okunmuyorsa kaba dokunma ve öğretmenine haber ver. Ürüne özgü tüm önlemler için etiketi ve güvenlik bilgi formunu birlikte okumak gerekir.",
  ],
  summary: "Tek alev bu örnekte yanıcı sıvıyı, çember üstünde alev oksitleyiciyi gösterir. Önce şekli ayırt et, sonra metinden tehlikeyi ve ilgili önlemi doğrula. Etiketi belirsiz bir kaba dokunma ve öğretmene bildir.",
};
