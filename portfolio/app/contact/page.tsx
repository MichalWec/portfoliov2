import SectionTitle from "@/components/SectionTitle";
import { contact } from "@/data/profile";

export default function ContactPage() {
  return (
    <section className="section-shell">
      <SectionTitle eyebrow="Contact" title={contact.heading} description={contact.intro} />
      <article className="technical-panel p-6 sm:p-8">
        <h2 className="text-2xl font-semibold text-white">Contact information</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-sm border border-white/10 bg-white/[0.03] p-5">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-cyan-200">Email</span>
            <a className="mt-3 inline-flex text-lg font-semibold text-white hover:text-cyan-200" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
          <div className="rounded-sm border border-white/10 bg-white/[0.03] p-5">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-cyan-200">Phone</span>
            <a
              className="mt-3 inline-flex text-lg font-semibold text-white hover:text-cyan-200"
              href={`tel:${contact.phone.replaceAll(" ", "")}`}
            >
              {contact.phone}
            </a>
          </div>
          <div className="rounded-sm border border-white/10 bg-white/[0.03] p-5">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-cyan-200">LinkedIn</span>
            <a
              className="mt-3 inline-flex text-lg font-semibold text-white hover:text-cyan-200"
              href={`https://${contact.linkedIn}`}
              target="_blank"
              rel="noreferrer"
            >
              {contact.linkedIn}
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}