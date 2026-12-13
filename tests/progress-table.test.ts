import { APP_VERSION } from "../src/version";
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { lessons, subjects } from "../src/domain/content";
import curriculum from "../src/data/curriculum.json";
import { lessonGuides } from "../src/learning/guides";
import { lessonTopic, studyTopics } from "../src/domain/studyPlan";
import { workshopTitles } from "../src/learning/player/workshops";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { foundationLessons } from "../src/learning/foundations";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { helpPanels } from "../src/learning/questionHelp";
import { osymRows } from "../src/learning/osym";
import { examCatalogue } from "../src/domain/exams";
import { recallCheckCount, recallCheckLessonCount } from "../src/learning/recallChecks";

/*
 * Machine-readable progress record. The table shown at the end of every Forge
 * round is generated here from the code and the two counter documents, so the
 * numbers cannot drift. `npm run progress` rewrites docs/ILERLEME.json and
 * docs/ILERLEME.md; the plain test run fails if they are stale.
 */
const SHEET_INVENTORY: [id: string, name: string, sheets: number][] = [
  ["tyt-turkce", "TYT Türkçe", 33],
  ["tyt-matematik", "TYT Matematik", 38],
  ["tyt-geometri", "TYT Geometri", 32],
  ["tyt-fizik", "TYT Fizik", 24],
  ["tyt-kimya", "TYT Kimya", 56],
  ["tyt-biyoloji", "TYT Biyoloji", 36],
  ["tyt-tarih", "TYT Tarih", 24],
  ["tyt-cografya", "TYT Coğrafya", 40],
  ["tyt-felsefe", "TYT Felsefe", 17],
  ["tyt-din", "TYT Din", 20],
  ["ayt-matematik", "AYT Matematik", 17],
  ["ayt-geometri", "AYT Geometri", 4],
  ["ayt-fizik", "AYT Fizik", 46],
  ["ayt-kimya", "AYT Kimya", 55],
  ["ayt-biyoloji", "AYT Biyoloji", 75],
];
const text = (v: unknown) => (typeof v === "string" ? v : ((v as { tr?: string } | undefined)?.tr ?? ""));
const tr = (n: number) => n.toLocaleString("tr-TR");
const pct = (a: number, b: number) => (b ? "%" + ((100 * a) / b).toFixed(2).replace(".", ",") : "—");
const frac = (a: number, b: number) => `${tr(a)} / ${tr(b)} · ${pct(a, b)}`;

