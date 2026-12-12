import { barcodePattern } from "../../data/portfolio";

export default function Barcode() {
  return (
    <div className="flex h-[38px] items-stretch gap-0.5" aria-hidden="true">
      {barcodePattern.map((w, i) => (
        <i key={i} className="block bg-ink" style={{ width: w, opacity: i % 2 ? 0.9 : 1 }} />
      ))}
    </div>
  );
}