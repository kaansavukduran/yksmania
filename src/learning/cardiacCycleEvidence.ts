export const cardiacCycleClockTitle = "Kalp döngüsünü üç süreyle izle";

export const cardiacCycleSupplements = [
  {
    title: "Hacim sabit kasılmadan fırlatmaya",
    figureTitle: "Hacim sabit kasılmadan fırlatmaya",
    paragraphs: [],
  },
  {
    title: "Atım hacminden dakikalık debiye",
    figureTitle: "Atım hacminden dakikalık debiye",
    paragraphs: [],
  },
  {
    title: cardiacCycleClockTitle,
    figureTitle: cardiacCycleClockTitle,
    appendSection: true as const,
    paragraphs: [
      "Kalp döngüsü, birbirini izleyen kasılma ve gevşeme evreleridir. Kaynaktaki örnekte kulakçık kasılması 0,15 s, karıncık kasılması 0,30 s ve iki grubun da gevşek olduğu bölüm 0,40 s sürer. Bu üç süre toplanınca örnek bir atım 0,85 s eder. Çevrimin süresi ve evrelerin payı kalp hızına göre değişebilir.",
      "İlk kalp sesi (S1) karıncık kasılması başında AV kapakların kapanmasıyla ilişkilidir. İkinci ses (S2) çıkıştaki aort ve pulmoner kapakların kapanmasıyla ilişkilidir. Karıncığın kasılmaya başlamasıyla kanın atardamara çıkması arasında, dört kapağın kapalı olduğu kısa bir bölüm bulunur.",
    ],
    summary:
      "Örnek döngü 0,15 + 0,30 + 0,40 = 0,85 s. S1 AV, S2 yarımay kapaklarının kapanmasıyla ilişkilidir.",
  },
];
