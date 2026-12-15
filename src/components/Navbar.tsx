import { Download } from "lucide-react";
import { profile } from "../data/content";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["Work", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const Navbar = () => (
  <header className="sticky top-3 z-50 mx-auto mb-2 mt-3 max-w-7xl px-4 sm:px-6">
    <nav className="site-nav flex items-center justify-between gap-3 rounded-full border py-2 pl-5 pr-2 shadow-lg backdrop-blur-xl">
      <a href="#top" className="site-logo font-display text-xl font-bold tracking-tight">
        {profile.firstName}
        <span className="text-lime">.</span>
      </a>
      <ul className="hidden gap-8 text-sm sm:flex">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} className="site-nav-link transition-colors">{label}</a>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <ThemeToggle />
        {profile.resumeUrl && (
          <a href={profile.resumeUrl} download className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm">
            Resume <Download size={14} />
          </a>
        )}
        <a href="#contact" className="rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-white">
          Hire me
        </a>
      </div>
    </nav>
  </header>
);

export default Navbar;
