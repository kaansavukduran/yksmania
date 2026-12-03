import type { WorkedExample } from "./guides/types";

export const hydrogenDonorsTitle = "Verici değiştirilince noktalı temasın yönü";

const molecules = {
  ammonia: { name: "Amonyak", formula: "NH₃", center: "N", hydrogens: 3 },
  water: { name: "Su", formula: "H₂O", center: "O", hydrogens: 2 },
  fluoride: { name: "Hidrojen florür", formula: "HF", center: "F", hydrogens: 1 },
} as const;

export const hydrogenDonorPairs = [
  { donor: molecules.ammonia, acceptor: molecules.water },
  { donor: molecules.water, acceptor: molecules.ammonia },
  { donor: molecules.fluoride, acceptor: molecules.fluoride },
] as const;

export const donorPairName = ({ donor, acceptor }: typeof hydrogenDonorPairs[number]) => `${donor.formula} verici · ${acceptor.formula} alıcı`;
export const donorContact = ({ donor, acceptor }: typeof hydrogenDonorPairs[number]) => `${donor.center}–H···${acceptor.center}`;

const mixedExample: WorkedExample = {
  title: "Amonyak ile su arasında iki olası temas",
  prompt: "Bir NH₃ ile bir H₂O komşu. Her biri uygun yönde verici olabilir mi? Noktalı temasın iki olası gösterimini yaz.",
  strategy: "Bir tanecikte doğrudan N veya O’ya bağlı H’yi, diğerinde ortaklanmamış elektron çifti taşıyan merkezi ara.",
  steps: [
    { label: "Önce NH₃ verici", expression: donorContact(hydrogenDonorPairs[0]), explanation: "Amonyağın N–H grubundaki H, suyun O merkezine yönelir." },
    { label: "Rolleri değiştir", expression: donorContact(hydrogenDonorPairs[1]), explanation: "Suyun O–H grubundaki H, amonyağın N merkezine yönelir. Çizimde modeller ayrı konumlar olarak gösterilir.", figureTitle: hydrogenDonorsTitle },
  ],
  answer: `İki olası temas ${donorContact(hydrogenDonorPairs[0])} ve ${donorContact(hydrogenDonorPairs[1])}.`,
  check: "Her gösterimde H kendi molekülüne düz bağla, öteki merkezle noktalı temasla bağlıdır.",
  pitfall: "Yer değiştiren şeyin verici ve alıcı rolü olduğunu unutup H’yi öteki molekülün atomu saymak.",
};

export const hydrogenDonorSupplement = {
  title: hydrogenDonorsTitle,
  figureTitle: hydrogenDonorsTitle,
  paragraphs: [
    "Amonyakla suyu önce bir yönde, sonra rolleri değiştirerek incele. Vericinin N–H veya O–H bağı düz çizgidir. H’nin öteki molekülün elektron çifti taşıyan N veya O merkeziyle kurduğu hidrojen bağı noktalı çizgidir.",
    "İki HF molekülünde ilk H doğrudan kendi F’sine bağlıdır. Noktalı temas bu H ile öteki HF’nin F’si arasındadır. Şekiller olası yönlenmeleri ayrı ayrı gösterir.",
  ],
  summary: "NH₃ ve H₂O iki olası verici–alıcı yönü verir. HF çiftinde F–H···F okunur. Düz çizgi molekülün içinde, noktalı temas iki molekül arasındadır.",
  appendSection: true as const,
  examples: [mixedExample],
};
