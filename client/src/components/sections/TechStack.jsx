import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import LevelBadge from "../ui/LevelBadge";
import StackColumn from "../stack/StackColumn";
import { stack } from "../../data/portfolio";

export default function TechStack() {
  return (
    <Section id="stack" alt>
      <SectionHeading no="05" label="Tech stack">
        What I <span className="shadow-[inset_0_-.3em_0_var(--color-peach)]">work with.</span>
      </SectionHeading>

      <div className="grid grid-cols-4 gap-[22px] max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1">
        {stack.groups.map((group) => (
          <StackColumn key={group.title} {...group} />
        ))}
      </div>

      <Reveal className="mt-[26px] flex flex-wrap items-center gap-[18px] font-mono text-xs font-medium tracking-[.5px] text-muted">
        <span className="flex items-center gap-2">
          <LevelBadge level="daily" /> comfortable, use regularly
        </span>
        <span className="flex items-center gap-2">
          <LevelBadge level="used" /> shipped with it in a project
        </span>
        <span>Also worked with: {stack.also}</span>
      </Reveal>
    </Section>
  );
}