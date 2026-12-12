import Box from "../ui/Box";
import Button from "../ui/Button";
import ImpactList from "../ui/ImpactList";
import TagList from "../ui/TagList";
import Screenshot from "../ui/Screenshot";
import { featured as f } from "../../data/portfolio";

export default function FeaturedProject() {
  return (
    <Box
      as="article"
      id="featured"
      shadow="shadow-[12px_12px_0_var(--color-ink)] max-[600px]:shadow-[6px_6px_0_var(--color-ink)]"
      className="relative mb-10 grid scroll-mt-[72px] grid-cols-[1.1fr_.9fr] max-[1100px]:grid-cols-1"
    >
      <span className="absolute -top-[18px] left-7 z-2 -rotate-3 rounded-full border-3 border-ink bg-peach px-4 py-[7px] font-mono text-xs font-semibold tracking-[1.5px] uppercase shadow-[3px_3px_0_var(--color-ink)]">
        {f.sticker}
      </span>

      <div className="flex items-center rounded-tl-[19px] rounded-bl-[19px] border-r-3 border-ink bg-sky px-8 pt-10 pb-8 max-[1100px]:rounded-tr-[19px] max-[1100px]:rounded-bl-none max-[1100px]:border-r-0 max-[1100px]:border-b-3 max-[600px]:px-[18px] max-[600px]:pt-[34px] max-[600px]:pb-[18px]">
        <div className="w-full">
          <Screenshot tone="skySoft" label={f.image.label} src={f.image.src} alt={f.image.alt} />
        </div>
      </div>

      <div className="px-9 pt-10 pb-9 max-[600px]:px-[22px] max-[600px]:py-[26px]">
        <span className="font-mono text-xs font-medium tracking-[.5px] text-muted">{f.meta}</span>
        <h3 className="mt-2.5 mb-3.5 font-serif text-[length:clamp(32px,3.4vw,46px)] leading-[1.05]">{f.name}</h3>
        <p className="mb-[22px] leading-[1.7] text-muted">{f.summary}</p>

        <ImpactList items={f.impact} itemClass="text-[15px]" />
        <TagList items={f.tags} className="mt-[22px] mb-[26px]" />

        <div className="flex flex-wrap gap-3">
          <Button href={f.links.details}>Details →</Button>
          <Button href={f.links.live} variant="alt" external>Live ↗</Button>
          <Button href={f.links.code} variant="alt" external>Code ↗</Button>
        </div>
      </div>
    </Box>
  );
}