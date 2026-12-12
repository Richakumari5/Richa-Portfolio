import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { learning, profile, yearsOfExperience } from "../data/content";

const stack = ["React", "React Native", "TypeScript", "Redux", "GraphQL", "REST APIs", "WebSockets", "Tailwind", "Tamagui", "Playwright"];

const Tile = ({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => (
  <motion.div
    className={`card ${className}`}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

const Hero = () => (
  <section id="top" className="grid gap-4 md:grid-cols-4">
    <Tile className="relative overflow-hidden md:col-span-3 md:row-span-2 md:p-10">
      <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-iris/30 blur-3xl" />
      <div className="relative flex h-full flex-col justify-between gap-8">
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute h-full w-full animate-ping rounded-full bg-lime opacity-70" />
            <span className="relative h-2 w-2 rounded-full bg-lime" />
          </span>
          React · React Native · growing into full stack
        </p>
        <div>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Complex data in. <span className="text-lime">Clear screens</span> out.
          </h1>
          <p className="mt-5 max-w-xl text-zinc-400">
            React and React Native developer building web and mobile products, now growing into
            full stack.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-lime">
            View my work <ArrowDown size={16} />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold transition hover:border-white">
            Get in touch <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </Tile>

    <Tile className="relative min-h-72 overflow-hidden !p-0 md:row-span-2" delay={0.08}>
      <img
        src={profile.photo}
        alt={profile.name}
        className="absolute inset-0 h-full w-full origin-[48%_34%] scale-125 object-cover"
      />
      <p className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs backdrop-blur">
        <MapPin size={13} className="text-lime" /> {profile.location}
      </p>
    </Tile>

    <Tile delay={0.14}>
      <p className="font-display text-5xl font-semibold">{yearsOfExperience}+</p>
      <p className="mt-2 text-sm text-zinc-400">Years building software</p>
    </Tile>
    <Tile className="!border-transparent !bg-lime text-ink" delay={0.18}>
      <p className="font-display text-5xl font-semibold">30%</p>
      <p className="mt-2 text-sm font-medium">Faster development with reusable components</p>
    </Tile>
    <Tile className="!border-transparent !bg-iris text-ink" delay={0.22}>
      <p className="text-sm font-medium">Currently learning</p>
      <p className="mt-2 font-display text-2xl font-semibold leading-tight">{learning.join(" & ")}</p>
    </Tile>
    <Tile className="flex items-center justify-around" delay={0.26}>
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="rounded-full border border-white/10 p-3 transition hover:-translate-y-1 hover:border-lime hover:text-lime"
        >
          <Icon size={20} />
        </a>
      ))}
    </Tile>

    <Tile className="overflow-hidden !px-0 !py-4 md:col-span-4" delay={0.3}>
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex">
            {stack.map((item) => (
              <li key={item} className="flex items-center gap-8 pr-8 font-display text-lg text-zinc-300">
                {item} <span className="text-lime">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </Tile>
  </section>
);

export default Hero;
