import type { GuideSection, WorkedExample } from "./guides/types";

export const pigmentTransferTitle = "Pigmentten tepkime merkezine enerjiyi izle";
export const organelleMapTitle = "Tilakoit, granum ve stromayı aynı kesitte bul";

export const organelleMap: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Yapı", "Kesitte görünümü", "Öğrenirken izle"],
  rows: [
    ["Tilakoit", "Zarla çevrili tek yassı kese", "Klorofil ve ışığa bağlı tepkime düzenekleri zarındadır."],
    ["Granum", "Üst üste duran tilakoit keseleri", "Bir yığın granum, birden fazla yığın grana olarak adlandırılır."],
    ["Stroma lameli", "Yığınları bağlayan ince zar bölgesi", "Tilakoit zar ağı kloroplastın içinde uzanır."],
    ["Stroma", "Keselerin çevresindeki sıvı bölge", "Karbon bağlayan enzimler burada çalışır."],
    ["Tilakoit lümeni", "Kesenin iç bölmesi", "Işığa bağlı tepkimelerde proton birikimini izlediğimiz bölme."],
  ],
};

export const pigmentTransferExample: WorkedExample = {
  title: "Enerji okunu elektron okundan ayır",
  prompt: "Bir yardımcı pigment ışık soğuruyor. Tepkime merkezine ulaşan enerji, oradaki klorofilden ilk elektron alıcısına aktarımı başlatıyor. Enerji ve elektron hangi okları izler?",
  strategy: "Şemada enerji aktarımını ve elektronun yer değiştirdiği adımı ayrı izle.",
  steps: [
    { label: "Işığın soğurulduğu pigmenti bul", explanation: "Yardımcı pigment ışığı soğurunca uyarılır. Uyarılma enerjisi komşu pigmentler üzerinden tepkime merkezine aktarılabilir.", figureTitle: pigmentTransferTitle },
    { label: "Elektronun ayrıldığı yeri bul", explanation: "Tepkime merkezindeki uyarılmış klorofil bir elektronu ilk alıcıya verir. Bu ok, pigmentler arasındaki enerji aktarımı oklarından farklı bir olayı gösterir." },
  ],
  answer: "Enerji yardımcı pigmentlerden tepkime merkezine, elektron tepkime merkezindeki klorofilden ilk alıcıya aktarılır.",
  check: "Enerjinin ulaştığı merkez aynı zamanda ilk elektron alıcısına elektron veren klorofili barındırır.",
  pitfall: "Pigmentler arasındaki her enerji aktarımı okunu bir elektronun yer değiştirmesi gibi okuma.",
};
