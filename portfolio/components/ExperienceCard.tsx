import type { Experience } from "@/data/profile";

type ExperienceCardProps = {
  item: Experience;
};

export default function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <article className="technical-panel p-6 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200">{item.period}</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">{item.role}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{item.organization}</p>
        </div>
      </div>
      <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-300">
        {item.responsibilities.map((responsibility) => (
          <li key={responsibility} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
            <span>{responsibility}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}