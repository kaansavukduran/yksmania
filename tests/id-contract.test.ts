import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { lessons } from "../src/domain/content";
import { studyTopics } from "../src/domain/studyPlan";
import { foundationLessons } from "../src/learning/foundations";
import { academyEpisodes } from "../src/learning/academyEpisodes";

/*
 * Kimlik sözleşmesi. Öğrencinin cihazındaki kayıt (src/domain/storage.ts
 * validateState) ders, soru, seçenek sayısı ve doğru cevap indeksine bağlıdır.
 * Bunlardan biri kaybolur ya da değişirse eski kayıt açılmaz veya yanlış
 * geçmiş gösterir. Bu dosya bugünkü durumu tests/fixtures/id-contract.json
 * içinde kilitler. Yeni ders ve soru eklemek serbesttir; silmek, sırasını
 * değiştirmek, seçenek sayısını ya da cevabı değiştirmek testi düşürür.
 *
 * Bilerek güncellemek için: UPDATE_ID_CONTRACT=1 npx vitest run tests/id-contract.test.ts
 *
 * Soru kodu: "id|seçenekSayısı|cevap|sıralıÖzet|kümeÖzeti". Sıralı özet
 * seçenek metinlerinin sırasına bağlıdır, küme özeti değildir. Kayıttaki
 * `selected` saklanan seçenek sırasına işaret eder (Yanlışlarım
 * `options[selected]` gösterir), bu yüzden metinler aynı kalıp yalnız sıra
 * değişirse test düşer; metin düzeltmesi yalnızca raporlanır.
 */
export type Contract = {
  lessons: Record<string, string[]>;
  studyTopics: string[];
  foundations: Record<string, string[]>;
  academyEpisodes: string[];
};

const FIXTURE = "tests/fixtures/id-contract.json";
const h = (s: string) => createHash("sha1").update(s).digest("hex").slice(0, 6);
const optionCode = (options: unknown[]) => {
  const texts = options.map((o) => JSON.stringify(o));
  return `${h(texts.join("\u0000"))}|${h([...texts].sort().join("\u0000"))}`;
};
const sortRecord = <T>(r: Record<string, T>) =>
  Object.fromEntries(Object.entries(r).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));

export function currentContract(): Contract {
  return {
    lessons: sortRecord(
      Object.fromEntries(
        lessons.map((l) => [
          l.id,
          l.questions.map((q) => `${q.id}|${q.options.length}|${q.answer}|${optionCode(q.options)}`),
        ]),
      ),
    ),
    studyTopics: studyTopics.map((t) => t.id).sort(),
    foundations: sortRecord(
      Object.fromEntries(
        foundationLessons.map((f) => [f.id, f.checks.map((c) => `${c.options.length}|${c.answer}`)]),
      ),
    ),
    academyEpisodes: academyEpisodes.map((e) => e.id).sort(),
  };
}

export function serialize(c: Contract) {
  // Bir ders bir satır: okunur fark, küçük dosya.
  const block = (r: Record<string, string[]>) =>
    "{\n" + Object.entries(r).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n }";
  return (
    `{\n "lessons": ${block(c.lessons)},\n "studyTopics": ${JSON.stringify(c.studyTopics)},\n` +
    ` "foundations": ${block(c.foundations)},\n "academyEpisodes": ${JSON.stringify(c.academyEpisodes)}\n}\n`
  );
}

/** Kırılmaları (öğrenci kaydını bozanlar) ve yalnız bilgi notlarını ayırır. */
export function compareContracts(locked: Contract, now: Contract) {
  const breaks: string[] = [];
  const notes: string[] = [];
  let added = 0;
  for (const [lessonId, questions] of Object.entries(locked.lessons)) {
    const current = now.lessons[lessonId];
    if (!current) {
      breaks.push(`Ders "${lessonId}" kayboldu: bu dersi çalışmış öğrencinin kaydı açılmaz (UNKNOWN_LESSON).`);
      continue;
    }
    if (questions.length && !current.length)
      breaks.push(`Ders "${lessonId}" soru setini kaybetti: bu dersteki oturumlar açılmaz (LESSON_HAS_NO_QUESTION_SET).`);
    const byId = new Map(current.map((code, i) => [code.split("|")[0], { code, i }]));
    questions.forEach((code, index) => {
      const [qid, count, answer, ordered, set] = code.split("|");
      const found = byId.get(qid);
      if (!found) {
        breaks.push(`Soru "${lessonId}/${qid}" kayboldu: bu soruyu cevaplamış öğrencinin kaydı açılmaz (INVALID_RESPONSE).`);
        return;
      }
      const [, nCount, nAnswer, nOrdered, nSet] = found.code.split("|");
      if (nCount !== count)
        breaks.push(`Soru "${lessonId}/${qid}" seçenek sayısı ${count} → ${nCount}: kayıttaki seçim geçersiz kalabilir.`);
      if (nAnswer !== answer)
        breaks.push(`Soru "${lessonId}/${qid}" doğru cevap ${answer} → ${nAnswer}: eski doğru/yanlış kaydı tutmaz, kayıt açılmaz.`);
      if (found.i !== index)
        breaks.push(`Soru "${lessonId}/${qid}" sırası ${index} → ${found.i}: yarım kalan oturum yanlış soruya döner.`);
      if (nOrdered !== ordered) {
        if (nSet === set)
          breaks.push(`Soru "${lessonId}/${qid}" seçenek sırası değişti: Yanlışlarım öğrencinin işaretlemediği şıkkı gösterir.`);
        else notes.push(`${lessonId}/${qid} seçenek metni düzeltildi`);
      }
    });
    added += Math.max(0, current.length - questions.length);
  }
  const newLessons = Object.keys(now.lessons).filter((id) => !(id in locked.lessons));
  for (const id of newLessons) added += now.lessons[id].length;
  const topics = new Set(now.studyTopics);
  for (const id of locked.studyTopics)
    if (!topics.has(id)) breaks.push(`Çalışma planı konusu "${id}" kayboldu: konu ilerlemesi olan kayıt açılmaz (UNKNOWN_STUDY_TOPIC).`);
  for (const [id, checks] of Object.entries(locked.foundations)) {
    const current = now.foundations[id];
    if (!current) {
      breaks.push(`Temel İnşa dersi "${id}" kayboldu: bu dersi denemiş kayıt açılmaz (UNKNOWN_FOUNDATION).`);
      continue;
    }
    checks.forEach((code, i) => {
      if (current[i] !== code)
        breaks.push(`Temel İnşa "${id}" kontrol ${i} değişti (${code} → ${current[i] ?? "yok"}): ilk deneme kaydı açılmaz.`);
    });
  }
  const episodes = new Set(now.academyEpisodes);
  for (const id of locked.academyEpisodes)
    if (!episodes.has(id)) breaks.push(`Hikâye "${id}" kayboldu: explorations["academy:${id}"] ilerlemesi sessizce kaybolur.`);
  return { breaks, notes, added, newLessons };
}

