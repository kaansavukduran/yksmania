import type { WorkedExample } from "./guides/types";

export const twinIceTitle = "İki buz örneğinin ısınma eğrisi";
export const thermalSwitchTitle = "Çift metal şeritle ısıtıcıyı denetle";
export const lastSecond = 42;
const power = 167;
const fusion = 334;
const waterSpecificHeat = 4.18;
export function playbackSecond(from: number, elapsedMs: number) {
  return Math.min(lastSecond, from + Math.floor(Math.max(0, elapsedMs) / 250));
}
export const formatHeat = (n: number) =>
  new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 }).format(n);

export function iceState(mass: 10 | 20, seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0 || seconds > lastSecond)
    throw new RangeError("Zaman deney aralığının dışında.");
  const energy = power * seconds;
  const melted = Math.min(mass, energy / fusion);
  const remaining = mass - melted;
  const temperature =
    Math.max(0, energy - mass * fusion) / (mass * waterSpecificHeat);
  return {
    energy,
    melted,
    remaining,
    temperature,
    untilMelted: (mass * fusion) / power,
  };
}

export function switchStrip(hot: boolean) {
  // Curvature and extension are exaggerated together. Both layers get longer when hot.
  const length = hot ? 165 : 160,
    turn = hot ? 0.5 : 0;
  const at = (fraction: number, offset: number) => {
    if (!turn) return { x: 42 + fraction * length, y: 100 - offset };
    const radius = length / turn,
      angle = fraction * turn;
    return {
      x: 42 + (radius + offset) * Math.sin(angle),
      y: 100 + radius - (radius + offset) * Math.cos(angle),
    };
  };
  const band = (outer: number, inner: number) => {
    const steps = Array.from({ length: 17 }, (_, i) => i / 16);
    return [
      ...steps.map((t) => at(t, outer)),
      ...steps.reverse().map((t) => at(t, inner)),
    ]
      .map((p) => p.x + "," + p.y)
      .join(" ");
  };
  const topEnd = at(1, 6);
  return {
    top: band(6, 0),
    bottom: band(0, -6),
    topEnd,
    upperLength: length + 3 * turn,
    lowerLength: length - 3 * turn,
    closed: Math.abs(topEnd.y - 94) < 1e-8,
  };
}

const iceExample: WorkedExample = {
  title: "Aynı anda iki farklı okuma",
  prompt:
    "Başlangıçta ikisi de 0 °C olan 10 g ve 20 g saf buz örnekleri eşit güçle ısıtılıyor. Otuzuncu saniyede hafif örnek ısınırken diğer termometre neden hâlâ 0 °C gösterir?",
  strategy:
    "Her eğride yatay bölümün sonunu bul. O anda buz kalıp kalmadığına bak.",
  steps: [
    {
      label: "Hafif örneği izle",
      expression: "20. saniyede erime bitiyor",
      explanation:
        "Küçük örnekte bu andan sonraki enerji sıvı suyun sıcaklığını yükseltir.",
    },
    {
      label: "Ağır örneği kontrol et",
      expression: "30. saniyede 5 g buz ve 15 g su",
      explanation:
        "Ağır örnekte iki faz birlikte bulunur. Enerji aktarımı sürerken erime sıcaklığı sabittir.",
    },
    {
      label: "Eğrileri karşılaştır",
      expression: "20 g örnekte erime 40. saniyede biter",
      explanation:
        "Aynı maddenin iki kat kütlesini aynı güçle eritmek iki kat süre alır.",
    },
  ],
  answer:
    "Küçük örnek tamamen sıvı olduğu için ısınır. Büyük örnekte hâlâ buz erir.",
  check: "Ağır örneğin eğrisi 40. saniyeden sonra yukarı yönelir.",
  pitfall: "Yatay sıcaklık eğrisini ısıtıcının kapalı olduğu şeklinde okumak.",
};
const switchExample: WorkedExample = {
  title: "Isınan ütüde kontak neden açılır?",
  prompt:
    "Uçları birbirine yapışık iki metal şerit soğukken düz ve sabit kontağa değiyor. Üstteki metal ısıtılınca daha fazla uzamak istiyor. Serbest uç hangi tarafa gider?",
  strategy:
    "Bükülmüş bir yayın uzun dış tarafını düşün. Fazla uzayan katman dış tarafta kalır.",
  steps: [
    {
      label: "Katmanları izle",
      expression: "Üst metal daha fazla uzar",
      explanation:
        "Birbirlerine bağlı oldukları için iki şerit bağımsızca düz uzayamaz.",
    },
    {
      label: "Ucu izle",
      expression: "Uç aşağı, daha az genleşen metale doğru gider",
      explanation:
        "Üstteki katman eğrinin uzun dış yayı olur. Üstteki sabit kontakla bağlantı kesilir.",
    },
    {
      label: "Soğut",
      expression: "Kontak yeniden kapanır",
      explanation:
        "Bu ideal düzende şerit oda sıcaklığındaki eski biçimine dönünce uç yeniden kontağa dokunur.",
    },
  ],
  answer:
    "Uç daha az genleşen alt metale doğru bükülür ve ısıtıcının devresini açar.",
  check:
    "Devre açıldıktan sonra gerçek bir ütü hemen soğumaz. Burada karşılaştırılan iki durum şeridin sıcaklığına aittir.",
  pitfall:
    "Daha çok genleşen metalin eğrinin kısa iç tarafında kalacağını sanmak.",
};

export const twinIceSupplement = {
  title: twinIceTitle,
  figureTitle: twinIceTitle,
  appendSection: true as const,
  paragraphs: [
    "İki kapta da 0 °C’de saf buz ve aynı basınç var. Biri 10 g, diğeri 20 g. Her ısıtıcı kendi örneğine eşit ve sabit güç aktarıyor. Kapların ısı sığasını ve çevreye ısı kaybını ihmal ediyoruz.",
    "Yatay eksen zamanı, düşey eksen sıcaklığı gösterir. Eğriyi okurken o andaki buz miktarına da bak. Termometre sabit kaldığında örneğin enerjisi yine artabilir.",
  ],
  summary:
    "Aynı basınçta saf buz erirken sıcaklık sabit kalır. Kütle arttığında erime için gereken enerji ve eşit güçteki ısıtma süresi artar.",
  examples: [iceExample],
};
export const thermalSwitchSupplement = {
  title: thermalSwitchTitle,
  figureTitle: thermalSwitchTitle,
  appendSection: true as const,
  paragraphs: [
    "Ütünün ısıtma devresinde iki farklı metal şerit boyları boyunca birbirine bağlıdır. Bir uç sabittir. Serbest uç, oda sıcaklığında üzerindeki sabit kontağa dokunur.",
    "Üst metal aynı sıcaklık artışında alttakinden daha fazla uzamak ister. Birlikte büküldüklerinde üst metal dış yayda kalır. Çizimde hareket gözle görülsün diye büyütülmüştür.",
  ],
  summary:
    "Farklı genleşen iki metal bir arada bükülür. Düzenekte ısınan şeridin ucu sabit kontaktan ayrılır, soğuduğunda yeniden dokunur.",
  examples: [switchExample],
};
