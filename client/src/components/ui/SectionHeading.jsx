import Reveal from "./Reveal";

export default function SectionHeading({ no, label, dark = false, children }) {
  return (
    <Reveal className="mb-14 grid grid-cols-[auto_1fr] items-end gap-x-[22px] gap-y-1.5 max-[600px]:grid-cols-1">
      <span
        aria-hidden="true"
        className={`row-span-2 font-serif text-[length:clamp(64px,8vw,110px)] leading-[.8] text-transparent max-[600px]:row-auto ${
          dark ? "[-webkit-text-stroke:2px_var(--color-bg)]" : "[-webkit-text-stroke:2px_var(--color-ink)]"
        }`}
      >
        {no}
      </span>
      <span className={`font-mono text-xs font-medium tracking-[2px] uppercase ${dark ? "text-lav" : "text-muted"}`}>
        {label}
      </span>
      {children && <h2 className="font-serif text-[length:clamp(36px,4.4vw,60px)] leading-[1.05]">{children}</h2>}
    </Reveal>
  );
}