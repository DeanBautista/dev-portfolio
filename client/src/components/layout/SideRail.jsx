import { useRef, useState } from "react";
import Icon from "../ui/Icon";
import { socialLinks } from "../../data/portfolio";

const KEY = "side-rail-open";
const icons = { GitHub: "github", LinkedIn: "linkedin", Resume: "resume", Email: "mail" };
const fade = "transition-[opacity,translate,scale,visibility] duration-300 motion-reduce:transition-none";

export default function SideRail() {
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem(KEY) !== "0";
    } catch {
      return true;
    }
  });
  const hideRef = useRef(null);
  const tabRef = useRef(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    try {
      localStorage.setItem(KEY, next ? "1" : "0");
    } catch {
      /* storage blocked: the choice just won't be remembered */
    }
    // keep keyboard focus on a control that is still visible
    requestAnimationFrame(() => (next ? hideRef : tabRef).current?.focus());
  };

  return (
    <nav
      aria-label="Quick links"
      className="pointer-events-none fixed inset-y-0 right-0 z-10 flex items-center max-[1000px]:hidden"
    >
      <div className="pointer-events-auto grid animate-fade-up items-center justify-items-end [animation-delay:1400ms]">
        {/* open: icon pill + hide button */}
        <div
          id="quick-links"
          aria-hidden={!open}
          className={`col-start-1 row-start-1 flex origin-right flex-col items-center gap-2.5 pr-3 ${fade} ${
            open ? "visible translate-x-0 scale-100 opacity-100" : "invisible translate-x-6 scale-90 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-0.5 rounded-xl border-2 border-ink bg-card p-0.5 shadow-[2px_2px_0_var(--color-ink)]">
            {socialLinks.map(({ label, href, external, download }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  tabIndex={open ? 0 : -1}
                  className={`group relative grid size-8 place-items-center rounded-lg transition-colors duration-200 hover:bg-ink hover:text-bg focus-visible:bg-ink focus-visible:text-bg ${
                    label === "Resume" ? "bg-peach" : ""
                  }`}
                  {...(external && { target: "_blank", rel: "noopener" })}
                  {...(download && { download: true })}
                >
                  <Icon name={icons[label]} className="size-4" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-full mr-3 translate-x-1 rounded-lg bg-ink px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-bg opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  >
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <button
            ref={hideRef}
            type="button"
            onClick={toggle}
            tabIndex={open ? 0 : -1}
            aria-expanded={open}
            aria-controls="quick-links"
            aria-label="Hide quick links"
            className="cursor-pointer grid size-7 place-items-center rounded-full border-2 border-ink bg-card shadow-[2px_2px_0_var(--color-ink)] transition duration-200 hover:bg-peach"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-4"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* closed: edge tab */}
        <button
          ref={tabRef}
          type="button"
          onClick={toggle}
          tabIndex={open ? -1 : 0}
          aria-expanded={open}
          aria-controls="quick-links"
          aria-label="Show quick links"
          className={`cursor-pointer col-start-1 row-start-1 flex flex-col items-center gap-1.5 rounded-l-xl border-2 border-r-0 border-ink bg-peach py-3 pr-1.5 pl-2 shadow-[-2px_2px_0_var(--color-ink)] hover:pl-3.5 ${fade} ${
            open ? "invisible translate-x-full opacity-0" : "visible translate-x-0 opacity-100"
          }`}
        >
          <Icon name="link" className="size-4" />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-3.5 animate-nudge"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
      </div>
    </nav>
  );
}