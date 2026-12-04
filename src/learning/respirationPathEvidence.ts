import type { WorkedExample } from "./guides/types";

export const respirationInputsTitle = "Başka besinler farklı noktalardan katılır";
export const respirationPeasTitle = "Çimlenen tohum bir gaz ölçeri hareket ettirir";
export const glycolysisCarbonTraceTitle = "Glikozun altı karbonunu iki kolda izle";

const fuelExample: WorkedExample = {
  title: "Bir trigliserit, iki ayrı giriş yolu",
  prompt: "Bir hücrede trigliserit parçalanıyor. Gliserol ile yağ asitlerinin solunuma katıldığı noktaları çizimde bul.",
  strategy: "Önce trigliseritin iki ürününü ayır, sonra her ürünün vardığı ilk ara maddeyi izle.",
  steps: [
    { label: "Gliserolü izle", expression: "Gliserol → trioz fosfat → piruvat", explanation: "Gliserol uygun dönüşümlerden sonra glikolizin üç karbonlu ara ürünlerine katılabilir.", figureTitle: respirationInputsTitle },
    { label: "Yağ asitlerini izle", expression: "Yağ asitleri → β-oksidasyon → asetil-CoA", explanation: "Yağ asidi zinciri basamaklı olarak kısalır. Yaygın çift karbonlu yağ asitlerinde açılan iki karbonlu birimler asetil-CoA olarak döngüye girebilir." },
  ],
  answer: "Gliserol glikolizin ara noktasına, yağ asidi asetil-CoA yoluna katılabilir.",
  check: "İki giriş farklı yerlerde. İkisi de ortak basamaklara ürün sağlayabilir.",
  pitfall: "İki ürünü de glikolizin başında glikozla aynı kutuya koymak.",
};

const peaExample: WorkedExample = {
  title: "Oksijen kullanıldığı hâlde sıvı neden durabilir?",
  prompt: "Modelde tohum 6 birim O₂ tüketirken eşit hacimde CO₂ verir. CO₂ gazda kalırsa ve tamamen tutulursa göstergenin iki durumda nasıl değiştiğini bul.",
  strategy: "Tüketilen ve gaz bölmesinde kalan hacimleri aynı işaretli toplamda yaz.",
  steps: [
    { label: "CO₂ gazda kalıyor", expression: "−6 + 6 = 0 birim", explanation: "Toplam gaz hacmi modelde değişmez. O₂ tüketimi sürer.", figureTitle: respirationPeasTitle },
    { label: "CO₂ tutuluyor", expression: "−6 + 0 = −6 birim", explanation: "Sabit ortam koşullarında renkli sıvı hacim azalmasına karşılık kılcal boruda içeri ilerler." },
  ],
  answer: "İlk durumda net hareket görülmez. İkinci durumda sıvı içeri ilerler.",
  check: "Sabit sıcaklık ve sızdırmazlık kabulüyle karşılaştırmayı yap, canlı olmayan kontrolü de gözle.",
  pitfall: "Kımıldamayan göstergeden tohumun hiç solunum yapmadığı sonucunu çıkarmak.",
};

export const respirationPathSupplements = [
  {
    title: "Glikoliz: yatırım ile başlar",
    figureTitle: glycolysisCarbonTraceTitle,
    paragraphs: [],
    summary: "Bir glikoz iki adet üç karbonlu kola ayrılır. İki kolun toplamında 2 piruvat, 2 NADH ve 4 ATP oluşur. Başta harcanan 2 ATP çıkarıldığında net kazanç 2 ATP olur.",
    workedStep: { title: "Üç glikozun glikoliz defteri", index: 0 },
  },
  {
    title: respirationInputsTitle,
    figureTitle: respirationInputsTitle,
    paragraphs: [],
    summary: "Glikoz glikolizin başına, gliserol uygun dönüşümlerle glikoliz ara ürünlerine, yaygın çift karbonlu yağ asitleri β-oksidasyonla asetil-CoA’ya katılır. Amino asitlerde azot uzaklaştırıldıktan sonra giriş noktası karbon iskeletinin yapısına ve izlediği yola bağlıdır.",
    examples: [fuelExample],
  },
  {
    title: respirationPeasTitle,
    figureTitle: respirationPeasTitle,
    paragraphs: [],
    summary: "Aynı sıcaklık ve basınç koşullarında CO₂ tutulduğunda gaz hacmindeki azalma O₂ tüketimini gösterebilir. Canlı olmayan kontrol, ortamın tek başına oluşturduğu hareketi ayırt etmeye yardım eder.",
    examples: [peaExample],
  },
];
