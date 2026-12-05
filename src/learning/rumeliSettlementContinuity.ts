import { txt, type Question } from "../domain/model";
import type { GuideSection, WorkedExample } from "./guides/types";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Figure<K extends SourceQuestionFigureSpec["kind"]> = Extract<SourceQuestionFigureSpec, { kind: K }>;

export const rumeliContinuityTitle = "Fetret’te Rumeli’de kalıcılığın kanıtı";
export const banyaBashiTitle = "Sofya’da Banyabaşı Camisi";
export const rumeliContinuitySource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=68";
export const banyaBashiDateSource = "https://www.sofia.bg/en/web/sofia-municipality/w/banya-bashi-mosque";
export const banyaBashiPhotoSource = "https://commons.wikimedia.org/w/index.php?oldid=1201357343&title=File:Banya_Bashi_Mosque_and_minaret,_Sofia,_Bulgaria.jpg";
export const banyaBashiPhotoLicence = "https://creativecommons.org/publicdomain/zero/1.0/";

export const banyaBashiPhoto = {
  kind: "image",
  title: banyaBashiTitle,
  alt: "Sofya’da 19. yüzyılın sonlarından bir arşiv fotoğrafı. Ortada kubbeli Banyabaşı Camisi, solunda ince minare ve önünde açık meydan görülüyor.",
  src: `${import.meta.env?.BASE_URL ?? "./"}assets/history/banya-bashi-sofya-arsiv-960.jpg`,
  width: 960,
  height: 724,
  assetSHA256: "e40d0d388c6352682dc067fe8201a1301fd0022c71d589473f718cc6ac870a91",
} satisfies Figure<"image">;

const evidenceRows = [
  ["1402 sonrası", "Yeni Balkan fetihleri durdu. Süleyman Çelebi, Edirne ve çevresinde yönetimi sürdürdü."],
  ["Yerleşim ve yönetim", "Rumeli’de bazı haneler yerleştirildi. Yerel halkla ilişki için güven ve uyum gözetildi."],
  ["1566–1567", "Sofya’daki Banyabaşı Camisi bu yıllarda yapıldı."],
] as const;

export const banyaBashiSection: GuideSection & { summary: string } = {
  title: banyaBashiTitle,
  figureTitle: banyaBashiTitle,
  paragraphs: [
    "Fotoğraftaki yapının kubbesini, minaresini ve meydan içindeki yerini bul. Sofya Belediyesi, caminin 1566–1567’de Mimar Sinan tarafından yapıldığını kaydeder. Bu arşiv fotoğrafı ise 19. yüzyılın sonlarından.",
    "Yapı, Osmanlı döneminde Sofya’da kalmış bir mimari izdir. Fetret Devri 1402–1413 arasındadır. O dönemde hangi şehrin kimin yönetiminde olduğunu araştırırken kendi dönemine ait belge ve kronolojiye bak.",
  ],
  summary: "Banyabaşı Camisi 1566–1567’de yapıldı. Fotoğraf 19. yüzyıl sonlarından. Yapım, fotoğraf ve 1402–1413 Fetret dönemi ayrı tarihler.",
};

export const rumeliContinuityExample: WorkedExample = {
  title: "Edirne kaydı ile Sofya fotoğrafını ayrı oku",
  prompt: "Bir kaynak, Ankara yenilgisinden sonra Süleyman Çelebi’nin Edirne merkezli yönetiminden söz ediyor. Başka bir kaynak, 1566–1567’de Sofya’da yapılan camiyi gösteriyor. İkisi hangi iki ayrı bilgiyi destekler?",
  strategy: "Her kayıtta önce yılı ve yeri bul. Olayın sürmesi ile bunun nedenini ayrı sor.",
  steps: [
    { label: "Edirne", explanation: "Fetret sırasında Edirne’de Osmanlı siyasi varlığına kanıt sağlar. Bütün Balkan şehirlerinin aynı durumda olduğunu göstermez." },
    { label: "Sofya", explanation: "Cami, 16. yüzyılın ikinci yarısında Sofya’daki Osmanlı mimarisinin örneğidir.", figureTitle: banyaBashiTitle },
    { label: "Açıklamanın sınırı", explanation: "İskân ve istimâlet, bölgedeki bağların güçlenmesine katkıda bulunabilir. Bunların hangi şehirde ne ölçüde etkili olduğunu öğrenmek için ayrı dönem kayıtları gerekir." },
  ],
  answer: "Edirne kaydı Fetret’teki siyasi sürekliliği, Sofya yapısı daha sonraki bir dönemin mimari izini gösterir.",
  check: "Biri Edirne ve 1402 sonrası, diğeri Sofya ve 1566–1567. Yazdığın çıkarımın ölçeğini bu yer ve tarihle karşılaştır.",
  pitfall: "Sofya’da 16. yüzyılda inşa edilen yapıyı 15. yüzyıl başındaki sınırların doğrudan kanıtı olarak okumak.",
};

