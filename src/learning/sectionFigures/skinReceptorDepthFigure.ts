import { C, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const receptors = [
  { name: "Serbest uç", point: [117, 67], detail: "Bazı serbest sinir uçları epidermise kadar uzanır. Farklı uçlar ağrı, sıcaklık veya dokunma bilgisine katılabilir." },
  { name: "Merkel", point: [179, 83], detail: "Merkel hücresi ve ona temas eden sinir ucu epidermis tabanı yakınındadır. Süren hafif basınç ve yüzey ayrıntıları hakkında bilgi sağlar." },
  { name: "Meissner", point: [239, 123], detail: "Meissner cisimciği yüzeye yakın dermal papillada yer alır. Hafif dokunmanın başlangıcı ve düşük frekanslı titreşimle ilişkilidir." },
  { name: "Krause", point: [162, 164], detail: "Krause cisimciği kapsüllü bir sinir ucu örneğidir. Bazı bölgelerde dokunma ve basınçla ilişkilidir. Şemadaki konumu bütün deriye genellenemez." },
  { name: "Ruffini", point: [233, 206], detail: "Ruffini tipi uçlar daha derinde örneklenir. Sürdürülen deri gerilmesine yanıt verebilir." },
  { name: "Pacini", point: [193, 264], detail: "Pacini cisimciğinin katmanlı kapsülü derin dermiste veya deri altında bulunabilir. Hızlı titreşim ve basınç değişimiyle ilişkilidir." },
] as const;

export const skinReceptorDepthFigure = mk({
  caption: "Deri kesitinde aynı yüzeyden farklı derinliklere in. Bir duyu ucunu seçerek şeklin içindeki konumunu ve uygun uyaranı karşılaştır.",
  alt: "Üç yatay katman: epidermis, dermis ve deri altı. Serbest uç ve Merkel yüzeye yakın. Meissner üst dermiste, Krause dermiste örnek konumda, Ruffini ve Pacini daha derinde. Sağda ayrı seçim etiketleri var.",
  h: 313,
  picks: receptors.map(({ name, detail }) => ({ label: name, title: name, detail: [detail] })),
  draw: (_value, _step, pick) => {
    const labels = [46, 87, 128, 169, 210, 251];
    const els: El[] = [
      R(92, 52, 320, 90, { tone: "warn", fill: "warn" }),
      R(92, 90, 320, 235, { tone: "b", fill: "b" }),
      R(92, 235, 320, 303, { tone: "muted", fill: "muted" }),
      T(85, 69, "Epidermis", "w", { tone: "warn" }),
      T(85, 152, "Dermis", "w", { tone: "b" }),
      T(85, 272, "Deri altı", "w", { tone: "muted" }),
      S([[117, 147], [117, 86], [111, 75], [108, 60]], { tone: "a", open: true }),
      L(117, 86, 127, 67, { tone: "a" }),
      S([[179, 130], [174, 107], [179, 88]], { tone: "a", open: true }),
      C(179, 83, 5, { tone: "a", fill: "a" }),
      S([[239, 105], [229, 116], [232, 134], [242, 140], [247, 124], [246, 110]], { tone: "a", fill: "a" }),
      S([[239, 155], [238, 138], [243, 125], [236, 116]], { tone: "a", open: true }),
      C(162, 164, 10, { tone: "a", thin: true }),
      S([[162, 189], [163, 170], [156, 161], [164, 159]], { tone: "a", open: true }),
      S([[202, 204], [219, 195], [250, 197], [262, 207], [251, 215], [220, 216]], { tone: "a", fill: "a" }),
      S([[182, 212], [201, 209], [221, 209], [250, 204]], { tone: "a", open: true }),
      L(193, 281, 193, 300, { tone: "a" }),
    ];
    for (const radius of [6, 11, 16]) els.push(C(193, 264, radius, { tone: "a", thin: true }));
    const selected = receptors[pick];
    if (selected) {
      const [x, y] = selected.point;
      els.push(C(x, y, 13, { tone: "ink", dash: true }), L(x + 13, y, 363, labels[pick], { tone: "ink", thin: true }));
    }
    receptors.forEach(({ name }, index) => els.push(T(373, labels[index], name, "e", { pick: index, bold: index === pick })));
    return { els, readout: [selected?.detail ?? "Yüzeye yakın ve derindeki uçları seçerek işlevlerini karşılaştır."] };
  },
});
