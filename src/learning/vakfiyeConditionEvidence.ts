import type { GuideSection, WorkedExample } from "./guides/types";
import { seg, txt, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";
import { node } from "./sectionFigures/historyFigures059Kit";

export const vakfiyeConditionTitle = "Aynı çıkarımı iki çözüm yoluyla denetle";

const cases = [
  {
    label: "Süre kaydı yok",
    clause: "Mal, kira, yardım amacı ve yönetici kayda geçti. Süreye ilişkin ayrı bir cümle yok.",
    status: "Dayanak yok",
    explanation: "Kurucunun ölümüyle hizmetin sona erdiği sonucunu bu metinden çıkaramazsın.",
    tone: "muted",
  },
  {
    label: "Hizmet sürüyor",
    clause: "Kurucunun ölümünden sonra da yönetici gelirleri aşevine ayırmaya devam eder.",
    status: "Metinle çelişir",
    explanation: "Bitiş iddiası, hizmetin süreceğini söyleyen açık cümleyle çelişiyor.",
    tone: "warn",
  },
  {
    label: "Hizmet sona eriyor",
    clause: "Bu kurmaca kayıtta aşevine ayrılan yardımın kurucunun ölümüyle sona ereceği yazıyor.",
    status: "Metin destekler",
    explanation: "Bitiş koşulu cümlede açıkça verildi. Bu çıkarım yalnız bu kurmaca kayda aittir.",
    tone: "c",
  },
] satisfies { label: string; clause: string; status: string; explanation: string; tone: Tone }[];

export const vakfiyeConditionFigure: FigureDef = {
  caption: "Süre kaydını değiştir. Aynı iddianın dayanağını yeniden denetle.",
  alt: "Üç düğme süre kaydı yok, hizmet sürüyor ve hizmet sona eriyor seçeneklerini açar. Soldaki üç kayıttan seçileni, sağındaki kanıta dayalı karara bir çizgi bağlar.",
  picks: cases.map(({ label, clause, status, explanation }) => ({
    label,
    title: status,
    detail: [clause, explanation],
  })),
  draw: (_value, _step, pick) => {
    const selected = pick === undefined || pick < 0 ? 0 : pick;
    const current = cases[selected];
    const currentY = 5.5 - selected * 1.75;
    return {
      els: [
        ...cases.flatMap(({ label, tone }, index) =>
          node(v(3.45, 5.5 - index * 1.75), 6.1, 1.18, label, tone, { on: index === pick, pick: index }),
        ),
        seg(v(6.5, currentY), v(7.28, currentY), { tone: "muted" }),
        seg(v(7.28, currentY), v(7.28, 3.75), { tone: "muted" }),
        seg(v(7.28, 3.75), v(8.0, 3.75), { tone: "muted" }),
        ...node(v(10.9, 3.75), 5.8, 1.35, current.status, current.tone),
        txt(v(0, 6.25), " ", "c"),
        txt(v(14.15, 1.15), " ", "c"),
      ],
      readout: [current.clause, current.explanation],
    };
  },
};

export const vakfiyeConditionExample: WorkedExample = {
  title: "Dayanak yok ve karşı kanıt arasındaki fark",
  prompt: "Bir metinde vakfın geliri ve yöneticisi açıklanıyor. Kurucunun ölümünden sonraki durum belirtilmiyor. İkinci metin aynı koşullara vakfın çalışmaya devam edeceği bilgisini ekliyor. Bitiş iddiasına ilişkin kararın nasıl değiştiğini açıkla.",
  strategy: "Ayrıntılı yolda verilenleri ayır. Kısa yolda doğrudan süreyi bildiren cümleyi ara.",
  steps: [
    { label: "Ayrıntılı yol", explanation: "İlk metin malı, geliri ve yönetimi verir. Bunlardan hiçbiri, kurucunun ölümünde vakfın sona ereceğini belirtmez.", figureTitle: vakfiyeConditionTitle },
    { label: "Kısa yol", explanation: "İddianın koşuluna, yani ölümden sonraki süreye odaklan. İlk metinde koşul hakkında cümle yok." },
    { label: "Ek kanıtı uygula", explanation: "İkinci metinde hizmetin süreceği belirtilince bitiş iddiası açıkça metne aykırı olur." },
  ],
  answer: "İlk kayıtta bitişin dayanağı yok. İkinci kayıtta bitiş iddiası açık ifadeyle çelişiyor.",
  check: "Yeni bir metinde tam tersi bir kapanış koşulu verilirse, yalnız o metin için kararını değiştir.",
  pitfall: "Bir cümlede kanıt bulamayınca metnin doğrudan tersini söylediğini sanmak.",
};

export const vakfiyeConditionSection: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: vakfiyeConditionTitle,
  figureTitle: vakfiyeConditionTitle,
  paragraphs: [
    "Ayrıntılı yolda malı, geliri, amacı, yöneticiyi ve süreyi ayır. Kısa yolda kavramlar biliniyorsa doğrudan sorulan koşulu bildiren cümleyi ara. İki yol aynı metin kanıtıyla sonuçlanmalı.",
  ],
  summary: "Süreye ilişkin açık bilgi yoksa dayanak yoktur. Sürenin tersi açıkça yazılıysa karşı kanıt vardır.",
  appendSection: true,
  table: {
    headers: ["Süre kaydı", "Bitiş iddiası hakkında karar"],
    rows: cases.map(({ label, status }) => [label, status]),
    rowHeaders: true,
    layout: "table",
  },
  examples: [vakfiyeConditionExample],
};
