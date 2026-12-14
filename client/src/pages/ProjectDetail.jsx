import { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import DetailNav from "../components/layout/DetailNav";
import DetailHero from "../components/project-detail/DetailHero";
import ProjectBand from "../components/project-detail/ProjectBand";
import DetailFooter from "../components/project-detail/DetailFooter";
import TagList from "../components/ui/TagList";
import BackButton from "../components/ui/BackButton";
import { getProject } from "../data/portfolio";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const name = project?.name;

  useEffect(() => {
    if (!name) return;
    const prev = document.title;
    document.title = `${name} | Dean Paolo Bautista`;
    return () => { document.title = prev; };
  }, [name]);

  if (!project) return <Navigate to="/" replace />;

  return (
    <>
      <div className="mx-auto max-w-[1080px] px-(--pad)">
        <DetailNav />
            <BackButton hash={slug === "bulsu-space" ? "#capstone" : "#projects"} />
        <DetailHero project={project} />
      </div>

      <main>
        <ProjectBand images={project.images.slice(1)} highlights={project.highlights} />

        <div className="mx-auto max-w-[1080px] px-(--pad)">
          <div className="flex flex-wrap items-center gap-2.5 pt-10 pb-16">
            <span className="mr-1.5 font-mono text-xs font-medium tracking-[.5px] text-muted">Built with</span>
            <TagList items={project.tags} />
          </div>
        </div>
      </main>

      <DetailFooter />
    </>
  );
}