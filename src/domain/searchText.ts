export function normalizeSearchText(text: string): string {
  return text.trim().toLocaleLowerCase("tr-TR").replace(/['’]/g, "");
}
