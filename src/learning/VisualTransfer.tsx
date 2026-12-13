import { useState } from "react";
import { SourceQuestionFigure } from "./SourceQuestionFigure";
import { areaDiagram, counts, vennDiagram } from "./areaSetFigures";
import "./visualTransfer.css";

export function VisualTransfer({ questionId }: { questionId: string }) {
  if (questionId === "area-1")
    return <TryChange key={questionId} kind="triangle" />;
  if (questionId === "kumeler-014-5")
    return <TryChange key={questionId} kind="sets" />;
  return null;
}

function TryChange({ kind }: { kind: "triangle" | "sets" }) {
  const triangle = kind === "triangle";
  const start = triangle ? 2 : 7;
  const [value, set] = useState(start);
  const { left, right, union } = counts(18, 16, value);
  return (
    <details className="visual-transfer">
      <summary>
        {triangle
          ? "Tepeyi kaydır, alanı izle"
          : "Kesişimi değiştir, birleşimi izle"}
      </summary>
      <p>
        {triangle
          ? "Tepeyi sağa taşırsan dik yükseklik değişir mi?"
          : "Küme toplamları 18 ve 16. Ortak eleman sayısını bir artırırsan birleşim ne olur?"}
      </p>
      <SourceQuestionFigure
        figure={
          triangle
            ? areaDiagram(
                "triangle",
                "Hareketli tepe",
                "Taban 8, dik yükseklik 5 birim. Tepe aynı yatay doğru üzerinde.",
                value,
              )
            : vennDiagram(
                18,
                16,
                value,
                "Ayrık bölgeler",
                "Soldan sağa yalnız A, ortak bölge ve yalnız B. Bölge boyutları sayıları temsil etmez.",
                true,
              )
        }
      />
      <label>
        {triangle
          ? "Tepe izdüşümünün sol uçtan uzaklığı"
          : "Ortak eleman sayısı"}{" "}
        · {value}
        <input
          type="range"
          min={triangle ? 1 : 0}
          max={triangle ? 7 : 16}
          step={1}
          value={value}
          onChange={(event) => set(event.currentTarget.valueAsNumber)}
        />
      </label>
      <output>
        {triangle
          ? "Alan = 8 × 5 ÷ 2 = 20 birim²"
          : `Birleşim = ${left} + ${value} + ${right} = ${union}`}
      </output>
      <button type="button" className="text-button" onClick={() => set(start)}>
        Sorudaki duruma dön
      </button>
    </details>
  );
}
