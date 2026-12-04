import type { GuideSection } from "./guides/types";

export const communityRolesTitle = "Baskınlık, kilit rol ve istilacılık için hangi kanıt?";

export const communityRolesStages = [
  {
    title: "Niş",
    evidence: "Aynı ormanda iki kuş",
    branches: ["Gövde çatlağı", "Yaprak ucu"],
    finding: "Besin, yer ve zaman",
    readout: "Aynı ormanda yaşayan iki kuş, biri gövde çatlaklarında diğeri yapraklarda besleniyorsa farklı kaynak kullanır. Nişi anlamak için etkinlik zamanı ve yuva yeri de gözlenebilir.",
    example: "Aynı habitatı kullanan iki kuşun farklı beslenme yerleri.",
  },
  {
    title: "Baskın tür",
    evidence: "Bir ormandaki ağaçlar",
    branches: ["Örtü alanı", "Birey sayısı"],
    finding: "Kızılçam öne çıkabilir",
    readout: "Bir ormanda kaplama alanı ölçülür ve en büyük pay kızılçama ait çıkarsa bu ölçüte göre baskındır. Başka ölçütler ve dönemler farklı sonuç verebilir.",
    example: "Kızılçamın en geniş örtüyü oluşturduğu orman.",
  },
  {
    title: "Kilit taşı tür",
    evidence: "Çayır köpeği kolonisi",
    branches: ["Avcıya besin", "Kuşa yuva"],
    finding: "Av ve yuva desteği",
    readout: "Çayır köpekleri bazı avcıların besinidir. Terk edilmiş tüneller yuva da sağlar. Örneğin toprak baykuşu (Athene cunicularia) bu tünelleri kullanır. Kilit rolü tartışırken türün sayısı ile etkisinin büyüklüğü karşılaştırılır.",
    example: "Çayır köpeklerinin hem besin hem barınak sağlayan etkileri.",
  },
  {
    title: "İstilacı tür",
    evidence: "Akdeniz’de Caulerpa",
    branches: ["Yayılma", "Örtü değişimi"],
    finding: "Yerel örtü değişimi",
    readout: "Akdeniz’e taşınan Caulerpa taxifolia bazı alanlarda geniş örtüler oluşturdu. Yerli alg ve deniz çayırı topluluklarıyla yer değiştirme gözlendi. Bunun ölçüsü bölgeye ve önceki habitat koşullarına bağlıdır.",
    example: "Caulerpa taxifolia’nın bazı Akdeniz habitatlarında yayılması ve yerel örtüye etkisi.",
  },
] as const;

const roleTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Kavram", "Hangi bilgi?", "Örnek"],
  rows: communityRolesStages.map(stage => [stage.title, stage.finding, stage.example]),
};

export const communityRolesSupplement = {
  title: communityRolesTitle,
  figureTitle: communityRolesTitle,
  appendSection: true as const,
  table: roleTable,
  paragraphs: [
    "Bir türün nerede ve nasıl yaşadığı, sayıca veya alan bakımından öne çıkması ve çevresindeki ağı nasıl etkilediği ayrı sorulardır. Baskınlık için sayı, biyokütle ya da örtü gibi ölçütü yaz. Kilit rol için türün sayısına göre etkisinin büyüklüğünü incele.",
    "Yerleşmiş yabancı bir tür için yayılma ve gözlenen zarar istilacılığın kanıtıdır. Yayılma sürecini, canlıların örtü değişimini ve su kalitesini ayrı ölç. Bir bölgede daha çok tür bulunması o bölgenin her istilaya karşı aynı ölçüde dirençli olacağını göstermez.",
  ],
  summary: "Kızılçam için uygun baskınlık ölçütünü, çayır köpeği için ağdaki işlevleri, Caulerpa için yerel yayılma ve zararı oku.",
};
