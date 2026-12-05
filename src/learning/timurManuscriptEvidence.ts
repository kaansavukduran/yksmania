import type { GuideSection, WorkedExample } from "./guides/types";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const timurManuscriptTitle = "Timur minyatürünün yeri ve tarihi";
export const timurMuseumRecord = "https://www.metmuseum.org/art/collection/search/451303";
export const timurOpenAccess = "https://www.metmuseum.org/policies/image-resources";

export const timurManuscriptImage = {
  kind: "image",
  title: timurManuscriptTitle,
  alt: "Bej bir yazma yaprağında üstte yazı, altta tepelerin önünde yeşil örtülü at üzerinde Timur ve yanında süvariler. Ön planda tepeden görünen miğferler var.",
  src: `${import.meta.env?.BASE_URL ?? "./"}assets/history/met-timur-before-battle_1436_840.jpg`,
  width: 840,
  height: 1202,
  assetSHA256: "6524a72381b6381f5c1b80c8bb2a00cc423088ea219e2f2304457a7443411183",
} satisfies Extract<SourceQuestionFigureSpec, { kind: "image" }>;

export const timurManuscriptExample: WorkedExample = {
  title: "Bir minyatürün hangi olayı anlattığını denetle",
  prompt: "Bir öğrenci, Ankara Savaşı bölümündeki Timur minyatürünü 1402’de Ankara’daki savaşın tasviri olarak tanıtıyor. Müze kaydındaki iki tarihe ve yer adına bakarak tanıtımı düzelt.",
  strategy: "Kitaptaki bölümün konusunu, resmin kendi konusunu ve yapıldığı tarihi ayrı bul.",
  steps: [
    { label: "Görseldeki ipucu", explanation: "Atlılar ve yazı aynı yaprakta. Aynı komutan farklı seferlerde resmedilebildiğinden atlı figür tek başına olayın yerini vermez.", figureTitle: timurManuscriptTitle },
    { label: "Müze kaydı", explanation: "Met, sahnenin Gürcistan’daki Gortin Kalesi önünde 3 Ağustos 1403’te yaşanan gelişmeyi tasvir ettiğini belirtir. 1436, resmin yer aldığı yazmanın tarihidir.", figureTitle: timurManuscriptTitle },
    { label: "Tanıtımı düzelt", explanation: "Kullanılabilecek açıklama: 1436 tarihli Zafernâme yaprağı, Timur’un ordusunun 1403’te Gortin Kalesi önüne gelişi." },
  ],
  answer: "Sahne Gürcistan’da 1403’ü, yazma 1436’yı gösterir. Ankara Savaşı 1402’de Anadolu’da yaşandı.",
  check: "Bir satıra olay için yer ve yıl, diğer satıra yazmanın tarihini koy. İki bilgiyi ayrı ayrı kaynak kaydında bul.",
  pitfall: "Kitabın bölüm başlığını görselin kendi adı ve yeri olarak almak.",
};

export const timurManuscriptSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: timurManuscriptTitle,
  figureTitle: timurManuscriptTitle,
  paragraphs: [
    "Zafernâme, Timur’un yaşamı ve seferlerini anlatan bir eserdir. Buradaki yaprakta atlı Timur ve ordusu resmedilmiş. OGM’nin 67. sayfası aynı resmin bir kırpımını “Timur’un Anadolu’ya gelişi” başlığıyla gösterir.",
    "Metropolitan Museum of Art, yaprağın arkasındaki tarih kaydına dayanarak sahneyi Gürcistan’daki Gortin Kalesi önüne 3 Ağustos 1403’te varış olarak tanımlar. Yazma 1436 tarihlidir. Yer ve tarihi belirlemek için görseli eserin kendi kaydıyla karşılaştır.",
  ],
  summary: "Ankara Savaşı 1402’de. Minyatür Gortin Kalesi önündeki 1403 olayını betimler. Eserin yer aldığı yazma 1436’dandır.",
  table: {
    headers: ["Kayıt", "Yer ve tarih"],
    rows: [
      ["Ankara Savaşı", "Ankara yakınları, 1402"],
      ["Resmin konusu", "Gürcistan, Gortin Kalesi önü, 3 Ağustos 1403"],
      ["Yazma yaprağı", "İran, 1436"],
    ],
    layout: "table",
    rowHeaders: true,
  },
  examples: [timurManuscriptExample],
};
