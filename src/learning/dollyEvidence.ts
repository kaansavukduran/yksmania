import type { GuideSection } from "./guides/types";

export const dollyContributionTitle = "Dolly örneğinde çekirdek ve sitoplazma";

export const dollyHistoricalSource = {
  label: "Roslin Enstitüsü · Dolly’nin yaşamı",
  url: "https://vet.ed.ac.uk/roslin/about/history/dolly/facts/life-of-dolly",
};

const dollyContributions: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Koyun ve rolü", "Dolly’ye katkısı", "Yorumun sınırı"],
  rows: [
    ["Finn Dorset · çekirdek vericisi", "Çekirdek DNA’sının kaynağı", "Çekirdek dizisinin ortaklığı her özelliğin aynı olacağını göstermez."],
    ["Scottish Blackface · yumurta vericisi", "Sitoplazma ve mitokondri DNA’sının başlıca kaynağı", "Çekirdek DNA’sı ile mitokondri DNA’sının kaynakları ayrı izlenir."],
    ["Scottish Blackface · taşıyıcı", "Gebelikte gelişim ortamı", "Yumurta vericisi ve gebeliği taşıyan koyun iki ayrı hayvandır."],
  ],
};

export const dollyContributionSupplement = {
  title: dollyContributionTitle,
  figureTitle: dollyContributionTitle,
  paragraphs: [],
  table: dollyContributions,
  summary: "Dolly 1996’da doğdu. 1997’de duyurulan örnekte çekirdek DNA’sının kaynağı, yumurta sitoplazmasının kaynağı ve gebelik ortamı farklı katkılardır.",
};
