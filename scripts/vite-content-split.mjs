// F7b · İçerik bölme. Yalnız `vite build` sırasında çalışır; testler,
// betikler ve geliştirme sunucusu tam ve eşzamanlı içerikle kalır.
//
// - `src/domain/content.ts`, `src/learning/academyEpisodes.ts` ve
//   `src/learning/questionHelp.ts` uygulama içinde hafif eşlerine
//   (src/domain/contentSplit/*Lite.ts) yönlendirilir. Tam modüller yalnız
//   src/domain/contentSplit/full.ts üzerinden, ilk çizimden sonra yüklenir.
// - routes.ts içindeki ekranlar tam içeriği ilk içe aktarma olarak alır:
//   ekran ve içerik paralel iner, hiçbir ekran hafif ders görmez.
// - Hafif dizin (kimlik, başlık, süre, cevap dizini, şık sayısı) derleme
//   anında tam modüllerden üretilir ve `virtual:yks-lite-index` olarak gömülür.
// - Çalışma planı (src/domain/studyPlan.ts) ders dosyalarından yalnız konu
//   eşlemelerini alır. Bu değerler derleme anında hesaplanıp JSON olarak
//   gömülür; değer JSON ile birebir taşınamıyorsa derleme durur.
import fs from "node:fs";
import path from "node:path";

const INDEX_ID = "virtual:yks-lite-index";
const RESOLVED_INDEX = "\0yks-lite-index";
const RESOLVED_MODE = "\0yks-lite-mode";
const SNAPSHOT = "\0yks-snapshot:";

const clean = (id) => id.split("?")[0].split(path.sep).join("/");

function resolveSource(fromFile, specifier) {
  const base = path.resolve(path.dirname(fromFile), specifier);
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return clean(candidate);
  }
  throw Error(`İçerik bölme: ${specifier} çözülemedi (${fromFile})`);
}

/** studyPlan.ts içindeki ders dosyası içe aktarmaları: dosya → adlar. */
export function learningImports(file) {
  const source = fs.readFileSync(file, "utf8");
  const imports = new Map();
  for (const match of source.matchAll(/^import\s+(type\s+)?\{([^}]*)\}\s*from\s*"(\.\.\/learning\/[^"]+)";/gm)) {
    if (match[1]) continue;
    const names = match[2]
      .split(",")
      .map((part) => part.trim())
      .filter((part) => part && !part.startsWith("type "))
      .map((part) => {
        const [imported, local] = part.split(/\s+as\s+/);
        if (local) throw Error(`İçerik bölme: ${file} içinde yeniden adlandırma desteklenmez (${part})`);
        return imported;
      });
    if (!names.length) continue;
    const target = resolveSource(file, match[3]);
    imports.set(target, [...new Set([...(imports.get(target) ?? []), ...names])]);
  }
  for (const match of source.matchAll(/^import\s+(?!type\b)[\w$]+\s+from\s*"(\.\.\/learning\/[^"]+)";/gm))
    throw Error(`İçerik bölme: ${file} varsayılan içe aktarma desteklenmez (${match[1]})`);
  return imports;
}

