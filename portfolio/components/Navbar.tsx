import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050914]/86 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-sm border border-cyan-300/40 bg-cyan-300/10 font-mono text-sm font-semibold text-cyan-100 group-hover:border-cyan-200">
            MW
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">Michał Węc</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-sm px-2 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white sm:px-3"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}