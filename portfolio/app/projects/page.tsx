import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/SectionTitle";
import { projects } from "@/data/profile";

export default function ProjectsPage() {
  return (
    <section className="section-shell">
      <SectionTitle
        eyebrow="Portfolio"
        title="Engineering Projects"
        description="Selected technical work and project templates aligned with thermal analysis, nuclear engineering, superconducting systems, numerical modelling and CAD/CAE workflows. Visual areas are prepared for future diagrams, simulation screenshots or CAD images."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}