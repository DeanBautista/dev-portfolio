import { socialLinks } from "../../data/portfolio";

export default function SideRail() {
  return (
    <nav
      aria-label="Quick links"
      className="pointer-events-none fixed inset-y-0 right-3 z-10 flex items-center max-[1000px]:hidden"
    >
      <ul className="pointer-events-auto animate-fade-up overflow-hidden rounded-2xl border-3 border-ink bg-card shadow-[-4px_4px_0_var(--color-ink)] [animation-delay:1400ms]">
        {socialLinks.map(({ label, href, external, download }) => (
          <li key={label} className="border-b-2 border-ink last:border-b-0">
            <a
              href={href}
              className={`block px-3 py-4 font-mono text-xs font-medium tracking-[1.5px] uppercase transition-colors duration-200 [writing-mode:vertical-rl] hover:bg-ink hover:text-bg ${
                label === "Resume" ? "bg-peach" : ""
              }`}
              {...(external && { target: "_blank", rel: "noopener" })}
              {...(download && { download: true })}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}