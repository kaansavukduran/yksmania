import fs from "node:fs/promises";
import path from "node:path";
import { legacyPublicImages, replacementImageFormats } from "./legacy-public-assets.mjs";

const root = path.resolve(process.argv[2] || "dist");
const sw = await fs.readFile(path.join(root, "sw.js"), "utf8");
const cached = new Map();
const generated = [...sw.matchAll(/\{url:"([^"]+)",revision:(null|"[^"]+")\}/g)]
  .map(([, url, revision]) => [url, revision]);
const injected = [...sw.matchAll(/\{"revision":(null|"[^"]+"),"url":"([^"]+)"\}/g)]
  .map(([, revision, url]) => [url, revision]);
if (generated.length && injected.length) throw Error("Ambiguous offline cache manifest");
for (const [url, revision] of [...generated, ...injected]) {
  // Manifest icons may be included by both VitePWA and the asset glob.
  if (cached.has(url) && cached.get(url) !== revision)
    throw Error(`Conflicting offline asset revisions: ${url}`);
  cached.set(url, revision);
}
if (!cached.has("index.html")) throw Error("Invalid offline cache manifest");
for (const oldImage of legacyPublicImages) {
  await fs.access(path.join(root, oldImage));
  if (cached.has(oldImage)) throw Error(`Legacy PNG should be served outside the current precache: ${oldImage}`);
  const base = oldImage.slice(0, -4);
  const extension = replacementImageFormats[oldImage];
  const replacement = [...cached].filter(([url]) => url.startsWith(`${base}-`) && url.endsWith(`.${extension}`));
  if (replacement.length !== 1 || replacement[0][1] !== "null")
    throw Error(`Expected one fingerprinted offline ${extension} for ${oldImage}`);
}

async function walk(dir) {
  const files = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(file)));
    else files.push(file);
  }
  return files;
}

// The service worker and its loader are fetched by the browser separately.
// Every teaching chunk, diagram, animation, font and PDF runtime must be cached.
const required = (await walk(root)).filter((file) => {
  const name = path.relative(root, file).split(path.sep).join("/");
  return (
    !/^(?:sw|workbox-[^/]+)\.js$/.test(name) &&
    !legacyPublicImages.includes(name) &&
    /\.(?:js|mjs|css|html|svg|png|jpe?g|webp|woff2|wasm|bcmap|pfb|ttf)$/.test(name)
  );
});
let total = 0;
let largest = { file: "", bytes: 0 };
for (const file of required) {
  const name = path.relative(root, file).split(path.sep).join("/");
  if (!cached.has(name)) throw Error(`Missing offline asset: ${name}`);
  const { size } = await fs.stat(file);
  if (size > 5 * 1024 * 1024)
    throw Error(`Offline asset exceeds 5 MiB: ${name}`);
  total += size;
  if (size > largest.bytes) largest = { file: name, bytes: size };
}
for (const name of cached.keys()) {
  const file = path.resolve(root, name);
  if (!file.startsWith(root + path.sep)) throw Error("Cache URL escapes build");
  await fs.access(file);
}
// F7b: the first paint loads only the app shell, Today and the light content
// index. Lesson bodies, questions, guidance and Academy scenes are dynamic.
// A static import back into the content registry would show up here.
const html = await fs.readFile(path.join(root, "index.html"), "utf8");
const startup = new Set();
const pendingStartup = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+\.js)"/g)].map((m) => m[1]);
while (pendingStartup.length) {
  const name = pendingStartup.pop();
  if (startup.has(name)) continue;
  startup.add(name);
  const code = await fs.readFile(path.join(root, name), "utf8");
  for (const m of code.matchAll(/(?:^|[;}\n])\s*(?:import|export)\s*(?:\{[^}]*\}\s*from\s*|[\w$*\s,]+from\s*)?["']\.\/([^"']+\.js)["']/g))
    pendingStartup.push(`assets/${m[1]}`);
}
let startupBytes = 0;
for (const name of startup) startupBytes += (await fs.stat(path.join(root, name))).size;
const STARTUP_LIMIT = 4 * 1024 * 1024;
if (startupBytes > STARTUP_LIMIT)
  throw Error(`Startup JavaScript is ${startupBytes} bytes (limit ${STARTUP_LIMIT}); keep content behind src/domain/contentSplit`);
console.log(
  JSON.stringify({ offlineAssets: required.length, bytes: total, largest, startupFiles: startup.size, startupBytes }),
);
