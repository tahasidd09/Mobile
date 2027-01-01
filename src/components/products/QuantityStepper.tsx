import { Minus, Plus } from "lucide-react";

export function QuantityStepper({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-md border border-mist/30" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" className="icon-btn disabled:opacity-40" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity"><Minus size={16} /></button>
      <span className="price w-8 text-center" aria-live="polite">{value}</span>
      <button type="button" className="icon-btn disabled:opacity-40" onClick={() => onChange(value + 1)} disabled={value >= 20} aria-label="Increase quantity"><Plus size={16} /></button>
    </div>
  );
}
