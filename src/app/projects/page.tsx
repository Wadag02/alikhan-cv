import { getProjects } from "@/content/projects";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Subnav } from "@/components/Subnav";
export const metadata = {
  title: "Selected projects",
  alternates: { canonical: "/projects" },
};
export default function Projects() {
  return (
    <main id="main-content" className="subpage">
      <div className="wrap">
        <Subnav />
        <span className="eyebrow">INTO THE DEPTHS</span>
        <h1>Selected projects</h1>
        <p className="subpage-intro">
          Experiments, team projects and things learned along the way.
        </p>
        <ProjectGrid projects={getProjects()} />
      </div>
    </main>
  );
}
