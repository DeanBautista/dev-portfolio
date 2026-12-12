import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Box from "../ui/Box";
import ImpactList from "../ui/ImpactList";
import TagList from "../ui/TagList";
import Screenshot from "../ui/Screenshot";
import { experience as job } from "../../data/portfolio";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading no="02" label="Experience">
        Where I've <span className="shadow-[inset_0_-.3em_0_var(--color-peach)]">shipped.</span>
      </SectionHeading>

      <Box as="article" className="grid grid-cols-[280px_1fr] overflow-hidden max-[1100px]:grid-cols-1">
        <div className="flex flex-col gap-3.5 border-r-3 border-ink bg-peach px-7 py-8 max-[1100px]:border-r-0 max-[1100px]:border-b-3">
          <div className="flex flex-col gap-3.5 max-[1100px]:flex-row max-[1100px]:items-center max-[1100px]:gap-4">
            <img
              src={job.logo}
              alt="Bulacan State University Planning and Development Office logo"
              className="size-16 shrink-0 rounded-2xl border-3 border-ink bg-card object-contain"
            />
            <h3 className="font-serif text-[28px] leading-[1.1]">{job.org}</h3>
          </div>
          {[job.role, job.period, job.location].map((line) => (
            <span key={line} className="font-mono text-xs font-medium tracking-[.5px]">
              {line}
            </span>
          ))}
        </div>

        <div className="px-9 py-8 max-[600px]:px-[22px] max-[600px]:py-[26px]">
          <h4 className="mb-1.5 text-xl font-semibold">{job.heading}</h4>
          <p className="mb-[22px] leading-[1.7] text-muted">{job.summary}</p>

          <ImpactList items={job.impact} />

          <div className="mt-6 grid grid-cols-3 gap-3">
            {job.stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-0.5 rounded-[14px] border-2 border-ink bg-card px-3.5 py-3">
                <span className="font-serif text-[34px] leading-none font-normal max-[600px]:text-[28px]">{value}</span>
                <span className="font-mono text-xs font-medium tracking-[.5px] text-muted">{label}</span>
              </div>
            ))}
          </div>

          <TagList items={job.tags} className="mt-6" />
        </div>
      </Box>

      <div className="mt-8 grid grid-cols-2 gap-7 max-[600px]:grid-cols-1 max-[600px]:gap-[22px]">
        {job.gallery.map(({ label, caption, src, alt }) => (
          <Box as="figure" key={label} className="p-4">
            <Screenshot tone="peach" label={label} src={src} alt={alt} />
            <figcaption className="px-1 pt-3.5 pb-0.5 font-mono text-xs font-medium tracking-[.5px] text-muted">
              {caption}
            </figcaption>
          </Box>
        ))}
      </div>
    </Section>
  );
}
