import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, seg, txt, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const ottomanTwoFrontsTitle = "Batıda ve doğuda değişen gelişmeler";
export const ottomanTwoFrontsSource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=67";

const events = [
  {
    year: 1396, label: "Niğbolu", group: "Rumeli", tone: "b" as Tone,
    detail: "Niğbolu’da Haçlı kuvvetlerinin yenilmesi, Yıldırım Bayezid’in batıdaki konumunu güçlendirdi.",
  },
  {
    year: 1400, label: "Sivas", group: "Anadolu", tone: "a" as Tone,
    detail: "Timur’un Sivas’ı ele geçirmesi, Anadolu’da iki hükümdar arasındaki gerilimi artırdı.",
  },
  {
    year: 1402, label: "Ankara", group: "Anadolu", tone: "a" as Tone,
    detail: "Yıldırım Bayezid ile Timur’un orduları Ankara yakınında karşılaştı. Yenilgi sonrasında merkezî otorite sarsıldı.",
  },
] as const;

const xForYear = (year: number) => 1.42 + (year - 1396) * 1.35;

export const ottomanTwoFrontsFigure: FigureDef = {
  caption: "Yatay eksen yılı, iki satır coğrafi alanı gösterir. Üç olayı sırayla seçip yer ile sonucu karşılaştır.",
  alt: "1396 ve 1402 arasındaki çizelgenin üst satırı Rumeli, alt satırı Anadolu. Niğbolu Rumeli’de 1396, Sivas Anadolu’da 1400, Ankara Anadolu’da 1402.",
  source: { label: "OGM Tarih 10 · Ankara Savaşı", url: ottomanTwoFrontsSource },
  steps: events.map(({ label }) => label),
  draw: (_, step) => {
    const selected = events[step];
    return {
      els: [
        txt(v(5.7, 5.38), "Rumeli", "c", { bold: true }),
        seg(v(1.42, 4.82), v(9.52, 4.82), { tone: "muted" }),
        txt(v(2.1, 2.7), "Anadolu", "c", { bold: true }),
        seg(v(1.42, 2.14), v(9.52, 2.14), { tone: "muted" }),
        ...events.flatMap((event, index) => {
          const x = xForYear(event.year);
          const y = event.group === "Rumeli" ? 4.82 : 2.14;
          const tone = step === index ? event.tone : "muted";
          return [
            circle(v(x, y), step === index ? 0.2 : 0.12, { tone, fill: tone }),
            txt(v(x, y + 0.56), event.label, "c", { small: true, bold: step === index }),
            txt(v(x, y - 0.55), String(event.year), "c", { small: true }),
          ];
        }),
        txt(v(0.1, 6.57), " ", "c"),
        txt(v(11.08, 0.64), " ", "c"),
      ],
      readout: [selected.detail],
    };
  },
};

export const ottomanTwoFrontsExample: WorkedExample = {
  title: "Niğbolu’daki sonuç Ankara için ne söyler?",
  prompt: "Bir öğrenci, 1396’da Niğbolu’da başarı kazanılınca Anadolu’daki güvenlik sorununun da çözüldüğünü söylüyor. Üç olayın zamanını ve yerini karşılaştırarak bu çıkarımı denetle.",
  strategy: "Yılı ve coğrafi alanı ayrı oku. Her olay için doğrudan değişen durumu bir cümleyle yaz.",
  steps: [
    { label: "Rumeli’deki sonuç", explanation: "1396 Niğbolu, Rumeli’deki Haçlı seferine karşı Osmanlı başarısıdır.", figureTitle: ottomanTwoFrontsTitle },
    { label: "Anadolu’da değişen durum", explanation: "Timur 1400’de Sivas’ı aldı. 1402’de Ankara yakınında iki ordu karşı karşıya geldi.", figureTitle: ottomanTwoFrontsTitle },
    { label: "Çıkarımı denetle", explanation: "Batıdaki başarı ile Anadolu’da sonraki yıllarda ortaya çıkan çatışma aynı döneme sığar. Niğbolu’nun sonucu Anadolu’daki gerilimi açıklamak için tek başına yeterli bilgi vermez." },
  ],
  answer: "Niğbolu batıdaki konumu güçlendirdi. Sivas ve Ankara, Anadolu’da farklı bir güç mücadelesinin sürdüğünü gösterir.",
  check: "Her gelişmeyi yer, yıl ve sonuçla eşleştirdin mi? Önce olan olayın diğerini kendiliğinden açıkladığını varsaydın mı?",
  pitfall: "Bir bölgede kazanılan başarıyı aynı dönemdeki bütün bölgelerin güvenliğine genellemek.",
};

export const ottomanTwoFrontsSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: ottomanTwoFrontsTitle,
  figureTitle: ottomanTwoFrontsTitle,
  paragraphs: [
    "Osmanlı siyaseti Rumeli ve Anadolu’daki gelişmelerden aynı dönemde etkilendi. Rumeli, Osmanlıların Balkanlardaki toprakları için kullanılan addır. Niğbolu Tuna kıyısındadır. Sivas ve Ankara Anadolu’dadır.",
    "1396’daki Niğbolu zaferi batıdaki durumu güçlendirdi. Timur’un 1400’de Sivas’ı ele geçirmesi Anadolu’da gerilimi artırdı. Timur’a sığınan Anadolu beyleri ve karşılıklı talepler gibi birden fazla gelişme, 1402 Ankara Savaşı’na giden yolu etkiledi. Tarih sırası olayların ilişkisini araştırmaya yardım eder. Neden için ayrıca kanıt gerekir.",
  ],
  summary: "Rumeli’de 1396 Niğbolu zaferi. Anadolu’da 1400 Sivas’ın Timur tarafından alınması ve 1402 Ankara yenilgisi. Yer, yıl ve doğrudan sonucu ayrı oku.",
  examples: [ottomanTwoFrontsExample],
};