export const rumeliContinuitySection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: rumeliContinuityTitle,
  paragraphs: [
    "Ankara yenilgisi yeni Balkan fetihlerini durdurdu ve Osmanlı sınırları daraldı. Buna rağmen Rumeli’de siyasi varlık sürdü. Süleyman Çelebi’nin Edirne ve çevresindeki yönetimi bunun bir örneğidir.",
    "İskânla bazı haneler yeni bölgelere yerleştirildi. İstimâlet, bölgede yaşayan halkla güvene dayalı ilişkiler kurmayı amaçladı. Bu iki uygulama kalıcılığa katkıda bulunmuş olabilir. Askerî güç, yerel şartlar ve siyasi ilişkiler de hesaba katılır.",
  ],
  summary: "Yeni fetihlerin durması ile mevcut yerlerde yönetimin sürmesi farklı gelişmeler. Kalıcılığın nedenlerini araştırmak için yerleşim, yerel ilişkiler ve başka etkenlere ait kayıtları birlikte oku.",
  table: { layout: "table", rowHeaders: true, headers: ["Kayıt", "Gözlenen bilgi"], rows: evidenceRows.map((row) => [...row]) },
  examples: [rumeliContinuityExample],
};

export const rumeliContinuityQuestion = {
  id: "osmanli-kurulus-rumeli-kalicilik-kaniti",
  prompt: txt("Fotoğraftaki Banyabaşı Camisi ile tabloda verilen Rumeli kayıtları birlikte incelendiğinde hangi yorum verilerin kapsamına uyar?"),
  options: [
    "Caminin fotoğrafı, 1402’de Osmanlı yönetimindeki bütün Balkan şehirlerinin sınırlarını ortaya koyar.",
    "Edirne’de yönetim devam ettiğine göre, Balkanlarda yeni fetihler de kesintisiz ilerledi.",
    "Yönetimin bazı yerlerde sürmesine yerleşim ve yerel ilişkiler katkı sağlamış olabilir. Cami, daha sonraki bir dönemin izidir.",
    "Rumeli’de Osmanlı yönetiminin sürmesi, Anadolu’da merkezî birliğin de hiç bozulmadığını kanıtlar.",
    "Kalıcılığın tamamı yalnız iskânla açıklanabilir. Başka bir etkeni araştırmaya gerek yoktur.",
  ].map(txt),
  answer: 2,
  hint: txt("Her satırın zamanını ve yerini ayır. Ardından bir olayın yaşandığını gösteren kayıtla olayın nedenini açıklayan kanıtı ayrı değerlendir."),
  explanation: txt("Edirne kaydı yönetimin Rumeli’de bazı yerlerde sürdüğünü gösterir. Yerleşim ve yerel ilişkiler bu sürekliliğe katkı sağlamış olabilir. 1566–1567’de yapılan cami, 1402 sonrasının doğrudan siyasi kaydı olarak kullanılamaz."),
  guidance: {
    knowledge: ["Fetret 1402–1413 arası taht mücadelesidir.", "İskân yerleştirme, istimâlet yerel halkla uzlaşma siyasetiyle ilgilidir."],
    strategy: "Önce gerçekleşen olayları sırala. Sonra her nedensel iddia için eldeki kanıtın yeterli olup olmadığını sor.",
    steps: [
      "Edirne’de yönetimin sürmesi ve yeni fetihlerin kesintiye uğraması aynı anda gerçekleşebilir.",
      "Yerleşim ve yerel ilişkiler kalıcılık için uygun koşullar oluşturabilir. Tek neden iddiası için verilen kayıtlar yeterli değildir.",
      "Sofya’daki yapı 1566–1567’dendir. 19. yüzyıl sonu fotoğrafı bu mimari izi gösterir. 1402’deki sınırlar için dönem kaydı gerekir.",
    ],
    optionReasons: [
      "Cami ve fotoğraf, Fetret sonrasına aittir. Görüntü bir Balkan sınır haritası değildir.",
      "Edirne’de yönetimin sürmesi, yeni fetihlerin durduğu bilgisiyle uyumludur.",
      "Yorum katkıyı ihtiyatla ifade ediyor ve yapının tarihini Fetret’ten ayırıyor.",
      "Bir Rumeli merkezinden Anadolu’nun merkezî birlik durumu çıkarılamaz.",
      "Yerleşim kaydı tek başına askerî, siyasi ve yerel etkenleri dışlayamaz.",
    ],
    commonError: "Mevcut yerlerde tutunmayı yeni fetihlerle aynı saymak veya tarih farkını görmezden gelmek.",
    check: "Bir cümlede Edirne’nin durumunu, başka bir cümlede yapının tarihini söyle. Nedensel yorum için elinde hangi ayrı veri var?",
  },
  skill: "Siyasi süreklilik, nedensel çıkarım ve maddi mirasın tarihini ayırma",
} satisfies Question;

