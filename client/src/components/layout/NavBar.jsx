import { navLinks } from "../../data/portfolio";

export default function Navbar() {
  return (
    <nav className="relative z-5 flex animate-fade-down items-center gap-14 py-[26px] max-[900px]:justify-between max-[900px]:gap-5">
      <a href="#" className="font-serif text-[26px]">
        Dean Bautista<span className="font-mono text-[15px] text-muted">_dev</span>
      </a>
      <ul className="flex items-center gap-7 text-sm font-medium">
        {navLinks.map(({ label, href, cta }) => (
          <li key={href} className={cta ? "" : "max-[900px]:hidden"}>
            <a
              href={href}
              className={
                cta
                  ? "rounded-xl border-2 border-ink px-5 py-2.5 font-semibold transition duration-200 hover:bg-ink hover:text-white"
                  : "underline-offset-[5px] hover:underline"
              }
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}