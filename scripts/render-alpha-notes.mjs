import { readFileSync } from "node:fs";

const [metadataPath, repository] = process.argv.slice(2);
if (!metadataPath || !/^[\w.-]+\/[\w.-]+$/.test(repository ?? "")) {
  throw new Error("Usage: render-alpha-notes.mjs <verified-version.json> <owner/repository>");
}
const metadata = JSON.parse(readFileSync(metadataPath, "utf8"));
if (metadata.channel !== "alpha" || !/^\d+\.\d+\.\d+$/.test(metadata.version) ||
    typeof metadata.notes?.tr !== "string" || !metadata.notes.tr.trim()) {
  throw new Error("A verified alpha version and Turkish release notes are required.");
}

const template = readFileSync(new URL("../docs/RELEASE_ALPHA.md", import.meta.url), "utf8");
const values = { VERSION: metadata.version, SUMMARY: metadata.notes.tr.trim(), REPOSITORY: repository };
process.stdout.write(template.replace(/\{\{(VERSION|SUMMARY|REPOSITORY)\}\}/g, (_, key) => values[key]));
