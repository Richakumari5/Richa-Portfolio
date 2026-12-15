import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "../data/content";

const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  ...(profile.github ? [{ label: "GitHub", href: profile.github, Icon: Github }] : []),
  { label: "Email", href: profile.emailLink, Icon: Mail },
];

const skillsLoop = ["React.js", "Node.js", "TypeScript", "Express.js", "PostgreSQL", "REST APIs", "WebAuthn", "Socket.IO"];

const Hero = () => (
  <section id="top" className="relative overflow-hidden pb-20 pt-10 md:pb-28 md:pt-20">
    <div aria-hidden className="hero-glow absolute -left-32 top-0 h-80 w-80 rounded-full bg-lime/15 blur-3xl" />
    <div aria-hidden className="hero-glow absolute right-0 top-24 h-72 w-72 rounded-full bg-lime/10 blur-3xl" />
    <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
      <div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }} className="mb-5 flex flex-wrap items-center gap-2 text-sm">
          <span className="availability-pill inline-flex items-center gap-2 rounded-full border px-3.5 py-2"><span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_12px_#c6f36b]" /> Available Pan India</span>
          <span className="joiner-pill rounded-full border px-3.5 py-2">Immediate joiner</span>
          <span className="experience-pill rounded-full border px-3.5 py-2">1.5+ years experience</span>
          <span className="location-label inline-flex items-center rounded-full px-1 py-2">Hyderabad, India</span>
        </motion.div>
        <div className="role-label mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[.12em]"><span className="h-1.5 w-1.5 rounded-full bg-lime" /> MERN stack developer <span className="role-divider">/</span> React + Node</div>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .1 }} className="hero-title max-w-5xl font-display text-[clamp(3.5rem,6vw,6.5rem)] font-medium leading-[.94] tracking-[-.065em]">Building secure, scalable <span className="hero-accent">full-stack products.</span></motion.h1>
        <p className="mt-8 max-w-xl text-base leading-7 text-zinc-400 md:text-lg">I&apos;m Richa — a full-stack engineer turning complex workflows into secure, scalable and thoughtful web experiences.</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#projects" className="group inline-flex items-center gap-3 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-ink transition hover:scale-[1.02] hover:bg-white">Explore my work <ArrowDown size={17} className="transition-transform group-hover:translate-y-0.5" /></a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-lime hover:text-lime">Let&apos;s talk <ArrowUpRight size={17} /></a>
        </div>
        <div className="mt-12 flex items-center gap-5">{socials.map(({ label, href, Icon }) => <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-zinc-500 transition hover:text-lime"><Icon size={18} /></a>)}<span className="h-px w-16 bg-white/10" /><span className="text-xs text-zinc-500">Scroll to discover</span></div>
      </div>
      <motion.div initial={{ opacity: 0, scale: .96, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .7, delay: .15 }} className="floating-card relative mx-auto flex w-full max-w-sm flex-col items-center lg:ml-auto lg:-translate-y-8">
        <div aria-hidden className="image-backdrop absolute inset-5 rounded-full bg-lime/35 blur-[1px]" />
        <div className="hero-image-wrap relative aspect-square w-full max-w-[410px] overflow-hidden rounded-full border-[10px] border-white bg-white p-2 shadow-2xl shadow-lime/20"><div className="hero-image-shine" /><img src={profile.photo} alt={profile.name} className="relative h-full w-full rounded-full object-cover object-[center_13%] grayscale-[.08]" /></div>
      </motion.div>
    </div>
    <div className="skills-marquee relative mt-20 overflow-hidden border-y border-ink/10 py-5">
      <div className="skills-track flex w-max items-center gap-8">
        {[...skillsLoop, ...skillsLoop].map((item, index) => <span key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap font-display text-sm font-medium text-zinc-500"><span className="h-2 w-2 rounded-full bg-lime" />{item}</span>)}
      </div>
    </div>
  </section>
);

export default Hero;
