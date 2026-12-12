import BadgeTop from "./BadgeTop";
import Barcode from "./Barcode";
import { badgeDetails } from "../../data/portfolio";

export default function BadgeFront({ flipped }) {
  return (
    <div
      className={`face relative overflow-hidden rounded-[26px] border-3 border-ink bg-card ${
        flipped ? "pointer-events-none" : ""
      }`}
    >
      <BadgeTop left="DEVELOPER ID" right="2026" />

      <div className="px-5 pt-4 pb-1.5">
        <div className="mb-3.5 aspect-[1/.75] overflow-hidden rounded-2xl border-3 border-ink bg-sky">
          {/* Swap this SVG for: <img src="/your-photo.jpg" alt="Dean Paolo Bautista" className="pointer-events-none size-full object-cover" draggable="false" /> */}
          <svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" className="pointer-events-none block size-full" aria-label="Profile placeholder">
            <rect width="200" height="150" fill="#A2D2FF" />
            <path d="M14 150 C14 116 56 102 100 102 C144 102 186 116 186 150 Z" fill="#CDB4DB" stroke="#2B2D42" strokeWidth="4" />
            <rect x="86" y="82" width="28" height="26" fill="#FFE3D6" stroke="#2B2D42" strokeWidth="4" />
            <circle cx="100" cy="64" r="36" fill="#FFE3D6" stroke="#2B2D42" strokeWidth="4" />
            <path d="M64 62 C58 24 92 18 110 22 C138 26 144 48 138 62 C128 48 104 46 64 62 Z" fill="#2B2D42" />
            <circle cx="87" cy="70" r="3.8" fill="#2B2D42" />
            <circle cx="113" cy="70" r="3.8" fill="#2B2D42" />
            <path d="M89 83 Q100 92 111 83" fill="none" stroke="#2B2D42" strokeWidth="3.6" strokeLinecap="round" />
          </svg>
        </div>

        <h2 className="font-serif text-[29px] leading-[1.05]">
          Dean Paolo<br />Bautista
        </h2>
        <span className="mt-[9px] inline-block rounded-full border-2 border-ink bg-peach px-3 py-1 font-mono text-xs font-medium">
          Full Stack Developer
        </span>

        <dl className="mt-[13px] grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-[5px] border-t-2 border-dashed border-ink pt-3 font-mono text-xs font-medium">
          {badgeDetails.map(({ term, value }) => (
            <div key={term} className="contents">
              <dt className="text-muted">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex items-end justify-between gap-3.5 px-5 pt-3 pb-3.5">
        <Barcode />
        <span className="font-mono text-[11px] font-medium">DPB-0001</span>
      </div>
      <div className="bg-ink p-[9px] text-center font-mono text-[11px] font-medium tracking-[2.5px] text-bg">
        SHIPS TO PRODUCTION
      </div>
    </div>
  );
}