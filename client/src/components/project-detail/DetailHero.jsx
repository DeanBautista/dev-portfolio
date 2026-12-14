import Button from "../ui/Button";
import ShotFrame from "./ShotFrame";
import Icon from "../ui/Icon";

export default function DetailHero({ project }) {
  const { name, lead, links, images, privateNote } = project;
  const words = name.split(" ");
  const last = words.pop();

  return (
    <header className="grid grid-cols-2 items-center gap-12 pt-7 pb-[72px] max-[900px]:grid-cols-1 max-[900px]:gap-9 max-[900px]:pb-14">
      <div className="animate-fade-up">
        <h1 className="font-serif text-[length:clamp(40px,5.4vw,72px)] leading-[1.04]">
          {words.join(" ")}{" "}
          <span className="inline-block -rotate-[2.5deg] rounded-2xl border-3 border-ink bg-sky px-[.16em] shadow-[5px_5px_0_var(--color-ink)]">
            {last}
          </span>
        </h1>
        <p className="mt-5 mb-[26px] max-w-[44ch] text-lg leading-[1.65] text-muted">{lead}</p>
        {links ? (
            <div className="flex flex-wrap gap-3">
                <Button href={links.live} external>View live site ↗</Button>
                <Button href={links.code} variant="alt" external>Read the code ↗</Button>
            </div>
            ) : (
            <span className="inline-flex items-center gap-2.5 rounded-[14px] border-2 border-dashed border-ink px-[18px] py-[13px] font-mono text-[13px] leading-[1.4] font-medium text-muted">
                <Icon name="lock" />
                {privateNote}
            </span>
        )}
      </div>

      <ShotFrame image={images[0]} big className="animate-fade-up [animation-delay:150ms]" />
    </header>
  );
}