function compute() {
  const ledger = readFileSync("docs/ISLEME_SAYACI.md", "utf8");
  const sheetsDone: Record<string, number> = {};
  for (const m of ledger.matchAll(/^\| \d{3} (TYT|AYT) (\S+(?: Kültürü)?) – [^|]*\(kopya kâğıdı\)/gm)) {
    const key = `${m[1]} ${m[2]}`.replace("Din Kültürü", "Din");
    const id = SHEET_INVENTORY.find(([, name]) => name === key)?.[0];
    if (id) sheetsDone[id] = (sheetsDone[id] ?? 0) + 1;
  }
  const pdf = ledger.match(/Okunduğu doğrulanan PDF toplamı[^|]*\|\s*(\d+) \/ ([\d.]+)/);
  const sheetTotals = ledger.match(
    /^\| \*\*Genel toplam\*\* \| \*\*(\d+)\*\* \| \*\*(\d+)\*\* \|/m,
  );
  const osymDoc = readFileSync("docs/OSYM_SAYACI.md", "utf8");
  const osym = osymDoc.match(/sayac:osym-pdf islenen=(\d+) toplam=(\d+)/);
  if (!pdf || !sheetTotals || !osym) {
    throw new Error("Kaynak sayaçlarının beklenen kayıtları bulunamadı.");
  }
  const ogmPdfDone = Number(pdf[1]);
  const ogmPdfTotal = Number(pdf[2].replace(/\./g, ""));
  const osymPdfDone = Number(osym[1]);
  const osymPdfTotal = Number(osym[2]);
  if (ogmPdfTotal <= 0 || osymPdfTotal <= 0 || ogmPdfDone > ogmPdfTotal || osymPdfDone > osymPdfTotal) {
    throw new Error("PDF sayaçları arşiv toplamlarıyla uyumsuz.");
  }
  // Distinct past questions cited as "year exam subject number" in figures and tactics.
  const cite = /(19|20)\d{2} (TYT|AYT|LYS\d?|YGS|ÖSS|ÖYS)( [A-ZÇĞİÖŞÜ][a-zçğıöşü]+){1,2}(-\d)? \d{1,2}\b/g;
  const cited = new Set<string>();
  const figureDir = "src/learning/sectionFigures";
  for (const file of [...readdirSync(figureDir).map((f) => `${figureDir}/${f}`), "src/learning/questionTactics.ts"])
    if (file.endsWith(".ts")) for (const m of readFileSync(file, "utf8").matchAll(cite)) cited.add(m[0]);

  const rows = subjects.map((subject) => {
    const { id } = subject;
    const entry = SHEET_INVENTORY.find(([sourceId]) => sourceId === id);
    const name = entry?.[1] ?? subject.exam + " " + subject.name.tr;
    const sheets = entry?.[2] ?? null;
    const ls = lessons.filter((l) => l.subjectId === id);
    const questions = ls.flatMap((l) => l.questions);
    const stepped = questions.filter((raw) => {
      const q = localizedQuestionView(raw) as never as Record<string, unknown> & { options: unknown[] };
      return (
        helpPanels({ ...q, prompt: text(q.prompt), passage: q.passage ? text(q.passage) : undefined, options: q.options.map(text), explanation: text(q.explanation), hint: text(q.hint) || undefined } as never).length >= 3
      );
    }).length;
    const figureLessons = ls.filter((l) => Object.keys(sectionFigures[l.id] ?? {}).length).length;
    // An "ileri" or source question set has no lesson text of its own by design:
    // its teaching lives in the base topic, so it is not a missing topic.
    const questionSets = ls.filter((l) => !lessonGuides.has(l.id) &&
      (l.tags.includes("kaynak-sorulari") || /-ileri$|-kaynak-sorulari-/.test(l.id))).length;
    const osymMine = osymRows.filter((r) => r.subject === id);
    return {
      id,
      name,
      officialHeadings: (curriculum as { subjectId: string }[]).filter((c) => c.subjectId === id).length,
      lessons: ls.length,
      topics: ls.length - questionSets,
      questionSets,
      readyLessons: ls.filter((l) => lessonGuides.has(l.id)).length,
      figureLessons,
      figures: ls.reduce((n, l) => n + Object.keys(sectionFigures[l.id] ?? {}).length, 0),
      questions: questions.length,
      stepped,
      sheetsDone: sheets === null ? null : (sheetsDone[id] ?? 0),
      sheets,
      osymQuestions: osymMine.length,
      osymBooklets: new Set(osymMine.map((r) => `${r.y}-${r.e}`)).size,
      open: ls.length - questionSets - figureLessons,
    };
  });
  const sum = (k: keyof (typeof rows)[number]) => rows.reduce((n, r) => n + Number(r[k] ?? 0), 0);
  if (sum("sheets") !== Number(sheetTotals[1]) || sum("sheetsDone") !== Number(sheetTotals[2])) {
    throw new Error("Kopya kâğıdı kayıtları beyan edilen toplamla eşleşmiyor.");
  }
  const catalogue = examCatalogue();
  const fixDir = "src/learning/displayFixes";
  const displayFixFiles = readdirSync(fixDir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => [f, JSON.parse(readFileSync(`${fixDir}/${f}`, "utf8")) as unknown[]] as const);
  return {
    rows,
    exams: {
      specs: catalogue.length,
      branch: catalogue.filter((e) => e.kind === "branch").length,
      fullLength: catalogue.filter((e) => e.fullLength).length,
      items: catalogue.reduce((n, e) => n + e.items.length, 0),
    },
    foundations: { lessons: foundationLessons.length, figures: foundationLessons.reduce((n, l) => n + (l as { pages?: { figure?: unknown }[] }).pages!.filter((p) => p.figure).length, 0) },
    totals: {
      officialHeadings: sum("officialHeadings"),
      lessons: sum("lessons"),
      topics: sum("topics"),
      questionSets: sum("questionSets"),
      readyLessons: sum("readyLessons"),
      figureLessons: sum("figureLessons"),
      figures: sum("figures"),
      questions: sum("questions"),
      stepped: sum("stepped"),
      sheetsDone: sum("sheetsDone"),
      sheets: sum("sheets"),
      open: sum("open"),
      ogmPdfDone,
      ogmPdfTotal,
      osymPdfDone,
      osymPdfTotal,
      osymQuestions: osymRows.length,
      recallLessons: recallCheckLessonCount,
      recallChecks: recallCheckCount,
      displayFixCards: displayFixFiles.filter(([f]) => !f.includes("anlatim-")).reduce((n, [, r]) => n + r.length, 0),
      displayFixParagraphs: displayFixFiles.filter(([f]) => f.includes("anlatim-")).reduce((n, [, r]) => n + r.length, 0),
      osymCitedQuestions: cited.size,
    },
  };
}

