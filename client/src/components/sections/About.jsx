import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { about, education } from "../../data/portfolio";

export default function About() {
  return (
    <section id="about" className="border-t-3 border-ink bg-card px-(--pad) py-[110px] max-[900px]:py-20">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading no="01" label="About me">
          A little <span className="shadow-[inset_0_-.3em_0_var(--color-peach)]">context.</span>
        </SectionHeading>

        <div className="grid grid-cols-[1.25fr_.75fr] items-start gap-14 max-[1100px]:grid-cols-1">
          <Reveal>
            <p className="mb-[18px] font-serif text-[length:clamp(24px,2.4vw,32px)] leading-[1.35]">
              {about.title}
            </p>
            <p className="text-[19px] leading-[1.75] text-muted">{about.body}</p>
          </Reveal>

          <Reveal
            as="aside"
            className="rounded-[22px] border-3 border-ink bg-bg p-7 shadow-[8px_8px_0_var(--color-ink)] max-[600px]:shadow-[6px_6px_0_var(--color-ink)]"
          >
            <span className="mb-4 inline-block rounded-full border-2 border-ink bg-lav px-3 py-1 font-mono text-[11px] font-medium tracking-[1.5px]">
              {education.pill}
            </span>
            <h3 className="mb-1.5 font-serif text-[26px] leading-[1.15]">{education.degree}</h3>
            <p className="font-mono text-xs font-medium tracking-[.5px] text-muted">{education.school}</p>

            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t-2 border-dashed border-ink pt-4 text-sm">
              {education.details.map(({ term, value }) => (
                <div key={term} className="contents">
                  <dt className="pt-0.5 font-mono text-xs font-medium text-muted">{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}