import type { GuideSection, WorkedExample } from "./guides/types";

export const vibrationSourceTitle = "Cetvel, gitar teli ve sarkaç nasıl titreşir?";

export const vibrationSourceSection: GuideSection = {
  title: vibrationSourceTitle,
  figureTitle: vibrationSourceTitle,
  paragraphs: [
    "Titreşim denge konumu çevresinde tekrarlanan harekettir. Çizimde kesikli çizgi dengeyi gösterir. Üç örnekte de izlenen nokta bir tam titreşim sonra başlangıçtaki durumuna döner.",
    "Cetvelin bir ucu sabittir ve serbest ucu daha çok hareket eder. Gitar telinin iki ucu sabittir. Basit tel modelinde ortası daha çok hareket eder. Sarkacın askı noktası sabittir ve ağırlık bir yay boyunca salınır.",
    "Sürgü bir titreşimin ne kadarının geçtiğini gösterir. Aynı sürgü yeri, üç aygıtın gerçek hayatta aynı sürede titreştiği anlamına gelmez.",
  ],
};

export const vibrationSourceExample: WorkedExample = {
  title: "Aynı yere ilk dönüş ve tam titreşim",
  prompt: "Bir gitar telinin ortasındaki işaret, denge çizgisinden yukarı doğru geçiyor. İlk kez 0,08 saniye sonra yine denge çizgisine ulaşıyor ve bu defa aşağı gidiyor. Telin periyodu kaç saniyedir?",
  strategy: "Bir tam titreşim için konumla birlikte hareket yönü de ilk duruma dönmeli.",
  steps: [
    { label: "İlk geçiş", explanation: "Yukarı giden işaret ilk seferinden yarım periyot sonra aşağı doğru aynı yerden geçer.", figureTitle: vibrationSourceTitle },
    { label: "Tam tekrar", expression: "T = 2 × 0,08 s = 0,16 s", explanation: "Diğer yarım periyot da geçince denge konumundaki hareket yeniden yukarı yönlüdür." },
  ],
  answer: "Periyot 0,16 s.",
  check: "0,08 s’de işaret aynı konumdadır ve hareket yönü terstir. 0,16 s’de yön de ilk değerini alır.",
  pitfall: "İşaretin ilk kez denge çizgisine dönmesini bir tam titreşim saymak.",
};
