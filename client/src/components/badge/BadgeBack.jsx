import BadgeTop from "./BadgeTop";
import { contactLinks } from "../../data/portfolio";
import BadgeInfo from "./BadgeInfo";

export default function BadgeBack({ flipped }) {
  return (
    <div
      aria-hidden={!flipped}
      className={`face face-back absolute inset-0 flex flex-col overflow-hidden rounded-[26px] border-3 border-ink bg-card ${
        flipped ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <BadgeTop left="CONTACT CARD" right="BACK" />

      <div className="flex flex-1 flex-col px-5 pt-[22px] pb-[18px]">
        <h2 className="font-serif text-[34px] leading-none">
          Let's <span className="shadow-[inset_0_-.3em_0_var(--color-peach)]">talk.</span>
        </h2>
        <p className="mt-2.5 mb-3.5 text-[13px] text-muted">The fastest ways to reach me:</p>

        <ul>
          {contactLinks.map(({ label, href, icon, external, download }) => (
            <li key={label} className="border-t-2 border-ink last:border-b-2">
              <a
                href={href}
                tabIndex={flipped ? 0 : -1}
                className="flex cursor-pointer items-center justify-between px-1.5 py-[11px] text-[15px] font-semibold transition-all duration-200 hover:bg-bg hover:pl-3.5"
                {...(external && { target: "_blank", rel: "noopener" })}
                {...(download && { download: true })}
              >
                <span>{label}</span>
                <span className="font-mono">{icon}</span>
              </a>
            </li>
          ))}
        </ul>

        <BadgeInfo />
        </div>

        <div className="bg-ink p-[9px] text-center font-mono text-[11px] font-medium tracking-[2.5px] text-bg">
          IF FOUND, PLEASE HIRE
        </div>
    </div>
  );
}