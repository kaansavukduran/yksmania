import type { GuideSection, WorkedExample } from "./guides/types";

export const hangingChordTitle = "İki askıdan tek askıya geçince plak ne kadar iner?";

export const hangingChordSection: GuideSection = {
  title: hangingChordTitle,
  figureTitle: hangingChordTitle,
  paragraphs: [
    "A ve B, plağın aynı yükseklikteki askı noktaları. Bu yatay kirişin orta noktasını H diye adlandır. O merkezine inen dikme kirişi iki eş parçaya böler. A ve B arasındaki 24 cm’den HB = 12 cm çıkar. d = OH ve r = OB olduğunda O, H, B bir dik üçgen oluşturur.",
    "Plak tek iple en üst noktasından asılınca üst nokta, önceki A ve B ile aynı yükseklikte olur. İki durumda da ipler eşit uzunluktadır. İki ipte plağın altı kiriş düzeyinden d + r aşağıda, tek ipte 2r aşağıdadır. Aradaki iniş Δ = 2r − (d + r) = r − d olur.",
    "Şekilde inişi değiştir, sonra dik üçgeni aç. Pisagor’a d = r − Δ yazınca r² = 12² + (r − Δ)² olur. Kareleri açtığında iki taraftaki r² sadeleşir. Başka bir plak seçsen de aynı iki bağıntıyı kurabilirsin. Δ 12 cm olduğunda d = 0 olur ve kiriş çaptır.",
  ],
};

export const hangingChordExample: WorkedExample = {
  title: "Yükseklik farkından yarıçapı bul",
  prompt: "Bir yuvarlak plak, aralarında 24 cm olan iki düşey iple asılıdır. Aynı uzunlukta tek bir iple en üst noktasından asıldığında plağın alt noktası 8 cm aşağı iner. İplerin tavana bağlandığı noktalar aynı yükseklikte. Plağın yarıçapı kaç santimetredir?",
  strategy: "İki askı noktası arasını kiriş olarak al. İnişi merkezin kirişe uzaklığına çevir ve dik üçgen kur.",
  steps: [
    { label: "Verilenleri şekle yerleştir", explanation: "H orta nokta olduğundan 24 / 2 = 12 cm’lik yarım kiriş oluşur. Şekil ilk görünümde iki alt noktayı kıyaslar.", figureTitle: hangingChordTitle },
    { label: "Düşey farkı yaz", expression: "8 = 2r − (d + r) = r − d", explanation: "İki kısa ölçüyü aynı yatay düzeyden al. Buradan d = r − 8 çıkar." },
    { label: "Pisagor bağıntısını çöz", expression: "r² = 12² + (r − 8)² → 16r = 208 → r = 13", explanation: "r hipotenüstür. (r − 8)² = r² − 16r + 64 yazıp iki r² terimini sadeleştir." },
  ],
  answer: "13 cm",
  check: "Merkez dikmesi 13 − 8 = 5 cm. 5² + 12² = 13² ve iki taban arası fark 26 − 18 = 8 cm.",
  pitfall: "Dik kenara 24 cm yazma. Dikme kirişi ortaladığı için Pisagor’da 12 cm kullan.",
};
