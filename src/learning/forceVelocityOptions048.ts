import { txt, type Question } from "../domain/model";
import { timePlot } from "./sourceTimePlot";
const mass = 2;
const force = 4;
const seconds = 3;
const acceleration = force / mass;
const finalVelocity = acceleration * seconds;
const optionLabels = ["Grafik I", "Grafik II", "Grafik III", "Grafik IV"] as const;
const readings = [[0, 3], [2, 2], [0, finalVelocity], [2, 2 + finalVelocity]] as const;

export const forceVelocityQuestion = {
  id: "newton-sabit-kuvvet-hiz-zaman-gorselli",
  prompt: txt(`Durgun ${mass} kg cisme ${seconds} saniye boyunca aynı yönde sabit ${force} N net kuvvet etki ediyor. Hangi hız–zaman grafiği bu hareketi gösterir?`),
  options: optionLabels.map(txt),
  answer: 2,
  hint: txt("Sabit net kuvvet, sabit ivme demektir. Hızın başlangıç değerini ve her saniyedeki değişimini ayrı düşün."),
  explanation: txt(`İvme ${force}/${mass} = ${acceleration} m/s². Cisim durgun olduğu için hız sıfırdan başlar ve ${seconds}. saniyede ${finalVelocity} m/s olur. Grafiğin doğrusu orijinden geçer.`),
  skill: "Hız–zaman grafiği seçme",
  guidance: {
    knowledge: ["Net kuvvet bölü kütle ivmeyi verir. İvme sabitse hız, her eşit sürede aynı miktarda değişir."],
    strategy: "İlk hızını ve eğimini bul. Doğrunun başlangıç değeri v₀, eğimi ivme olmalı.",
    steps: [
      `a = ${force} N / ${mass} kg = ${acceleration} m/s². Hız her saniyede ${acceleration} m/s artar.`,
      `Durgun başladığı için v₀ = 0. ${seconds}. saniyede v = ${acceleration} × ${seconds} = ${finalVelocity} m/s. Orijinden geçen ve bu değere ulaşan doğruyu seç.`,
    ],
    optionReasons: [
      "Grafik I sıfırdan başlar ama her saniyede yalnız 1 m/s artış gösterir. Hesaplanan ivme 2 m/s².",
      "Grafik II sabit hız gösterir. Düşeyde okunan 2, hızın değeridir. İvme grafiğin eğiminden okunur ve burada eğim sıfır.",
      "Grafik III doğrudur. Durgun başlangıç ve üç saniyedeki 6 m/s artış birlikte sağlanır.",
      "Grafik IV doğru eğime sahip, fakat 2 m/s başlangıç hızı gösteriyor. Cisim durgun başlıyor.",
    ],
    commonError: "İvmeyi hızın kendisi sanma. Hız–zaman grafiğinde ivme düşey eksen değeri değil, eğimdir.",
    check: `Ölçülen hız artışı ${finalVelocity} m/s. ${seconds} s’ye bölünce ${acceleration} m/s², kütleyle çarpılınca ${force} N elde edilir.`,
  },
} satisfies Question;

export const forceVelocityFigureData = {
  readings,
  optionFigures: readings.map((reading, i) => timePlot(optionLabels[i], "v", "hız", "m/s", reading, seconds)),
  hintFigure: timePlot("Sabit net kuvvet", "F", "net kuvvet", "N", [force, force], seconds),
  stepFigures: [
    timePlot("Sabit ivme", "a", "ivme", "m/s²", [acceleration, acceleration], seconds),
    timePlot("Başlangıçtan son hıza", "v", "hız", "m/s", readings[forceVelocityQuestion.answer], seconds),
  ],
};
