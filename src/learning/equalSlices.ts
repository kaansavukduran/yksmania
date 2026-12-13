export const equalSlicesTitle = "Aynı miktar sabun iki farklı kalıba sığar mı?";

export const blockRadius = 5;
export function horizontalSlice(height: number) {
  const r = blockRadius;
  if (!Number.isInteger(height) || height < 0 || height > r) throw new RangeError("Kesit tabandan 0 ile 5 cm yukarıda olmalı.");
  // The cone opens upward. Its base radius equals its height.
  const bore = r * (height / r);
  const diskRadiusSquared = r ** 2 - height ** 2;
  const diskRadius = Math.sqrt(diskRadiusSquared);
  const ringAreaFactor = r ** 2 - bore ** 2;
  const area = ringAreaFactor === 0 ? "0" : ringAreaFactor + "π";
  const reason = height === 0
    ? "Koni tabana yalnız ucuyla değer. İki kalıbın da tabanında tam birer daire görürsün."
    : height === r
      ? "Solda bir nokta, sağda yalnız çember kaldı. İkisi de alan kaplamaz."
      : "Solda daire daralırken sağda delik genişler. Aynı yükseklikte iki kesitin alanı eşit kalır.";
  return {height, bore, diskRadiusSquared, diskRadius, ringAreaFactor, area, reason};
}

export const equalSlicesSupplement = {
  title: equalSlicesTitle,
  figureTitle: equalSlicesTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir sabun kalıbı yarım küre biçiminde. İkinci kalıp, ortasından koni çıkarılmış bir silindir. Koninin sivri ucu altta. Sıvının dolduracağı bölgeyi renkli görüyorsun. İki kalıbın taban yarıçapı ve yüksekliği 5 cm.",
    "Tabandan h cm yukarıda yatay bir kesit al. Soldaki dairenin yarıçapı ρ (ro) olsun. Merkezden kesitin kenarına uzanan 5 cm’lik yarıçap, h ile ρ’nun oluşturduğu dik üçgenin hipotenüsüdür. Pisagor’dan ρ² = 25 − h² çıkar.",
    "Sağda koninin yarıçapı ve yüksekliği eşit olduğundan, benzer üçgenlerle deliğin yarıçapı h olur. Yarıçapı 5 cm olan daireden bu deliği çıkarınca ne kadar alan kalır?",
  ],
  summary: "Her h düzeyinde yarım kürenin ve konisi çıkarılan silindirin kesit alanı π(25 − h²) cm² olur. Eş yükseklikteki cisimlerin her seviyede kesitleri eşit alanlıysa hacimleri eşittir.",
  recall: [{
    prompt: "Sadece 3 cm düzeyindeki kesitlere bakarak iki kalıbın hacimlerinin eşit olduğunu söyleyebilir misin?",
    answer: "Hayır. Tabanlar aynı düzlemdeyken eşit yükseklikteki iki cismin her yatay kesit çiftinin alanının eşit olduğunu göstermeliyim. Burada π(25 − h²) ifadesi bütün yükseklikler için geçerli.",
  }],
};
