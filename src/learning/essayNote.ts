export const essayLessonId = "felsefi-okuma-ve-yazma";
export const essaySectionTitle = "Yazma planını problemden çıkar";
export const lessonNoteLimit = 20_000;

const title = "Felsefi deneme taslağım";
const template = [
  title,
  "Sorum: ",
  "Savım: ",
  "Gerekçem ve örneğim: ",
  "Karşı görüş ve yanıtım: ",
  "Sonucum: ",
].join("\n");

export function buildEssayNote(note: string): { text: string; existing: boolean; fits: boolean } {
  const existing = note.split("\n").includes(title);
  const text = existing ? note : note ? note + "\n\n" + template : template;
  return { text, existing, fits: text.length <= lessonNoteLimit };
}
