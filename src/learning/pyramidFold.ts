export const pyramidFoldTitle = "Karton piramidi katlayınca kesit nasıl görünür?";
export type Point3 = readonly [number, number, number];
export type Fold = 0 | 0.5 | 1;
export type Cut = "parallel" | "axial";
export type Shape = "Kare" | "Üçgen" | "Beşgen";

export const baseCorners: readonly Point3[] = [[-3,-3,0],[3,-3,0],[3,3,0],[-3,3,0]];
const apex: Point3 = [0,0,4];
const faceHeight = Math.hypot(3,4);
const hingeAngle = Math.acos(-3/faceHeight);

export function foldedFaces(fold: Fold): Point3[][] {
  return baseCorners.map((a,index) => {
    const b = baseCorners[(index+1)%4];
    const midX = (a[0]+b[0])/2;
    const midY = (a[1]+b[1])/2;
    // The moving tip stays on the circle of radius 5 about the hinge midpoint.
    const factor = 1 + faceHeight*Math.cos(fold*hingeAngle)/3;
    const tip: Point3 = fold === 1 ? apex : [midX*factor,midY*factor,faceHeight*Math.sin(fold*hingeAngle)];
    return [a,b,tip];
  });
}

export function projectPoint([x,y,z]: Point3, fold: Fold): [number,number] {
  const yaw = fold*25*Math.PI/180;
  const elevation = (90-fold*62)*Math.PI/180;
  const scale = 12+13*fold;
  const across = x*Math.cos(yaw)-y*Math.sin(yaw);
  const down = (x*Math.sin(yaw)+y*Math.cos(yaw))*Math.sin(elevation)-z*Math.cos(elevation);
  const centreY = fold === 0.5 ? 137 : 108+37*fold;
  return [150+scale*across,centreY+scale*down];
}

type Section = {
  label: string; guide: string; shape: Shape; points: readonly Point3[];
  plane: readonly Point3[]; lengths: string; calculation: string; reason: string;
};
export const pyramidCuts: Record<Cut,Section> = {
  parallel: {
    label: "Tabana paralel", guide: "Düzlem, tabandan 2 cm yüksekte ve tabana paralel.",
    shape: "Kare", points: [[-1.5,-1.5,2],[1.5,-1.5,2],[1.5,1.5,2],[-1.5,1.5,2]],
    plane: [[-3.8,-3.8,2],[3.8,-3.8,2],[3.8,3.8,2],[-3.8,3.8,2]],
    lengths: "Kenar 3 cm", calculation: "3 × 3 = 9 cm²",
    reason: "Düzlem dört yan ayrıtı tam ortalarında keser. Tepeden kesite uzaklık, toplam yüksekliğin yarısıdır. Kesitin kenarı da taban kenarının yarısı olan 3 cm’dir.",
  },
  axial: {
    label: "Tepeden dik", guide: "Düzlem tepeden ve iki karşı taban kenarının orta noktalarından geçiyor.",
    shape: "Üçgen", points: [[-3,0,0],[3,0,0],apex],
    plane: [[-3.8,0,0],[3.8,0,0],[3.8,0,4.7],[-3.8,0,4.7]],
    lengths: "Taban 6 cm · Dik yükseklik 4 cm", calculation: "6 × 4 / 2 = 12 cm²",
    reason: "Tabandaki iki orta nokta arası 6 cm’dir. İki yan yüzdeki kesim izleri tepede birleşir. Ortaya çıkan ikizkenar üçgenin dik yüksekliği 4 cm, eş kenarları 5 cm’dir.",
  },
};

export const pyramidFoldSupplement = {
  title: pyramidFoldTitle,
  figureTitle: pyramidFoldTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir sergi için kare tabanlı karton bir piramit yapıyorsun. Açınımda 6 cm’lik karenin dört kenarına birer ikizkenar üçgen bağlı. Her üçgenin tabana dik yüksekliği 5 cm. Üçgenleri katladığında dört uç taban merkezinin üzerinde birleşir.",
    "Karşı iki taban kenarının orta noktalarından ve tepeden geçen düzlemi düşün. Tepe, taban merkezi ve bir kenarın ortası dik üçgen oluşturur. Yatay uzaklık 3 cm, eğik uzaklık 5 cm olduğundan piramidin dik yüksekliği √(5² − 3²) = 4 cm’dir.",
  ],
  summary: "6 cm kare tabanlı, dik yüksekliği 4 cm olan piramitte yarı yükseklikten tabana paralel kesit 3 cm kenarlı karedir. Tepeden ve karşı kenar ortalarından geçen dik kesit, tabanı 6 cm ve yüksekliği 4 cm olan ikizkenar üçgendir.",
  recall: [{
    prompt: "Tabana paralel kesitte kenarlar yarıya indi. Kesit alanı taban alanının kaçta kaçı olur?",
    answer: "Dörtte biri. Benzer karelerin kenar oranı 1/2, alan oranı (1/2)² = 1/4 olur. 36 cm²’den 9 cm²’ye iner.",
  }],
};
