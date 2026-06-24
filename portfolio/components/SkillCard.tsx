import type { SkillGroup } from "@/data/profile";

type SkillCardProps = {
  skill: SkillGroup;
};

export default function SkillCard({ skill }: SkillCardProps) {
  return (
    <article className="technical-panel p-6">
      <h3 className="text-xl font-semibold text-white">{skill.group}</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span key={item} className="badge">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}