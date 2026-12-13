import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import FeaturedProject from "../projects/FeaturedProject";
import ProjectCard from "../projects/ProjectCard";
import { projects } from "../../data/portfolio";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading no="04" label="Selected projects">
        Things I've <span className="shadow-[inset_0_-.3em_0_var(--color-peach)]">built.</span>
      </SectionHeading>

      <FeaturedProject />

      <div className="grid grid-cols-3 gap-7 max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1">
        {projects.map((p) => (
          <ProjectCard key={p.name} {...p} />
        ))}
      </div>
    </Section>
  );
}