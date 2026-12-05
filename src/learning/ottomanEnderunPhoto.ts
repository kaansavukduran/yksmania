import type { GuideSection, WorkedExample } from "./guides/types";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type ImageFigure = Extract<SourceQuestionFigureSpec, { kind: "image" }>;

export const enderunLibraryBookSource = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/10/tarih/tek/files/basic-html/page352.html";
export const enderunLibraryTitle = "Enderun Kütüphanesi’nin ön cephesi";

export const enderunLibraryPhoto = {
  figure: {
    kind: "image",
    title: enderunLibraryTitle,
    alt: "Taş yapının önünde üç geniş kemer ve sütunlar var. Merkezde girişin hemen önünde altın renkli süsü olan çeşme görülüyor.",
    src: `${import.meta.env?.BASE_URL ?? "./"}assets/history/enderun-kutuphanesi-960.webp`,
    width: 960,
    height: 636,
    assetSHA256: "6fd84b1e659349a66797b105a345a52339adeea30a6000bbf421003eee621cda",
  } satisfies ImageFigure,
  url: "https://commons.wikimedia.org/w/index.php?title=File:Bibliothek_Ahmeds_III_Topkapi_Palast_Istanbul.jpg&oldid=1268391768",
  credit: "Herbert wie · 2002",
  licence: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
} as const;

const enderunLibraryExample: WorkedExample = {
  title: "Fotoğrafın gösterdiği ile kurum kaydını ayır",
  scopeNote: "OGM Enderun etkinliğine bağlı özgün örnek",
  prompt: "Topkapı Sarayı’ndaki kütüphanenin fotoğrafı ve Enderun’un eğitim kaydı bir arada. Girişin görünümü için hangi kanıta, kimlerin hangi görevlere hazırlandığı için hangisine bakarsın?",
  strategy: "Gözle görülene önce ayrı bir cümle yaz. Görev ve ders içeriğini belgeyle kontrol et.",
  steps: [
    { label: "Yapıda gözleneni bul", explanation: "Ön cephede kemerli bir giriş ve önünde bir çeşme görülüyor. Yer ve yapı düzeni fotoğraftan konuşulabilir.", figureTitle: enderunLibraryTitle },
    { label: "Kurumsal amacı kayıttan oku", explanation: "Enderun’da saray hizmeti ve eğitim birlikteydi. Eğitim, devlet için yönetici ve askerî kadro yetiştirmeye yönelikti." },
    { label: "Üç saray işlevini karşılaştır", explanation: "Yönetici eğitimi Enderun’a, dış ve resmî hizmet Bîrun’a, hanedanın yaşamı ve saray eğitimi Harem’e bağlanır." },
  ],
  answer: "Kemerler ve giriş fotoğraf kanıtıdır. Enderun’da hangi görevler için eğitim verildiğini kurum kaydı açıklar.",
  check: "Bir yapının ön cephesine bakarak erişim düzeni hakkında gözlem yap. Aktarılan derslerin hangileri olduğunu doğrulamak için ayrı kayıt ara.",
  pitfall: "Enderun içindeki bir yapıyı bütün sarayın veya bütün eğitimin yerine koymak.",
};

export const enderunLibrarySupplement = {
  title: enderunLibraryTitle,
  figureTitle: enderunLibraryTitle,
  appendSection: true as const,
  paragraphs: [
    "Fotoğraftaki kütüphaneyi III. Ahmed yaptırdı. Yapı 1719’da açıldı. Kütüphane Topkapı Sarayı’nın üçüncü avlusunda, Arz Odası’nın arkasındadır. OGM’nin gösterdiği aynı yapıya ait ayrı bir lisanslı fotoğraf kullanıldı.",
    "Enderun bir saray eğitim düzeniydi. Türkçe, saray adabı, yönetim ve uygulamalı hizmet birlikte ele alınırdı. Eğitimin hangi koğuşlarda ve odalarda yürütüldüğünü anlamak için Enderun’un eğitim kaydını incele.",
  ],
  summary: "Enderun yönetici yetiştiren bir saray eğitim düzenidir. III. Ahmed Kütüphanesi bu düzenin içindeki yapılardan biridir.",
  table: {
    headers: ["Öğe", "İşlev"],
    rows: [["Bîrun", "Dış ve resmî hizmet"], ["Enderun", "İç hizmet ve yönetici eğitimi"], ["Harem", "Hanedan yaşamı ve saray eğitimi"], ["Kitaplık", "Kitapların tutulduğu ayrı yapı"]],
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [enderunLibraryExample],
};