describe("kimlik sözleşmesi", () => {
  const now = currentContract();
  if (process.env.UPDATE_ID_CONTRACT) writeFileSync(FIXTURE, serialize(now));

  it("kilit dosyası mevcut", () => {
    expect(existsSync(FIXTURE), `${FIXTURE} yok: UPDATE_ID_CONTRACT=1 ile üret`).toBe(true);
  });

  it("öğrenci kayıtlarının dayandığı hiçbir kimlik kaybolmadı ya da değişmedi", () => {
    const locked = JSON.parse(readFileSync(FIXTURE, "utf8")) as Contract;
    const { breaks, notes, added, newLessons } = compareContracts(locked, now);
    if (added || newLessons.length || notes.length)
      console.info(
        `kimlik sözleşmesi: ${newLessons.length} yeni ders, ${added} yeni soru, ${notes.length} seçenek metni düzeltmesi (kilitlemek için UPDATE_ID_CONTRACT=1).`,
      );
    expect(
      breaks,
      `Bu değişiklik mevcut öğrenci kayıtlarını bozar. Kimliği geri getir; bilerek kaldırıyorsan kayıt göçü yaz ve UPDATE_ID_CONTRACT=1 ile kilidi yenile.\n${breaks.slice(0, 30).join("\n")}${breaks.length > 30 ? `\n… ve ${breaks.length - 30} kırılma daha` : ""}`,
    ).toEqual([]);
  });

  it("negatif örnek: kaybolan soru, değişen cevap, sıra ve yer değişimi yakalanır", () => {
    const locked: Contract = JSON.parse(JSON.stringify(now));
    const lessonId = Object.keys(now.lessons).find((id) => now.lessons[id].length >= 3)!;
    const mutated: Contract = JSON.parse(JSON.stringify(now));
    const qs = mutated.lessons[lessonId];
    const [qid0, , , , set0] = qs[0].split("|");
    const p1 = qs[1].split("|");
    const removed = qs.splice(2, 1)[0].split("|")[0];
    p1[2] = String((Number(p1[2]) + 1) % Number(p1[1]));
    qs[1] = p1.join("|");
    qs[0] = [qid0, qs[0].split("|")[1], qs[0].split("|")[2], "ffffff", set0].join("|");
    mutated.studyTopics = mutated.studyTopics.slice(1);
    mutated.academyEpisodes = mutated.academyEpisodes.slice(1);
    delete mutated.lessons[Object.keys(now.lessons).find((id) => id !== lessonId)!];
    const { breaks } = compareContracts(locked, mutated);
    expect(breaks.some((b) => b.includes(`${lessonId}/${removed}" kayboldu`))).toBe(true);
    expect(breaks.some((b) => b.includes(`${lessonId}/${p1[0]}" doğru cevap`))).toBe(true);
    expect(breaks.some((b) => b.includes(`${lessonId}/${qid0}" seçenek sırası`))).toBe(true);
    expect(breaks.some((b) => b.includes("Çalışma planı konusu"))).toBe(true);
    expect(breaks.some((b) => b.includes("Hikâye"))).toBe(true);
    expect(breaks.some((b) => b.startsWith("Ders "))).toBe(true);
    // Ekleme kırılma sayılmaz.
    const grown: Contract = JSON.parse(JSON.stringify(now));
    grown.lessons[lessonId] = [...grown.lessons[lessonId], "yeni-soru|5|0|000000|000000"];
    grown.lessons["yeni-ders"] = ["x|5|1|000000|000000"];
    const extra = compareContracts(locked, grown);
    expect(extra.breaks).toEqual([]);
    expect(extra.added).toBe(2);
  });
});
