import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const cacheDir = await mkdtemp(join(tmpdir(), "yks-coverage-"));
const server = await createServer({
  root,
  configFile: false,
  cacheDir,
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
});
try {
  const [plan, content, guides, sheets, videos, academy, foundations, figures, figureIds,
    questionView, practice, help, sources, conceptHelp, official] = await Promise.all([
    "/src/domain/studyPlan.ts",
    "/src/domain/content.ts",
    "/src/learning/guides/index.ts",
    "/src/learning/cheatsheetContent.ts",
    "/src/learning/videoCatalog031.ts",
    "/src/learning/academyEpisodes.ts",
    "/src/learning/foundations/index.ts",
    "/src/learning/sectionFigures/registry.tsx",
    "/src/learning/sectionFigures/figureGuideIds.ts",
    "/src/domain/questionPresentation.ts",
    "/src/learning/practiceQuestionView.ts",
    "/src/learning/questionHelp.ts",
    "/src/learning/sourceExercises024.ts",
    "/src/learning/sectionFigures/hintFigure.ts",
    "/src/learning/osym/index.ts",
  ].map((path) => server.ssrLoadModule(path)));
  const { rows: sourceProgress } = JSON.parse(await readFile(join(root, "docs/ILERLEME.json"), "utf8"));
  const { version } = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  const subjects = new Map(content.subjects.map((subject) => [subject.id, subject]));
  const figureFor = (id, title) => {
    if (!id || !title) return undefined;
    const image = figures.sectionImageFigures.get(id)?.get(title);
    if (image) return { interactive: false };
    if (figures.sectionInteractiveDiagrams[id]?.[title] || figures.sectionInteractiveTables[id]?.[title]) {
      return { interactive: true };
    }
    const def = figures.sectionFigureDefinition(id, title);
    if (!def) return undefined;
    return { interactive: Boolean(def.param || def.steps?.length > 1 || def.picks?.length > 0) };
  };
  const countDrawings = (id, titles) => titles.filter((title) => figureFor(id, title)).length;
  const emptyVisuals = () => ({ cards: 0, stem: 0, options: 0, sourceHint: 0, referenceHint: 0, solution: 0 });
  const visualCardsBySubject = new Map();
  for (const lesson of content.lessons) {
    if (!subjects.has(lesson.subjectId)) continue;
    const tally = visualCardsBySubject.get(lesson.subjectId) ?? emptyVisuals();
    for (const raw of lesson.questions) {
      const shown = questionView.localizedQuestionView(raw);
      const question = practice.practiceQuestionView({
        id: shown.id,
        passage: shown.passage?.tr,
        prompt: shown.prompt.tr,
        options: shown.options.map(({ tr }) => tr),
        answer: shown.answer,
        hint: shown.hint.tr,
        explanation: shown.explanation.tr,
        guidance: shown.guidance,
      });
      const resolved = { ...question, guidance: help.resolvedGuidance(question) };
      const source = sources.sourceQuestionPresentation(resolved);
      tally.cards++;
      if (source?.figure) tally.stem++;
      if (source?.optionFigures?.some(Boolean)) tally.options++;
      if (source?.hintFigure) {
        tally.sourceHint++;
      } else {
        const reference = conceptHelp.hintFigureFor(resolved);
        if (reference && figureFor(reference.guideId, reference.title)) tally.referenceHint++;
      }
      if (source?.explanationFigure || source?.stepFigures?.some(Boolean)) tally.solution++;
    }
    visualCardsBySubject.set(lesson.subjectId, tally);
  }
  const storyIdsByTopic = new Map();
  const foundationStoryLessons = new Set();
  const storyIds = new Set();
  for (const episode of academy.academyEpisodes) {
    if (storyIds.has(episode.id)) throw new Error("Yinelenen hikâye kimliği: " + episode.id);
    storyIds.add(episode.id);
    if (episode.challenge.answers.filter((answer) => answer.correct === true).length !== 1) {
      throw new Error("Hikâyenin tek doğru cevabı olmalı: " + episode.id);
    }
    if ("figureTitle" in episode.activity && episode.activity.figure) {
      const figure = episode.activity.figure;
      const values = figure.param
        ? [figure.param.min, figure.param.init, figure.param.max]
        : [0];
      const steps = figure.steps?.map((_, index) => index) ?? [0];
      if (!figure.alt.trim() || !figure.caption.trim() ||
        values.some((value) => steps.some((step) => {
          const frame = figure.draw(value, step);
          return !frame.els.length || /\bNaN\b|Infinity|null/.test(JSON.stringify(frame));
        }))) {
        throw new Error("Hikâye inceleme çizimi okunamıyor: " + episode.id);
      }
    }
    const { table } = episode.challenge;
    if (table) {
      const columnCount = table.columns.length;
      const rowHeaders = table.rows.map(([header]) => header);
      if (!table.caption.trim() || columnCount < 2 || !table.rows.length ||
        new Set(table.columns).size !== columnCount ||
        new Set(rowHeaders).size !== rowHeaders.length ||
        table.columns.some((header) => !header.trim()) ||
        table.rows.some((row) => row.length !== columnCount || row.some((cell) => !cell.trim()))) {
        throw new Error("Hikâye tablosunda başlık ya da hücre eksik: " + episode.id);
      }
    }
    if (episode.foundation) {
      const lesson = foundations.foundationById(episode.lessonId);
      if (!lesson) throw new Error("Hikâyenin ön dersi bulunamadı: " + episode.id);
      if ("figureTitle" in episode.activity && !episode.activity.figure &&
        !lesson.pages.some(({ title, figure }) => figure && title === episode.activity.figureTitle)) {
        throw new Error("Hikâyenin ön ders görseli bulunamadı: " + episode.id);
      }
      foundationStoryLessons.add(episode.lessonId);
      continue;
    }
    const topicId = plan.lessonTopic[episode.lessonId];
    if (!content.lessonById(episode.lessonId) || !topicId || !plan.studyTopicById(topicId)) {
      throw new Error("Hikâyenin çalışma planı karşılığı bulunamadı: " + episode.id);
    }
    storyIdsByTopic.set(topicId, [...(storyIdsByTopic.get(topicId) ?? []), episode.id]);
  }
  const rows = plan.studyTopics
    .filter((topic) => /^(tyt|ayt)-/.test(topic.subjectId))
    .map((topic) => {
      const lesson = plan.topicLessons(topic.id).find((entry) => !entry.tags.includes("soru-seti"));
      const guide = lesson && guides.studyGuide(lesson.id);
      const sheet = sheets.studyCheatSheet(topic.id);
      const video = lesson && videos.getLessonVideos031(lesson.id);
      const sectionVisuals = guide && figureIds.sectionFigureGuideIds.has(guide.id)
        ? guide.sections.map((section) => figureFor(guide.id, section.figureTitle ?? section.title)).filter(Boolean)
        : [];
      const guideSteps = guide?.examples.flatMap((example) => example.steps.map((step) => step.figureTitle)) ?? [];
      const sheetSteps = sheet?.examples.flatMap((example) => example.stepFigures ?? []) ?? [];
      return {
        topic,
        lessonId: lesson?.id ?? "",
        sections: guide?.sections.length ?? lesson?.body.length ?? 0,
        examples: guide?.examples.length ?? 0,
        sheetSections: sheet?.sections.length ?? 0,
        sheetExamples: sheet?.examples.length ?? 0,
        sectionDrawings: sectionVisuals.length,
        sectionInteractive: sectionVisuals.filter((entry) => entry.interactive).length,
        guideStepDrawings: countDrawings(guide?.id, guideSteps),
        sheetDrawings: countDrawings(sheet?.lessonId, sheet?.sections.map((section) => section.figureTitle) ?? []),
        sheetStepDrawings: countDrawings(sheet?.lessonId, sheetSteps),
        guideTables: guide?.sections.filter((section) => section.table).length ?? 0,
        sheetTables: sheet?.sections.filter((section) => section.table).length ?? 0,
        recommended: video?.recommended.length ?? 0,
        alternatives: video?.alternatives.length ?? 0,
        storyIds: storyIdsByTopic.get(topic.id) ?? [],
      };
    });
  if (new Set(rows.map(({ topic }) => topic.id)).size !== rows.length) {
    throw new Error("Konu kapsamı tablosunda yinelenen konu kimliği var.");
  }
  const visualColumns = [
    ["sectionDrawings", "Anlatım figürü"],
    ["sectionInteractive", "Etkileşimli anlatım figürü"],
    ["guideStepDrawings", "Çözümlü örnek adımı figürü"],
    ["sheetDrawings", "Kopya Kağıdı bölüm figürü"],
    ["sheetStepDrawings", "Kopya Kağıdı örnek adımı figürü"],
    ["guideTables", "Anlatım tablosu"],
    ["sheetTables", "Kopya Kağıdı tablo verisi"],
  ];
  const csvCell = (value) => {
    const text = String(value);
    const safe = /^[=+@-]/u.test(text) ? "'" + text : text;
    return /[;"\r\n]/u.test(safe) ? '"' + safe.replaceAll('"', '""') + '"' : safe;
  };
  const cells = [
    ["Sınav", "Ders", "Konu", "Konu kimliği", "Ders kimliği", "Sıra", "Anlatım bölümü", "Çözümlü örnek", "Kopya kağıdı bölümü", "Kopya kağıdı örneği", "Önerilen video", "Alternatif video", "Uygulamaya bağlı hikâye kimlikleri", ...visualColumns.map(([, label]) => label)],
    ...rows.map((row) => {
      const subject = subjects.get(row.topic.subjectId);
      return [subject.exam, subject.name.tr, row.topic.title, row.topic.id, row.lessonId, row.topic.order,
        row.sections, row.examples, row.sheetSections, row.sheetExamples, row.recommended, row.alternatives, row.storyIds.join(", "),
        ...visualColumns.map(([key]) => row[key])];
    }),
  ];
  await writeFile(join(root, "docs/KONU_KAPSAMI.csv"), "\ufeff" + cells.map((row) => row.map(csvCell).join(";")).join("\n") + "\n");

  const table = [
    "# TYT ve AYT konu kapsamı",
    "",
    "Uygulama sürümü " + version + ". Her satır çalışma planındaki bir konuyu ve normal girişte açılan ilk konu anlatımını esas alır.",
    "",
    "| Ders | Konu | Anlatım | Çözümlü örnek | Yerleşik Kopya Kağıdı | Video | Hikâye bağlı konu | Kısmi kaynak kağıdı aktarımı |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
  ];
  const count = (topicRows, key) => topicRows.filter((row) => row[key] > 0).length;
  const hasVideo = (row) => row.recommended + row.alternatives > 0;
  const hasStory = (row) => row.storyIds.length > 0;
  const sourceBySubject = new Map(sourceProgress.map((entry) => [entry.id, entry]));
  for (const subject of subjects.values()) {
    const entry = sourceBySubject.get(subject.id);
    const subjectRows = rows.filter(({ topic }) => topic.subjectId === subject.id);
    table.push("| " + (entry?.name ?? subject.exam + " " + subject.name.tr) + " | " + [
      subjectRows.length, count(subjectRows, "sections"), count(subjectRows, "examples"),
      count(subjectRows, "sheetSections"), subjectRows.filter(hasVideo).length, subjectRows.filter(hasStory).length,
      entry ? entry.sheetsDone + " / " + entry.sheets : "Kaynak sayımı bekliyor",
    ].join(" | ") + " |");
  }
  table.push("| **Toplam** | " + [
    rows.length, count(rows, "sections"), count(rows, "examples"), count(rows, "sheetSections"),
    rows.filter(hasVideo).length, rows.filter(hasStory).length,
    sourceProgress.reduce((n, row) => n + row.sheetsDone, 0) + " / " + sourceProgress.reduce((n, row) => n + row.sheets, 0),
  ].join(" | ") + " |", "",
  "Anlatım, örnek, Kopya Kağıdı ve video sütunları uygulamadaki mevcut içeriği gösterir. Kaynak kağıdı aktarımı ayrı paydalıdır ve mevcut [kaynak ilerleme tablosundan](ILERLEME.md) gelir. Her konunun kaynakla karşılaştırılması ve öğretim kalitesi ayrıca doğrulanır.",
  "",
  "Hikâye sütunu, Absürd Akademi'ye bağlı çalışma planı konularını sayar. Bir bölüm bütün bir konuyu kapsamayabilir. Temel İnşa'da " + foundationStoryLessons.size + " / " + foundations.foundationLessons.length + " ön derse hikâye bağlı. Yayın kanıtı ayrı kaydedilir.",
  "");
  const unmatchedTopics = rows.filter((row) => !row.sections || !row.examples || !row.sheetSections || !hasVideo(row));
  if (unmatchedTopics.length) table.push("## Eşlemesi açık konular", "");
  for (const row of unmatchedTopics) {
    const gaps = [
      !row.sections && "anlatım", !row.examples && "çözümlü örnek",
      !row.sheetSections && "Kopya Kağıdı", !hasVideo(row) && "video",
    ].filter(Boolean);
    table.push("- " + subjects.get(row.topic.subjectId).name.tr + " · " + row.topic.title + " · " + gaps.join(", "));
  }
  const subjectRows = (id) => rows.filter(({ topic }) => topic.subjectId === id);
  const visualCounts = (entries) => [
    entries.length, ...visualColumns.slice(0, 5).map(([key]) => count(entries, key)),
  ];
  const rowText = (name, numbers) => "| " + name + " | " + numbers.join(" | ") + " |";
  table.push("", "## Anlatım ve Kopya Kağıdı görselleri", "",
    "Sütunlar ilgili rol için en az bir figürü kayıtlı olan konuları sayar. Etkileşimli figürde değiştirilebilir değer, adım veya seçim bulunur. CSV dosyasında her konu için figür ve tablo adedi vardır.",
    "",
    "| Ders | Konu | Anlatım figürü | Etkileşimli anlatım | Örnek adımında figür | Kağıt bölümünde figür | Kağıt çözümünde figür |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
    ...sourceProgress.map((entry) => rowText(entry.name, visualCounts(subjectRows(entry.id)))),
    rowText("**Toplam**", visualCounts(rows)),
    "", "## Soru ekranındaki görseller", "",
    "Sayılar soru bankasındaki kartları rolüne göre gösterir. Konu figürüne açılan ipucu ve soruya özel ipucu ayrı sütunlardadır. Bir kart birden fazla görsel rolünde sayılabilir.",
    "",
    "| Ders | Kart | Soru şekli | Şık şekli | Sorunun ipucu şekli | İpucunda konu figürü | Çözüm şekli |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
  );
  const cardKeys = Object.keys(emptyVisuals());
  const cardCounts = (tally) => cardKeys.map((key) => tally?.[key] ?? 0);
  const subjectTallies = sourceProgress.map((entry) => cardCounts(visualCardsBySubject.get(entry.id)));
  table.push(
    ...sourceProgress.map((entry, i) => rowText(entry.name, subjectTallies[i])),
    rowText("**Toplam**", cardKeys.map((_, i) => subjectTallies.reduce((sum, values) => sum + values[i], 0))),
    "", "Bağlı figür sayısı kaynak incelemesinin tamamlanma oranını göstermez. Kaynak görseli, çözüm ve erişilebilirlik kabulü ders dosyalarında kayıtlıdır.",
  );
  const visualForms = ["şekil", "grafik", "tablo", "harita"];
  const emptyBookletVisuals = () => ({ rows: 0, addressed: 0, withoutPage: 0, ...Object.fromEntries(visualForms.map((form) => [form, 0])) });
  const bookletVisualsBySubject = new Map();
  for (const question of official.osymRows) {
    if (question.a === "iptal") continue;
    const tally = bookletVisualsBySubject.get(question.subject) ?? emptyBookletVisuals();
    const visual = visualForms.includes(question.form);
    tally.rows++;
    if (question.physicalPage) {
      tally.addressed++;
      if (visual) tally[question.form]++;
    } else if (visual) {
      tally.withoutPage++;
    }
    bookletVisualsBySubject.set(question.subject, tally);
  }
  const bookletValues = (tally) => [tally.rows, tally.addressed, ...visualForms.map((form) => tally[form]), tally.withoutPage];
  const bookletTallies = sourceProgress.map(({ id }) => bookletValues(bookletVisualsBySubject.get(id) ?? emptyBookletVisuals()));
  table.push(
    "", "## ÖSYM kitapçıklarındaki görsel soru kayıtları", "",
    "Dizin 2018–2026 TYT ve AYT Sayısal kayıtlarını kapsar. İptal edilenler bu tablodan çıkarıldı. Dört biçim sütunu, dizinde fiziksel PDF adresi bulunan satırların kayıtlı ana biçimini sayar. Son sütunda fiziksel adresi bekleyen bu dört biçim yer alır. Soru kökü, seçenek ve çözümdeki çizimler ayrı denetlenir. [Soru dizini](OSYM_SAYACI.md#derslere-göre-soru-yerleşimi)",
    "",
    "| Ders | Soru kaydı | Fiziksel adresi var | Şekil | Grafik | Tablo | Harita | Görsel biçimli, sayfa adresi eksik |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
    ...sourceProgress.map((entry, i) => rowText(entry.name, bookletTallies[i])),
    rowText("**Toplam**", bookletValues(emptyBookletVisuals()).map((_, i) =>
      bookletTallies.reduce((sum, values) => sum + values[i], 0))),
  );
  table.push("", "[Konu ve ders kimlikleriyle ayrıntılı tablo](KONU_KAPSAMI.csv)", "",
    "[Derslere göre 2026 TTKB kapsam kontrolü ve açık maddeler](TTKB2026_KAPSAM.md)", "");
  await writeFile(join(root, "docs/KONU_KAPSAMI.md"), table.join("\n"));
  console.log(JSON.stringify({ version, topics: rows.length, withVideos: rows.filter(hasVideo).length, withStories: rows.filter(hasStory).length, foundationsWithStories: foundationStoryLessons.size }));
} finally {
  await server.close();
  await rm(cacheDir, { recursive: true, force: true });
}
