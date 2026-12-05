import { useState } from "react";
import { GuideTable } from "./GuideTable";
import type { GuideSection, WorkedExample } from "./guides/types";

export const ottomanClaimCheckTitle = "Kayıt değişince çıkarımı yeniden denetle";

const cases = [
  {
    label: "Karesi",
    given: "Karesi’den toprak, komutan ve denizcilik birikimi geldi.",
    changed: "Kayıtta yalnız toprak devri var.",
    limit: "Arazi kazanımı söylenebilir. Komutan ve denizcilik katkısı için ayrı bilgi gerekir.",
  },
  {
    label: "Rumeli",
    given: "Rumeli’ye yeni haneler yerleşti.",
    changed: "Kayıtta yalnız mevcut halka vergi indirimi var.",
    limit: "Vergi teşviki görülür. İskân sonucuna varmak için yerleşen haneleri gösteren kayıt gerekir.",
  },
  {
    label: "Ankara sonrası",
    given: "Ankara yenilgisinden sonra bazı Anadolu beylikleri yeniden bağımsız oldu.",
    changed: "Varsayımda, aynı beyliklerin merkezî yönetime bağlı kaldığı yazıyor.",
    limit: "Bu varsayımdaki kayıt, beyliklerin ayrıldığı çıkarımını desteklemez. Yenilginin başka sonuçları ayrı incelenir.",
  },
  {
    label: "Kuruluş görüşleri",
    given: "Bir yorum gaza düşüncesini, yani dinî amaçla sefer anlayışını vurguluyor.",
    changed: "Yorumda Anadolu kurumları ve farklı toplulukların katkısı öne çıkıyor.",
    limit: "Bu yorum, Köprülü’nün çok etkenli yaklaşımına daha yakındır. Benzerlik, tarihçinin bütün tezini belirlemek için yeterli olmaz.",
  },
];

export function OttomanClaimCheck() {
  const [selected, setSelected] = useState(0);
  const { label, given, changed, limit } = cases[selected];
  return (
    <figure className="section-figure" data-section-figure={ottomanClaimCheckTitle}>
      <div className="sf-picks" role="group" aria-label="Karşılaştırılacak tarih kaydı">
        {cases.map(({ label: name }, index) => (
          <button key={name} type="button" className={`secondary sf-pick${index === selected ? " is-on" : ""}`}
            aria-pressed={index === selected} onClick={() => setSelected(index)}>
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <GuideTable title={label} caption={label} table={{
          headers: ["Adım", "Bilgi"],
          rows: [["İlk kayıt", given], ["Değiştirilen kayıt", changed], ["Çıkarımın sınırı", limit]],
          rowHeaders: true,
        }} />
      </div>
      <figcaption>Bir kayıt seç. Hangi bilginin değiştiğini bul, sonra çıkarımın hâlâ geçerli olup olmadığını denetle.</figcaption>
    </figure>
  );
}

export const ottomanClaimCheckExample: WorkedExample = {
  title: "Ankara yenilgisinden sonra hüküm verme",
  prompt: "Ankara yenilgisinden sonra bazı Anadolu beylikleri yeniden bağımsız oldu. Kayıt yalnız yenilgiyi bildirseydi, beyliklerin ayrıldığı sonucuna nasıl ulaşırdın?",
  strategy: "Sonuç için gerekli bilgiyi bir cümleye indir. İlk kayıtta ve değiştirilen kayıtta bu bilgiyi ayrı ayrı ara.",
  steps: [
    { label: "Ayrılığı gösteren bilgi", explanation: "İlk kayıtta bazı beyliklerin yeniden bağımsız olduğu belirtiliyor.", figureTitle: ottomanClaimCheckTitle },
    { label: "Yenilgi bilgisi", explanation: "Yalnız yenilgi kaydı, hangi beyliğin ne yaptığını açıklamaz." },
    { label: "Aranacak kanıt", explanation: "Bağımsız yönetimin yeniden kurulmasını gösteren yerel kayıt veya dönem anlatısı gerekir." },
  ],
  answer: "Yenilgi bilgisiyle savaşın sonucu bilinir. Beyliklerin ayrılması için yerel yönetim hakkında ek kanıt gerekir.",
  check: "Çıkarımında, verilen metinden çıkardığın sonuç ile daha fazla kaynak gerektiren bilgiyi ayrı yaz.",
  pitfall: "Bir yenilginin ardından bütün beyliklerin aynı kararı verdiğini varsaymak.",
};

export const ottomanClaimCheckSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: ottomanClaimCheckTitle,
  figureTitle: ottomanClaimCheckTitle,
  paragraphs: [
    "Aynı tarih başlığı altında farklı kayıtlar olabilir. Bir bilgi değiştiğinde önce neyin sabit kaldığını bul. Kayıtta bulunmayan bir ayrıntı için sonucu açık bırak.",
    "Varsayımsal kayıt, gerçek olayla ilgili yeni bir tarihsel belgeden farklı bir amaç taşır. Bir sonucun hangi bilgiye bağlı olduğunu sınamaya yarar.",
  ],
  summary: "İlk kayıt ile değiştirilen kaydı karşılaştır. Toprak, komutan, hane, vergi ve siyasi bağlılık farklı kanıtlar gerektirir.",
  examples: [ottomanClaimCheckExample],
};