export const rumeliContinuityFigures = {
  figure: {
    kind: "group",
    title: "Rumeli kayıtları ve Sofya’daki yapı",
    alt: "Sofya’daki arşiv fotoğrafı ve farklı tarihlerdeki üç kayıt birlikte incelenir.",
    figures: [
      { ...banyaBashiPhoto, caption: "19. yüzyıl sonları. İsveç Ulusal Miras Kurulu arşivi, CC0 1.0." },
      { kind: "table", title: "Rumeli’de üç ayrı kayıt", alt: "Her kaydın tarihi veya türü ayrı satırda.", headers: ["Kayıt", "Verilen bilgi"], rows: evidenceRows },
    ],
  },
  hintFigure: {
    kind: "table",
    title: "Önce zamanı ve yeri eşleştir",
    alt: "Her kayıt için yer, tarih ve neyin gözlendiği sorulur.",
    headers: ["Alan", "Sor"],
    rows: [["Yer", "Hangi şehir veya bölge anlatılıyor?"], ["Tarih", "Gelişme hangi dönemde?"], ["Kanıt", "Bir olay mı, olası bir bağlantı mı?"]],
  },
  stepFigures: [
    { kind: "table", title: "Süren yönetim ve duran fetih", alt: "Edirne’de devam eden yönetim ile duraklayan yeni fetihler iki ayrı satırda.", headers: ["Gelişme", "Kayıt"], rows: [["Edirne’de yönetim", "Sürdü"], ["Yeni Balkan fetihleri", "Durdu"]] },
    { kind: "table", title: "Kalıcılık için olası katkılar", alt: "İskân nüfus yerleştirmesine, istimâlet yerel ilişkiler kurulmasına katkı sağlayabilir.", headers: ["Uygulama", "Olası katkı"], rows: [["İskân", "Yerleşim ağları"], ["İstimâlet", "Yerel ilişkiler"]] },
    { kind: "table", title: "Üç farklı tarih", alt: "Fetret dönemi, caminin yapımı ve fotoğrafın çekimi farklı tarihlerde.", headers: ["Kayıt", "Tarih"], rows: [["Fetret", "1402–1413"], ["Caminin yapımı", "1566–1567"], ["Arşiv fotoğrafı", "19. yüzyılın sonları"]] },
  ],
} satisfies { figure: Figure<"group">; hintFigure: Figure<"table">; stepFigures: readonly Figure<"table">[] };
