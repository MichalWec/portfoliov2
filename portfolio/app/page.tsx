import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import SectionTitle from "@/components/SectionTitle";
import SkillCard from "@/components/SkillCard";
import { education, experiences, profile, skills } from "@/data/profile";

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[image:linear-gradient(115deg,rgba(4,10,24,0.88),rgba(7,17,38,0.72),rgba(9,14,24,0.94)),url('/background.png')] bg-cover bg-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(17,140,255,0.28),transparent_34%),radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.12),transparent_24%),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:auto,auto,80px_80px,80px_80px]" />
        <div className="mx-auto flex min-h-[86vh] w-full max-w-7xl flex-col justify-center px-6 py-28 sm:px-8 lg:px-10">
          <div className="max-w-5xl">
            <p className="mb-5 inline-flex rounded-sm border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.22em] text-cyan-100">
              Mechanical and thermal engineering portfolio
            </p>
            <h1 className="text-balance text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-6 max-w-4xl text-xl font-medium leading-8 text-cyan-100 sm:text-2xl">
              {profile.title}
            </p>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
              {profile.heroTagline}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link className="button-primary" href="/projects">
                View Projects
              </Link>
              <Link className="button-secondary" href="/contact">
                Contact Me
              </Link>
            </div>
          </div>
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {profile.heroMetrics.map((metric) => (
              <div key={metric.label} className="technical-panel p-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/80">{metric.label}</p>
                <p className="mt-3 text-2xl font-semibold text-white">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <SectionTitle eyebrow="Profile" title="About Me" />
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="technical-panel p-6">
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-cyan-200">Current focus</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {profile.focusAreas.map((item) => (
                <span key={item} className="badge">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="technical-panel p-7 sm:p-8">
            <p className="text-lg leading-8 text-slate-200">{profile.about}</p>
          </div>
        </div>
      </section>

      <section className="section-shell border-t border-white/10">
        <SectionTitle eyebrow="Work" title="Engineering Experience" />
        <div className="grid gap-5 lg:grid-cols-2">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.role} item={experience} />
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-white/10">
        <SectionTitle eyebrow="Academic path" title="Education" />
        <div className="grid gap-5 lg:grid-cols-2">
          {education.map((item) => (
            <article key={item.degree} className="technical-panel p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200">{item.period}</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{item.institution}</h3>
              <p className="mt-2 text-base font-medium text-slate-200">{item.degree}</p>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-300">
                {item.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-white/10">
        <SectionTitle eyebrow="Capabilities" title="Skills" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.group} skill={skill} />
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-white/10">
        <div className="technical-panel flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-200">Selected work</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Explore selected engineering projects</h2>
          </div>
          <Link className="button-primary" href="/projects">
            View Projects
          </Link>
        </div>
      </section>
    </>
  );
}