import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Box from "../ui/Box";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import ImpactList from "../ui/ImpactList";
import TagList from "../ui/TagList";
import Screenshot from "../ui/Screenshot";
import { capstone as cap } from "../../data/portfolio";

const mono = "font-mono text-xs font-medium tracking-[.5px] text-muted";

export default function Capstone() {
  const info = [
    { label: "THE PROBLEM", text: cap.problem, tone: "bg-[#FFECE9]" },
    { label: "MY ROLE", text: cap.role, tone: "bg-[#EAF4FF]" },
  ];

  return (
    <Section id="capstone" alt>
      <SectionHeading no="03" label="Capstone project">
        The big <span className="shadow-[inset_0_-.3em_0_var(--color-peach)]">one.</span>
      </SectionHeading>

      <Box as="article" alt className="grid grid-cols-[1.05fr_.95fr] overflow-hidden max-[1100px]:grid-cols-1">
        <div className="flex flex-col justify-center gap-5 border-r-3 border-ink bg-lav p-6 max-[1100px]:border-r-0 max-[1100px]:border-b-3 max-[600px]:p-[18px]">
          <Screenshot tone="lav" label={cap.image.label} src={cap.image.src} alt={cap.image.alt} />

          <div className="flex flex-wrap gap-2.5">
            {cap.badges.map(({ icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-ink bg-card px-3 py-1.5 font-mono text-xs font-medium"
              >
                <Icon name={icon} />
                {text}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            {info.map(({ label, text, tone }) => (
              <div key={label} className={`rounded-[14px] border-2 border-ink px-4 py-3.5 ${tone}`}>
                <span className={`mb-1.5 block ${mono}`}>{label}</span>
                <p className="text-sm leading-[1.55]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-9 max-[600px]:px-[22px] max-[600px]:py-[26px]">
          <span className={mono}>{cap.label}</span>
          <h3 className="mt-2.5 mb-3.5 font-serif text-[length:clamp(30px,3vw,40px)] leading-[1.08]">{cap.name}</h3>
          <p className="leading-[1.7] text-muted">{cap.summary}</p>

          <div className="mt-6 mb-[22px]">
            <ImpactList items={cap.impact} itemClass="text-[15px]" />
          </div>

          <TagList items={cap.tags} itemClass="bg-bg" className="mb-[26px]" />

          <div className="flex flex-wrap gap-3">
            <Button href={cap.detailsHref}>Details →</Button>
            <span className="inline-flex items-center gap-2.5 rounded-[14px] border-2 border-dashed border-ink px-[18px] py-[13px] font-mono text-[13px] leading-[1.4] font-medium text-muted">
              <Icon name="lock" />
              {cap.privateNote}
            </span>
          </div>
        </div>
      </Box>
    </Section>
  );
}