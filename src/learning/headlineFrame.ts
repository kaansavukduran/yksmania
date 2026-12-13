export const headlineTitle = "Başlık paragrafın ne kadarını karşılıyor?";

type Picture = "jar" | "tomato" | "packets" | "recorder" | "map" | "earphones";
type Frame = "first" | "middle" | "whole" | "beyond";
type Title = { text: string; frame: Frame; why: string };
type Idea = { text: string; supported: boolean; why: string };
export type Passage = {
  name: string;
  topic: string;
  sentences: [string, string, string];
  pictures: [Picture, Picture, Picture];
  titles: Title[];
  ideas: Idea[];
};

export const passages: Passage[] = [
  {
    name: "Tohum",
    topic: "Mahalle kütüphanesinde domates tohumu paylaşımı",
    sentences: [
      "Mahalle kütüphanesi, yerli bir domates çeşidinin tohumlarını kavanozdan küçük zarflara paylaştırıp komşulara ödünç verdi.",
      "Komşular yetiştirdikleri domateslerden yeni tohumlar ayırdı.",
      "Bu tohumların bir bölümünü kütüphaneye geri getirdiklerinde aynı çeşidi başka komşular da ekebildi.",
    ],
    pictures: ["jar", "tomato", "packets"],
    titles: [
      { text: "Domatesten Tohum Ayırma", frame: "middle", why: "İkinci cümleyi adlandırdın. İlk cümlede kim ödünç veriyor, son cümlede bu işten kimler yararlanıyor?" },
      { text: "Ödünç Tohumun Mahalledeki Yolculuğu", frame: "whole", why: "Ödünç verme, yeni tohum ayırma ve geri getirme aynı yolculuğun üç durağı." },
      { text: "Mahallede Tohum ve Fidan Paylaşımı", frame: "beyond", why: "Tohum paylaşımı üç cümleyi de kapsıyor. Ama bir fidanın el değiştirdiğini nerede okudun?" },
    ],
    ideas: [
      { text: "Bir mahallede yetiştirilen her ürünün tohumu kütüphaneye verilir.", supported: false, why: "Tek çeşit domatesten yola çıkıp “her ürün” diyebilir misin?" },
      { text: "Kütüphane, domates tohumlarını zarflara koyup dağıttı.", supported: false, why: "Bu doğru bir ayrıntı. Geri getirilen tohumların başkalarına ne sağladığına da bak." },
      { text: "Yeni tohumlardan bir payı geri vermek, yerli çeşidin daha çok kişiye ulaşmasını sağlar.", supported: true, why: "Son cümledeki “başka komşular da” sözü, paylaşımın kimlere yarar sağladığını gösterir." },
    ],
  },
  {
    name: "Ses",
    topic: "Semtin geçmişteki ve bugünkü seslerini harita üzerinden karşılaştırma",
    sentences: [
      "Öğrenciler, semtte yıllar önce kaydedilen sokak seslerini dinleyip aynı yerlerde yeni kayıtlar yaptı.",
      "Bir haritada her noktaya o sokağın eski ve yeni kaydını birlikte eklediler.",
      "Meydanın iki kaydını art arda dinleyenler, pazarın uğultusunun yerini tramvay ziline bıraktığını fark etti.",
    ],
    pictures: ["recorder", "map", "earphones"],
    titles: [
      { text: "Semtin Ses Haritası ve Fotoğraf Albümü", frame: "beyond", why: "Ses haritası bütün metinle ilgili. Peki öğrenciler fotoğraf albümü de hazırlamış mı?" },
      { text: "Öğrencilerin Sokakta Yaptığı Yeni Kayıtlar", frame: "first", why: "Kayıt yapma ilk cümlede kalıyor. Harita ile iki zamanı karşılaştıran dinleyiciler bu başlıkta nerede?" },
      { text: "Ses Haritasında Bir Semtin Dünü ve Bugünü", frame: "whole", why: "İki zamanda yapılan kayıtlar, haritadaki eşleştirme ve duyulan değişim birlikte karşılanıyor." },
    ],
    ideas: [
      { text: "Bir yerin farklı yıllardaki seslerini birlikte dinlemek, o yerdeki değişimi işitmemizi sağlar.", supported: true, why: "Pazar sesiyle tramvay zili aynı meydana ait. Dinleyenler iki ayrı yeri değil, aynı yerin iki farklı zamanını karşılaştırıyor." },
      { text: "Tramvay geçen her yerde pazarlar kapanır.", supported: false, why: "Bir meydandan bütün semtlere genelleme yaptın. Üstelik kayıtlardan pazarın kapanıp kapanmadığını bile bilmiyoruz." },
      { text: "Öğrenciler ses kayıtlarını haritaya işledi.", supported: false, why: "İkinci cümleyi özetledin. Kayıtları aynı noktaya eklemenin sonucunu da düşün." },
    ],
  },
];

export function headlineScope(selection?: Title) {
  const frame = selection?.frame;
  const first = frame === "middle" ? 2 : 1;
  const last = frame === "first" ? 1 : frame === "middle" ? 2 : 3;
  const extra = frame === "beyond";
  const label = !selection ? "Her kare bir cümleyi gösteriyor."
    : first === last ? "Yalnız " + first + ". cümle çerçevede."
    : extra ? "Üç cümle de içeride. Çizgili kenarlar başlığın metnin dışına taşıdığını gösteriyor."
    : "Çerçeve üç cümleyi de içine alıyor.";
  return { first, last, extra, label, fits: frame === "whole" };
}

export const headlineSupplement = {
  title: headlineTitle, figureTitle: headlineTitle, appendSection: true as const,
  paragraphs: [
    "Konuyu bulmak için “Bu üç cümlede ortak olan ne?” diye sor. Ardından “Yazar bu konuda ne söylüyor?” sorusuna tam bir cümleyle yanıt ver. Bu ikinci yanıt ana düşüncedir.",
    "Başlık, paragrafı birkaç sözle tanıtır. Bir ayrıntıya takılıp geri kalanı dışarıda bırakabilir. Tüm cümleleri kapsasa bile metinde bulunmayan bir şey de vaat edebilir. İki olasılığı da denetle.",
  ],
  summary: "Konu ortak odağı adlandırır. Başlık bu odağı tanıtır. Ana düşünce, metnin bütününden çıkan yargıdır. Başlığı sınarken hem dışarıda kalan cümleyi hem de metne fazladan yüklenen anlamı ara.",
  recall: [{
    prompt: "Yalnız otobüs duraklarındaki gölgelikler anlatılırken “Duraklarda Gölgelikler ve Aydınlatma” başlığı neden fazla geniştir?",
    answer: "Gölgelikler bütün metni karşılıyor ama başlık aydınlatmanın da ele alınacağını vaat ediyor. Metin bu vaadi karşılamıyor.",
  }],
};
