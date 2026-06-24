import type { Project } from "@/data/profile";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="technical-panel group overflow-hidden">
      <div className="relative min-h-56 border-b border-white/10 bg-[linear-gradient(135deg,rgba(14,165,233,0.2),rgba(15,23,42,0.5)),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:auto,40px_40px,40px_40px] p-5">
        <div className="absolute inset-x-5 top-5 h-px bg-cyan-200/40" />
        <div className="absolute bottom-5 left-5 right-5 rounded-sm border border-cyan-200/20 bg-[#030712]/50 p-4 backdrop-blur">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-100">{project.visualLabel}</p>
          <div className="mt-4 h-16 rounded-sm border border-dashed border-cyan-200/25 bg-cyan-200/5" />
        </div>
      </div>
      <div className="p-6">
        <h2 className="text-2xl font-semibold text-white">{project.title}</h2>
        <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="badge">
              {tag}
            </span>
          ))}
        </div>
        <button className="mt-6 rounded-sm border border-white/14 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-cyan-200/60 hover:bg-cyan-300/10">
          View details
        </button>
      </div>
    </article>
  );
}