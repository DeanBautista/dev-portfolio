import Navbar from "../layout/Navbar";
import Button from "../ui/Button";
import LanyardBadge from "../badge/LanyardBadge";
import { services } from "../../data/portfolio";

export default function Hero() {
  return (
    <header className="relative flex min-h-[max(100vh,780px)] flex-col overflow-hidden px-(--pad) select-none max-[900px]:min-h-0">
      <Navbar />

      <div className="grid flex-1 grid-cols-[1.15fr_.85fr] items-center gap-[4vw] pt-2.5 pb-15 max-[900px]:grid-cols-1 max-[900px]:pb-5">
        <div>
          <div className="mb-[22px] flex animate-fade-up items-center gap-3 font-mono text-xs font-medium tracking-[2px] text-muted uppercase [animation-delay:100ms] before:h-[3px] before:w-10 before:bg-ink">
            Portfolio · Dean Paolo Bautista
          </div>

          <h1 className="animate-fade-up font-serif text-[length:clamp(44px,5.6vw,82px)] leading-[1.02] [animation-delay:200ms]">
            Hi, I'm <span className="shadow-[inset_0_-.3em_0_var(--color-peach)]">Dean.</span> I build the whole{" "}
            <span className="inline-block -rotate-[2.5deg] animate-pop rounded-2xl border-3 border-ink bg-sky px-[.16em] shadow-[5px_5px_0_var(--color-ink)] [animation-delay:800ms]">
              stack.
            </span>
          </h1>

          <p className="mt-[22px] mb-7 max-w-[520px] animate-fade-up text-lg leading-[1.7] text-muted [animation-delay:350ms]">
            Full stack developer who designs, builds and ships web apps end to end, from the database to the pixels on screen.
          </p>

          <div className="flex animate-fade-up flex-wrap gap-3 [animation-delay:450ms]">
            <Button href="#projects">View projects</Button>
            <Button href="https://github.com/your-username" variant="alt" external>GitHub ↗</Button>
            <Button href="/Dean-Bautista-CV.pdf" variant="alt" download>Download CV ↓</Button>
          </div>

          <ul className="mt-9 max-w-[560px]">
            {services.map(({ no, title, tech }, i) => (
              <li
                key={no}
                style={{ animationDelay: `${550 + i * 100}ms` }}
                className="grid animate-fade-up cursor-default grid-cols-[44px_1fr_auto] items-baseline gap-2.5 border-t-2 border-ink px-2 py-[13px] transition-all duration-200 last:border-b-2 hover:bg-card hover:pl-[18px] max-[900px]:grid-cols-[36px_1fr]"
              >
                <span className="font-mono text-[13px] font-medium text-muted">{no}</span>
                <h3 className="font-serif text-2xl">{title}</h3>
                <span className="font-mono text-xs font-medium text-muted max-[900px]:hidden">{tech}</span>
              </li>
            ))}
          </ul>
        </div>

        <div aria-hidden="true" className="max-[900px]:hidden" />
      </div>

      <LanyardBadge />
    </header>
  );
}
