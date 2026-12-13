export const morphemeTitle = "Davuldan davulcuya hangi ek götürür?";
export const roles = ["Yalın", "İyelik", "Belirtme"] as const;
export type WordParts = { player: boolean; plural: boolean; role: typeof roles[number] };
export const initialParts: WordParts = { player: false, plural: false, role: "Yalın" };

// Only this family in the three sentences below. Do not infer a suffix's role from spelling.
export function assembleWord({ player, plural, role }: WordParts) {
  const base = player ? "davulcu" : "davul";
  const vowel = plural ? "ı" : "u";
  const link = player && !plural;
  const suffix = role === "Yalın" ? "" : (link ? (role === "İyelik" ? "s" : "y") : "") + vowel;
  const pieces = [
    { text: "davul", label: "Kök" },
    ...(player ? [{ text: "cu", label: "Yapım" }] : []),
    ...(plural ? [{ text: "lar", label: "Çokluk" }] : []),
    ...(suffix ? [{ text: suffix, label: role }] : []),
  ];
  const word = pieces.map(p => p.text).join("");
  const [lead, tail, meaning] = role === "İyelik"
    ? ["Orkestranın", "sahnede.", "Kimin? Orkestranın. Son ek üçüncü tekil kişi iyelik ekidir."]
    : role === "Belirtme"
      ? ["Duru", "görüntüledi.", (player ? "Duru kimi" : "Duru neyi") + " görüntüledi? Son ek, eylemin belirli nesnesini gösterir."]
      : [plural ? "Sahnede" : "Sahnede bir", "var.", "Sözcük yalın hâlde. Burada bulunma eki “sahnede” sözcüğündedir."];
  const comparison = !suffix ? "" : link
    ? "Davulcu ünlüyle biter. İyelikte -su gelir. Belirtmede ise -u ekinden önce y kaynaştırma sesi girer."
    : "“" + word + "” iki cümlede de aynı yazılır. Ayırmak için cümledeki ilişkiye bak. Birinde orkestrayla bağ kurulur, diğerinde görüntülenen varlık belirtilir.";
  const structure = player ? "Türemiş" : "Basit";
  const count = Number(plural) + Number(Boolean(suffix));
  const parts = pieces.map(p => p.label + " “" + p.text + "”").join(", ");
  const description = (role === "İyelik" ? "Orkestranın " + (plural ? "iki " : "bir ") + (player ? "davulcusu." : "davulu.")
    : (plural ? "İki " : "Bir ") + base + (role === "Belirtme" ? " kameranın kadrajında." : " sahnede.")) +
    " " + parts + ". " + (player ? "Gövde davulcu." : "Kök davul.");
  return { player, plural, role, pieces, word, base, lead, tail, meaning, comparison, structure, count, description };
}

export const morphemeSupplement = {
  title: morphemeTitle, appendSection: true as const, figureTitle: morphemeTitle,
  paragraphs: [
    "Sahneye bir davul getirdik. Peki, bir de onu çalacak kişiyi çağırsak? Çalgının adına -cu yapım ekini ekleriz. Davulcu artık bir kişiyi anlatır. İki sözcük de isimdir. Yapım eki sözcüğün türünü değiştirmeden yeni bir anlam kazandırabilir.",
    "Önce yalnız -lar ekle. Davullar sözcüğünden çokluk ekini çıkarınca kök kalır. Şimdi -cu ekini de tak. Davulcular sözcüğünden -lar çıkınca geriye yapım eki almış bir sözcük, yani davulcu gövdesi kalır.",
  ],
  summary: "Davul + cu bir kişiyi adlandırır. -lar sayıyı değiştirir. Davulcuları sözcüğündeki son -ı ise bir cümlede iyelik, diğerinde belirtme eki olabilir. Görevi cümleden çıkar.",
  recall: [{
    prompt: "“Sevgi çiçekleri suladı.” ile “Sevgi’nin çiçekleri soldu.” cümlelerinde çiçekleri sözcüğü aynı görevi mi üstleniyor?",
    answer: "Hayır. İlkinde neyi suladı sorusuyla belirli nesneyi buluruz. İkincisinde kimin çiçekleri sorusu iyeliği gösterir. Her ikisinde de çiçek kökü yalnız çekim eki almıştır.",
  }],
};
