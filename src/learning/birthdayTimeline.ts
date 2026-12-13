import { calendarAge019 } from "./calendarAgeSource019Model";

export const birthdayTimelineTitle = "İki doğum gününü aynı cetvelde izle";
const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
export const births = { nil: "2010-03-01", umut: "2014-09-01" };

// All dates in the exercise are the first of a month. There are no partial months.
function ageAt(birth: string, date: string) {
  const result = calendarAge019(birth, date);
  if (result.kind !== "valid" || result.birth.day !== 1 || result.observed.day !== 1)
    throw new RangeError("FIRST_OF_MONTH_REQUIRED");
  const extra = (result.observed.month - result.birth.month + 12) % 12;
  const years = result.completedAge;
  const total = 12 * years + extra;
  return { years, extra, total, birthday: result.observed.month === result.birth.month };
}

export function birthdayView(index: number) {
  if (!Number.isInteger(index) || index < 0 || index > 23) throw new RangeError("BIRTHDAY_RANGE");
  const month = index % 12;
  const year = 2026 + Math.floor(index / 12);
  const date = year + "-" + String(month + 1).padStart(2, "0") + "-01";
  const label = "1 " + months[month] + " " + year;
  const nil = ageAt(births.nil, date);
  const umut = ageAt(births.umut, date);
  const gap = nil.total - umut.total;
  const wholeYearGap = nil.years - umut.years;
  const anniversary = nil.birthday ? "Nil’in doğum günü." : umut.birthday ? "Umut’un doğum günü." : "";
  const subtraction = nil.extra < umut.extra
    ? `Ayları çıkarabilmek için Nil’in yaşındaki bir yılı 12 aya çevir. ${nil.years} yıl ${nil.extra} ay = ${nil.years - 1} yıl ${nil.extra + 12} ay. Şimdi ${nil.years - 1} − ${umut.years} = ${wholeYearGap - 1} yıl ve ${nil.extra + 12} − ${umut.extra} = 6 ay kalır.`
    : `Yılları çıkardıktan sonra ayları da çıkar. ${nil.extra} − ${umut.extra} = 6 ay daha var.`;
  return { index, month, year, label, nil, umut, anniversary, wholeYearGap, gap, subtraction };
}

export type BirthdayView = ReturnType<typeof birthdayView>;

export const otherBirthdays = {
  prompt: "Ekin 1 Mayıs 2011’de, Sarp 1 Aralık 2015’te doğdu. 1 Temmuz 2028’de Ekin 17, Sarp 12 yaşındaydı. Ekin tam olarak ne kadar büyük?",
  options: [
    { text: "5 yıl", why: "17 − 12 yalnızca tamamlanan yılları karşılaştırıyor. Ekin’in son doğum gününden bu yana 2 ay, Sarp’ınkinden bu yana 7 ay geçti." },
    { text: "4 yıl", why: "Doğum yıllarını çıkarınca 4 bulursun. 1 Mayıs 2015’ten 1 Aralık 2015’e kadar geçen ayları da ekle." },
    { text: "4 yıl 7 ay", why: "Ekin 17 yıl 2 aylık, Sarp 12 yıl 7 aylık. 17 yıl 2 ayı 16 yıl 14 ay olarak yaz. 16 − 12 = 4 yıl ve 14 − 7 = 7 ay kalır." },
  ],
  correct: 2,
} as const;

export const birthdayTimelineSupplement = {
  title: birthdayTimelineTitle, figureTitle: birthdayTimelineTitle, appendSection: true as const,
  paragraphs: [
    "Nil 1 Mart 2010’da, Umut 1 Eylül 2014’te doğdu. Her ayın ilk gününde ikisinin de yaşını oku. Şubattan marta, sonra ağustostan eylüle geç. Doğum gününde hangi sayı değişiyor?",
    "İki yaşa da t ay eklenirse (A + t) − (B + t) = A − B olur. Sadece tamamlanmış yılları yazdığında ise her yaşın ay kısmını ayrı ayrı atarsın. Cetvelde iki işaretin arasını ay cinsinden kontrol et.",
  ],
  summary: "Aynı sürede iki kişi de eşit miktarda yaşlanır. Doğum tarihleri arasındaki süre sabittir. Yalnızca tamamlanmış yılları çıkarırsan kalan ayları hesaba katmadığın için farklı sonuçlar bulabilirsin.",
};
