import type { WorkedExample } from "./guides/types";

export const flowDiagramTitle = "Başvuru şemasındaki iki yolu izle";
export const flowNodes = {
  start: "Formu doldur",
  check: "Alanları kontrol et",
  fix: "Formu düzelt",
  send: "Başvuruyu gönder",
} as const;

export const flowPaths = [
  {
    label: "Bütün şema",
    route: [flowNodes.start, flowNodes.check],
    note: "Kontrol düğümünde iki çıkış vardır. İlerlemeden önce okun üzerindeki koşulu oku.",
  },
  {
    label: "Alan eksik",
    route: [flowNodes.check, flowNodes.fix, flowNodes.start, flowNodes.check],
    note: "Eksik alan varsa form düzeltilir. Göndermeden önce form yeniden kontrol edilir.",
  },
  {
    label: "Alanlar tam",
    route: [flowNodes.check, flowNodes.send],
    note: "Gerekli alanlar tam olduğunda gönderme adımına geçilir. Şema, başvurunun kabul edildiğini söylemez.",
  },
] as const;

export const flowDiagramExample: WorkedExample = {
  title: "Eksik form neden hemen gönderilmez?",
  prompt: "Bir başvuruda e-posta alanı boş kalmış. Şemaya göre hangi adımlar izlenir? E-posta eklenince gönderme kendiliğinden gerçekleşir mi?",
  strategy: "Kontrol düğümünden hangi koşulun sağlandığını bul ve okun yönünü izle.",
  steps: [
    { label: "Giden oku seç", explanation: "Gerekli alan boşsa “Eksik varsa” okunu izle. Bu ok form düzeltmeye gider.", figureTitle: flowDiagramTitle },
    { label: "Dönüş yolunu takip et", explanation: "Formu düzelttikten sonra yeniden kontrol et. Sonraki kontrolde bütün alanlar tam olduğunda gönderme adımına geç." },
  ],
  answer: "Eksik form düzeltilir ve yeniden kontrol edilir. Gönderme adımı, kontrolde gerekli alanlar tam olarak görüldüğünde gelir.",
  check: "“Alan eksik” ve “Alanlar tam” adımlarını sırayla aç. Aynı kontrol kutusundan çıkan iki okun hangi kutulara gittiğini karşılaştır.",
  pitfall: "Okun yönünü ters çevirme veya koşulu atlayıp her formu gönderilmiş sayma.",
};
