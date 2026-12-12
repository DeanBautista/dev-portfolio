import Reveal from "../ui/Reveal";
import Screenshot from "../ui/Screenshot";
import TagList from "../ui/TagList";
import ArrowLink from "../ui/ArrowLink";

export default function ProjectCard({ meta, name, summary, tags, tone, image, links }) {
  return (
    <Reveal className="h-full">
      <article className="flex h-full flex-col rounded-[22px] border-3 border-ink bg-card p-[18px] shadow-[8px_8px_0_var(--color-ink)] transition duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_var(--color-ink)] max-[600px]:shadow-[6px_6px_0_var(--color-ink)]">
        <Screenshot tone={tone} label="project screenshot" src={image?.src} alt={image?.alt} />

        <div className="flex flex-1 flex-col px-1.5 pt-[18px] pb-1">
          <span className="mb-2 font-mono text-xs font-medium tracking-[.5px] text-muted">{meta}</span>
          <h3 className="mb-2.5 font-serif text-[27px] leading-[1.1]">{name}</h3>
          <p className="mb-[18px] text-[15px] leading-[1.6] text-muted">{summary}</p>
          <TagList items={tags} className="mb-5" />

          <div className="mt-auto flex items-center justify-between border-t-2 border-dashed border-ink pt-3.5">
            <ArrowLink href={links.details}>Details</ArrowLink>
            <div className="flex gap-3.5 font-mono text-[13px] font-medium">
              <a href={links.code} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">Code</a>
              <a href={links.live} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">Live ↗</a>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}