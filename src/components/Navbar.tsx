import { Download } from "lucide-react";
import { profile } from "../data/content";

const links = [
  ["Work", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
];

const Navbar = () => (
  <header className="sticky top-3 z-50 mx-auto mb-6 mt-3 max-w-3xl px-4">
    <nav className="flex items-center justify-between gap-3 rounded-full border border-white/10 bg-panel/80 py-2 pl-5 pr-2 backdrop-blur">
      <a href="#top" className="font-display text-lg font-bold">
        {profile.firstName}
        <span className="text-lime">.</span>
      </a>
      <ul className="hidden gap-7 text-sm text-zinc-400 sm:flex">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} className="transition-colors hover:text-white">{label}</a>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        {profile.resumeUrl && (
          <a href={profile.resumeUrl} download className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm">
            Resume <Download size={14} />
          </a>
        )}
        <a href="#contact" className="rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110">
          Hire me
        </a>
      </div>
    </nav>
  </header>
);

export default Navbar;
