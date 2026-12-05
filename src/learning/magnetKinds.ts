import type { WorkedExample } from "./guides/types";

export const magnetiteTitle = "Gerçek bir magnetit örneğini incele";
export const magnetKindsTitle = "Kalıcı mıknatıs ve elektromıknatısı ayır";
export const magnetKindsExampleTitle = "Akım kesilince hangi mıknatısın alanı kalır?";
export const magnetiteURL = "https://commons.wikimedia.org/w/index.php?title=File:Magnetite-118736.jpg&oldid=1032752401";
export const magnetiteLicenceURL = "https://creativecommons.org/licenses/by-sa/3.0/";

export function coilPoleReading(current: number) {
  if (current === 0) return { left: null, right: null };
  return current > 0 ? { left: "S", right: "N" } : { left: "N", right: "S" };
}

const example: WorkedExample = {
  title: magnetKindsExampleTitle,
  prompt: "Bir kalıcı çubuk mıknatıs ve demir çekirdekli ideal bir elektromıknatıs var. Elektromıknatısın akımı kesilirse hangisinin manyetik alanı sürer?",
  strategy: "Her düzeneğin alanını hangi etkinin oluşturduğunu belirle.",
  steps: [
    { label: "Kalıcı mıknatıs", explanation: "Bobin veya dış akım gerekmeden alan oluşturur." },
    { label: "Elektromıknatıs", explanation: "Akım kesilince bobinin akımdan doğan alanı kaybolur. Basit modelde çekirdekte kalıcı mıknatıslanma ihmal edilir.", figureTitle: magnetKindsExampleTitle },
  ],
  answer: "Kalıcı mıknatısın alanı sürer. İdeal elektromıknatısta akımdan gelen alan kaybolur.",
  check: "Gerçek çekirdekte zayıf kalıcı mıknatıslanma kalabilir. Bu, bobinin akım alanının hâlâ var olduğunu göstermez.",
  pitfall: "Her metal parça veya her magnetit örneği kendiliğinden güçlü kalıcı bir mıknatıs olmaz.",
};

export const magnetKindsSupplements = [{
  title: magnetiteTitle,
  figureTitle: magnetiteTitle,
  paragraphs: ["Fotoğraftaki örnek, parlak koyu yüzeyli magnetit (Fe₃O₄) kristalleridir. Doğal olarak mıknatıslanmış bazı magnetit örneklerine mıknatıs taşı denir. Yalnız görüntüden örneğin mıknatıslanma derecesi ölçülemez."],
  summary: "Magnetit bir mineraldir. Doğal mıknatıs taşı, doğal olarak mıknatıslanmış magnetittir.",
  appendSection: true as const,
}, {
  title: magnetKindsTitle,
  figureTitle: magnetKindsTitle,
  paragraphs: [
    "Yapay kalıcı mıknatıs, mıknatıslığını koruması için üretilir. Çubuk, U ve disk aynı malzeme sınıfının farklı şekillerde kullanılabileceği örneklerdir. Neodimyum–demir–bor mıknatıslar buna örnektir. Tutma kuvveti şekil, aradaki boşluk ve karşı yüzeye bağlıdır.",
    "Elektromıknatısta akımlı bobin ve çoğu kez bir demir çekirdek vardır. Sarım yönü sabitken akımı ters çevirmek kuzey ve güney uçlarını yer değiştirir. Akım kesildiğinde, ideal modelde bobinin oluşturduğu alan sıfırdır.",
  ],
  summary: "Kalıcı mıknatıs dış akıma bağımlı değildir. Elektromıknatısın bobin alanı akım yönüyle değişir.",
  table: {
    headers: ["Tür", "Öğrencinin ayırt edeceği özellik"],
    rows: [
      ["Doğal mıknatıs taşı", "Doğada mıknatıslanmış magnetit örneği"],
      ["Yapay kalıcı mıknatıs", "Dış akım gerektirmeden kendi alanını korur"],
      ["Elektromıknatıs", "Bobin alanı akımla oluşur ve tersine çevrilebilir"],
    ],
  },
  examples: [example],
  appendSection: true as const,
}];
