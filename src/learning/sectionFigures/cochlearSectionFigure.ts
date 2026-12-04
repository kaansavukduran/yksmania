import { A, C, L, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const stages = ["Üç kanal ve iki sıvı", "Korti organının yeri", "Temel zar hareket edince"];

export const cochlearSectionFigure = mk({
  caption: "Kokleanın enine kesiti ve Korti organının büyütülmüş öğretim modeli. İki çizim farklı ölçeklerdedir.",
  alt: "Kesitte üstte perilenfli vestibüler kanal, ortada endolenfli koklear kanal, altta perilenfli timpanik kanal bulunur. Büyütmede Korti organının tüylü hücreleri temel zar üzerindedir. Üstte çatı zarı, altta sinir lifi görülür.",
  h: 320,
  steps: stages,
  draw: (_value, step) => {
    if (step === 0) {
      const els: El[] = [
        S([[97, 159], [89, 90], [131, 43], [200, 38], [253, 71], [284, 149]], { tone: "c", fill: "c" }),
        S([[97, 160], [284, 150], [246, 218], [126, 218]], { tone: "a", fill: "a" }),
        S([[126, 220], [246, 220], [270, 258], [236, 290], [158, 292], [104, 268]], { tone: "c", fill: "c" }),
        L(127, 218, 246, 218, { tone: "ink", bold: true }),
        C(210, 208, 8, { tone: "warn", fill: "warn" }),
        T(177, 92, "Perilenf", "c", { tone: "c", bold: true }),
        T(170, 181, "Endolenf", "c", { tone: "a", bold: true }),
        T(179, 260, "Perilenf", "c", { tone: "c", bold: true }),
        ...lead(253, 92, 320, 78, "Vestibüler kanal", "c"),
        ...lead(268, 173, 320, 157, "Koklear kanal", "a"),
        ...lead(247, 218, 320, 216, "Temel zar", "ink"),
        ...lead(261, 253, 320, 274, "Timpanik kanal", "c"),
      ];
      return { els, readout: ["Vestibüler ve timpanik kanallarda perilenf bulunur. İkisinin arasındaki koklear kanal endolenf içerir. Korti organı koklear kanalın tabanındaki temel zarın üzerindedir."] };
    }

    const shifted = step === 2;
    const membrane = shifted ? 205 : 228;
    const ciliaryShift = shifted ? 12 : 0;
    const els: El[] = [
      S([[119, 118], [148, 91], [208, 85], [269, 102], [286, 119], [243, 130], [181, 130], [137, 128]], { tone: "c", fill: "c" }),
      S([[83, 230], [156, membrane], [244, membrane], [312, 230]], { tone: "a", open: true, bold: true }),
      ...lead(280, 111, 337, 109, "Çatı zarı", "c"),
      ...lead(246, membrane, 337, 219, "Temel zar", "a"),
      ...lead(247, membrane - 42, 337, 164, "Tüylü hücreler", "b"),
    ];
    for (const x of [143, 199, 246]) {
      els.push(S([[x - 11, membrane - 12], [x - 13, membrane - 47], [x + 12, membrane - 47], [x + 10, membrane - 11]], { tone: "b", fill: "b" }));
      for (const dx of [-6, 0, 6]) els.push(L(x + dx, membrane - 48, x + dx + ciliaryShift, membrane - 66 - dx / 2, { tone: "b" }));
    }
    els.push(S([[145, membrane - 9], [163, 254], [192, 270], [280, 270]], { open: true, tone: shifted ? "warn" : "muted", bold: shifted }));
    els.push(T(293, 270, "Duyu nöronu", "e", { tone: shifted ? "warn" : "muted" }));
    if (shifted) els.push(A(81, 248, 81, 194, "warn", { bold: true }));

    return { els, readout: [shifted
      ? "Temel zar hareket edince tüy uzantıları göreli harekete bağlı olarak eğilebilir. Tüylü hücrenin yanıtı kimyasal iletimi değiştirir. Aksiyon potansiyelleri duyu nöronunun lifinde taşınır."
      : "Temel zar Korti organını taşır. Çatı zarı tüylü hücrelerin üstündedir. Model ayrıntıları sadeleştirir. Bütün tüylü hücrelerin uzantısı çatı zarına aynı biçimde bağlanmaz."] };
  },
});
