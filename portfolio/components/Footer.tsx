export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040812]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>© Michał Węc. Mechanical & Thermal Engineering Portfolio.</p>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">Built with Next.js</p>
      </div>
    </footer>
  );
}