function markdown(data: ReturnType<typeof compute>) {
  const t = data.totals;
  const head = [
    "| Ders | Hazır konu / toplam | Bölüm figürleri (konu · figür) | Kademeli çözüm paneli | Kısmi kopya kâğıdı aktarımı | 99_ÖSYM | Figürsüz konu |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
    `| Temel İnşa (0. basamak) | ${data.foundations.lessons} ön ders | ${data.foundations.lessons} · ${data.foundations.figures} | ön derslerde çözümlü örnek | — | — | 0 |`,
  ];
  const body = data.rows.map(
    (r) =>
      `| ${r.name} | ${r.readyLessons} / ${r.topics} | ${r.figureLessons} · ${r.figures} | ${frac(r.stepped, r.questions)} | ${r.sheets === null || r.sheetsDone === null ? "Kaynak sayımı bekliyor" : frac(r.sheetsDone, r.sheets)} | ${r.osymQuestions ? `${tr(r.osymQuestions)} soru · ${r.osymBooklets} kitapçık` : "0"} | ${r.open} |`,
  );
  const x = data.exams;
  body.push(
    `| Denemeler | ${x.specs} hazır deneme (${x.specs - x.branch} karma, ${x.branch} ders) | — | ${x.specs} denemede toplam ${tr(x.items)} soru; incelemede aynı çözüm paneli | — | ${t.osymPdfDone} / 18 YKS kitapçığı (2018–2026) | tam resmî dağılımlı deneme: ${x.fullLength} |`,
  );
  const foot = [
    `| **Toplam** | **${t.readyLessons} / ${t.topics}** | **${t.figureLessons} · ${t.figures}** | **${frac(t.stepped, t.questions)}** | **${frac(t.sheetsDone, t.sheets)}** | **${tr(t.osymQuestions)} uygulama soru kaydı** | **${t.open}** |`,
    "",
    "| Genel gösterge | Değer |",
    "| --- | ---: |",
    `| Tarihsel dal kaydı: okunan veya eşlenen PDF / eski envanter | ${tr(t.ogmPdfDone)} / ${tr(t.ogmPdfTotal)} |`,
    `| Tarihsel 99_ÖSYM kaydı: uygulama karşılığı olan / 20 Kasım envanteri | ${tr(t.osymPdfDone)} / ${tr(t.osymPdfTotal)} |`,
    `| 99_ÖSYM: dizindeki soru kaydı · figür ve taktikte atıf yapılan | ${tr(t.osymQuestions)} · ${t.osymCitedQuestions} |`,
    `| Kademeli çözüm paneli bulunan soru | ${frac(t.stepped, t.questions)} |`,
    "| Bağımsız pedagojik kabul, bütün soru bankası | Doğrulanmadı |",
    "| Öğretici laboratuvar kabulü, bütün konu envanteri | Doğrulanmadı |",
    `| Ara hatırlama (mikro ritim): ders · soru | ${frac(t.recallLessons, t.readyLessons)} · ${tr(t.recallChecks)} soru |`,
    `| Gösterim onarımı: soru alanı · ders paragrafı | ${tr(t.displayFixCards)} · ${tr(t.displayFixParagraphs)} |`,
    `| Kopya kâğıdı (kısmi aktarım / sayımı bulunan kaynaklar) | ${frac(t.sheetsDone, t.sheets)} |`,
    `| Resmî ana başlık · anlatımlı konu · hazır anlatım | ${t.officialHeadings} · ${t.topics} · ${t.readyLessons} |`,
    `| İleri ve kaynak soru seti (anlatımı ana konusunda) | ${t.questionSets} |`,
  ];
  return [...head, ...body, ...foot].join("\n") + "\n";
}