export function contentSplit({ root = process.cwd() } = {}) {
  const src = (p) => clean(path.join(root, "src", p));
  const files = {
    content: src("domain/content.ts"),
    academy: src("learning/academyEpisodes.ts"),
    questionHelp: src("learning/questionHelp.ts"),
    studyPlan: src("domain/studyPlan.ts"),
    mode: src("domain/contentSplit/mode.ts"),
    full: src("domain/contentSplit/full.ts"),
    liteIndex: src("domain/contentSplit/liteIndex.ts"),
    routes: src("pages/routes.ts"),
  };
  // Screens loaded by routes.ts evaluate after the full content (see load below).
  const screens = new Set(
    [...fs.readFileSync(files.routes, "utf8").matchAll(/import\("(\.\/[^"]+)"\)/g)].map((m) =>
      resolveSource(files.routes, m[1]),
    ),
  );
  const lite = {
    [files.content]: src("domain/contentSplit/contentLite.ts"),
    [files.academy]: src("domain/contentSplit/academyLite.ts"),
    [files.questionHelp]: src("domain/contentSplit/questionHelpLite.ts"),
  };
  const learningRoot = src("learning/");
  let indexCode = "";
  let snapshots = new Map();
  let planImports = new Map();

  return {
    name: "yks-content-split",
    apply: "build",
    enforce: "pre",
    async buildStart() {
      const started = Date.now();
      planImports = learningImports(files.studyPlan);
      const { createServer } = await import("vite");
      const server = await createServer({
        configFile: false,
        root,
        logLevel: "error",
        appType: "custom",
        server: { middlewareMode: true, hmr: false, watch: null, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] },
      });
      try {
        const load = (file) => server.ssrLoadModule(file);
        const [content, academy, questionHelp, liteIndex] = await Promise.all([
          load(files.content),
          load(files.academy),
          load(files.questionHelp),
          load(files.liteIndex),
        ]);
        for (const name of Object.keys(questionHelp))
          if (typeof questionHelp[name] !== "function")
            throw Error(`İçerik bölme: questionHelp.${name} işlev değil; vekil yalnız işlevleri taşır.`);
        const index = liteIndex.buildLiteIndex({
          subjects: content.subjects,
          lessons: content.lessons,
          episodes: academy.academyEpisodes,
        });
        indexCode = `export default JSON.parse(${JSON.stringify(JSON.stringify(index))});\n`;
        snapshots = new Map();
        for (const [file, names] of planImports) {
          const module = await load(file);
          const values = {};
          for (const name of names) {
            if (!(name in module)) throw Error(`İçerik bölme: ${file} ${name} dışa aktarmıyor`);
            const value = module[name];
            if (!liteIndex.sameJson(JSON.parse(JSON.stringify(value) ?? "null"), value))
              throw Error(`İçerik bölme: ${file} → ${name} JSON ile birebir taşınamıyor`);
            values[name] = value;
          }
          snapshots.set(file, values);
        }
        this.info?.(
          `hafif dizin: ${index.lessons.length} ders, ${index.episodes.length} Akademi bölümü, ` +
            `${(indexCode.length / 1024).toFixed(0)} KiB; ${snapshots.size} plan eşlemesi · ${Date.now() - started} ms`,
        );
      } finally {
        await server.close();
      }
    },
    async resolveId(source, importer, options) {
      if (source === INDEX_ID) return RESOLVED_INDEX;
      if (!importer || source.startsWith("\0")) return null;
      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
      if (!resolved || resolved.external) return resolved;
      const id = clean(resolved.id);
      const from = clean(importer);
      if (id === files.mode) return RESOLVED_MODE;
      if (from === files.full) return resolved;
      if (lite[id]) return lite[id];
      if (from === files.studyPlan && id.startsWith(learningRoot)) {
        if (!snapshots.has(id)) throw Error(`İçerik bölme: studyPlan.ts için ${id} anlık görüntüsü yok`);
        return SNAPSHOT + id;
      }
      return resolved;
    },
    transform(code, id) {
      // A screen's first import is the full content: it downloads in
      // parallel with the screen and is applied before any screen module runs.
      if (!screens.has(clean(id))) return null;
      return { code: `import ${JSON.stringify(files.full)};\n${code}`, map: null };
    },
    load(id) {
      if (id === RESOLVED_INDEX) return indexCode;
      if (id === RESOLVED_MODE)
        return `export const LITE_CONTENT = true;\nexport const LITE_STRICT = ${process.env.YKS_LITE_STRICT === "1"};\n`;
      if (id.startsWith(SNAPSHOT)) {
        const values = snapshots.get(id.slice(SNAPSHOT.length));
        const names = Object.keys(values);
        return (
          `const s = JSON.parse(${JSON.stringify(JSON.stringify(values))});\n` +
          names.map((name) => `export const ${name} = s[${JSON.stringify(name)}];\n`).join("")
        );
      }
      return null;
    },
  };
}
