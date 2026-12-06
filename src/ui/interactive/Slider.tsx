import { useId } from "react";
import { formatNumberTr } from "./core";
import "./ix.css";

export type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  /** Okumada gösterilecek en çok ondalık basamak. Varsayılan 2. */
  decimals?: number;
  /** Ekran okuyucuya okunacak değer metni; verilmezse sayı ve birim. */
  valueText?: string;
  disabled?: boolean;
  id?: string;
  onChange: (value: number) => void;
};

/** Değer okumalı küçük sürgü; figureKit param sürgüsüyle aynı görünüm. */
export function Slider({ label, value, min, max, step = 1, unit, decimals = 2, valueText, disabled, id, onChange }: SliderProps) {
  const auto = useId();
  const inputId = id ?? `${auto}-slider`;
  const shown = `${formatNumberTr(value, decimals)}${unit ? ` ${unit}` : ""}`;
  return (
    <label className="ix-slider" htmlFor={inputId}>
      <span>
        {label}
        <output htmlFor={inputId}>{shown}</output>
      </span>
      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={valueText ?? shown}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}