describe("ilerleme tablosu", () => {
  it("counts workshop routes separately from unique study topics", () => {
    const topics = studyTopics.filter(t => /^(tyt|ayt)-/.test(t.subjectId));
    const covered = new Set<string>();
    const counts = new Map<string, number>();
    for (const [id, titles] of Object.entries(workshopTitles)) {
      const topic = topics.find(t => t.id === lessonTopic[id]);
      expect(topic, id).toBeDefined();
      covered.add(topic!.id);
      const subject = topic!.subjectId;
      counts.set(subject, (counts.get(subject) ?? 0) + titles.length);
    }
    const groups = subjects.map(subject => {
      const group = topics.filter(t => t.subjectId === subject.id);
      const pending = group.filter(t => !covered.has(t.id));
      return { name: subject.exam + " " + subject.name.tr, total: group.length,
        linked: group.length - pending.length, pending, links: counts.get(subject.id) ?? 0 };
    }).filter(g => g.total);
    expect(groups.reduce((n, g) => n + g.total, 0)).toBe(topics.length);
    expect(groups.reduce((n, g) => n + g.linked, 0)).toBe(covered.size);
    const sum = groups.reduce((n, g) => n + g.links, 0);
    const summary = [
      "# Derslere göre atölyeler",
      "",
      `Sürüm ${APP_VERSION} · [Ders ve Kopya Kağıdı adresleri](atolyeler.csv) · [Konu anlatımları](../KONU_KAPSAMI.md)`,
      "",
      "Çalışma konuları kendi kimlikleriyle birer kez sayılır. Aynı konuya bağlı farklı deneyler ayrı bağlantılardır. Atölyesi bulunmayan bir derste başka görseller olabilir. Bu tablo kaynak PDF, müfredat veya yayın kabulü ölçmez. Temel İnşa ve henüz çalışma planına girmeyen öneriler bu sayılara dahil değildir.",
      "",
      "| Ders | Çalışma konusu | Atölyeli konu | Atölyesiz konu | Bağlantı | İlk atölyesiz konu |",
      "| --- | ---: | ---: | ---: | ---: | --- |",
      ...groups.map(g => `| ${g.name} | ${g.total} | ${g.linked} | ${g.pending.length} | ${g.links} | ${g.pending[0]?.title.replaceAll("|", "∣") ?? "—"} |`),
      `| **Toplam** | **${topics.length}** | **${covered.size}** | **${topics.length - covered.size}** | **${sum}** | |`,
      "",
    ].join("\n");
    const path = "docs/anatomy/atolye-kapsami.md";
    if (process.env.UPDATE_PROGRESS) writeFileSync(path, summary);
    expect(readFileSync(path, "utf8")).toBe(summary);
  });

  it("lists each classroom workshop and the matching study sheet in the same build", () => {
    const rows = Object.entries(workshopTitles).flatMap(([id, titles]) => {
      const lesson = lessons.find(item => item.id === id)!;
      const subject = subjects.find(item => item.id === lesson.subjectId)!;
      const topicId = lessonTopic[id];
      expect(topicId, id).toBeTruthy();
      expect(new Set(titles).size, id).toBe(titles.length);
      return titles.map(title => [
        subject.exam, subject.name.tr, topicId, lesson.title.tr, title,
        `#/lesson?id=${encodeURIComponent(id)}&workshop=${encodeURIComponent(title)}`,
        `#/cheatsheets?topic=${encodeURIComponent(topicId)}`,
      ]);
    });
    const path = "docs/anatomy/atolyeler.csv";
    const labels = ["Sınav", "Ders", "Çalışma kimliği", "Anlatım", "Atölye", "Etkinlik rotası", "Kopya Kağıdı rotası"];
    const csv = [labels, ...rows].map(row => row.map(value =>
      /[",\n\r]/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value,
    ).join(",")).join("\n") + "\n";
    if (process.env.UPDATE_PROGRESS) writeFileSync(path, csv);
    expect(readFileSync(path, "utf8"), "Atölyeleri güncellemek için npm run progress çalıştır").toBe(csv);
  });

  it("docs/ILERLEME.json and docs/ILERLEME.md match the code", () => {
    const data = compute();
    expect(data.totals.questions).toBe(lessons.reduce((n, lesson) => n + lesson.questions.length, 0));
    expect(data.rows.find((row) => row.id === "ayt-edebiyat")).toMatchObject({
      topics: 1, questions: 5, sheets: null, sheetsDone: null,
    });
    const json = JSON.stringify(data, null, 1) + "\n";
    const md = `# İlerleme tablosu\n\nBu dosya \`npm run progress\` ile koddan üretilir; elle düzenlenmez.\n\n${markdown(data)}`;
    if (process.env.UPDATE_PROGRESS) {
      writeFileSync("docs/ILERLEME.json", json);
      writeFileSync("docs/ILERLEME.md", md);
    }
    expect(existsSync("docs/ILERLEME.json"), "npm run progress çalıştır").toBe(true);
    expect(readFileSync("docs/ILERLEME.json", "utf8"), "docs/ILERLEME.json eski: npm run progress çalıştır").toBe(json);
    expect(readFileSync("docs/ILERLEME.md", "utf8")).toBe(md);
  });

  // README.md and FORGE.md carry the same table between two markers, so the
  // round summary can never show numbers the code does not produce.
  it.each(["README.md", "FORGE.md"])("%s embeds the current table", (file) => {
    const START = "<!-- ilerleme:başla -->";
    const END = "<!-- ilerleme:bitir -->";
    const current = readFileSync(file, "utf8");
    const a = current.indexOf(START);
    const b = current.indexOf(END);
    expect(a >= 0 && b > a, `${file}: ilerleme işaretleri eksik`).toBe(true);
    const next = `${current.slice(0, a + START.length)}\n${markdown(compute())}${current.slice(b)}`;
    if (process.env.UPDATE_PROGRESS) writeFileSync(file, next);
    expect(readFileSync(file, "utf8"), `${file} eski: npm run progress çalıştır`).toBe(next);
  });
});
