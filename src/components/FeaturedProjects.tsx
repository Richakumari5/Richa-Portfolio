import { motion } from "framer-motion";
import { useState } from "react";
import { projects } from "../data/content";
import DashboardPreview from "./DashboardPreview";

const FeaturedProjects = () => {
  const [active, setActive] = useState(0);
  const [view, setView] = useState(0);
  const project = projects[active];

  const selectProject = (index: number) => {
    setActive(index);
    setView(0);
  };

  return (
    <section id="projects" className="section-space">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div><p className="section-kicker">Selected work / 02</p><h2 className="heading mb-0 mt-2">Products with purpose.</h2></div>
        <p className="max-w-xs text-sm leading-6 text-zinc-500">Real-world platforms built around secure authentication, useful data and reliable workflows.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[15rem_1fr]">
        <ul className="flex min-w-0 gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {projects.map((p, i) => (
            <li key={p.name} className="shrink-0">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => selectProject(i)}
                className={`project-nav w-full rounded-2xl border px-4 py-3 text-left transition ${
                  i === active ? "border-lime bg-lime text-ink" : "border-white/10 bg-panel hover:border-white/30"
                }`}
              >
                <span className="block font-display font-semibold">{p.name}</span>
                <span className={`hidden text-xs lg:block ${i === active ? "text-ink/70" : "text-zinc-500"}`}>
                  {p.domain}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <motion.article
          key={project.name}
          className="project-feature card grid min-w-0 content-start gap-8 md:p-8 xl:grid-cols-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <p className="text-sm text-lime">{project.domain}</p>
            <h3 className="mt-1 font-display text-3xl font-semibold">{project.name}</h3>
            <p className="mb-3 mt-6 text-xs uppercase tracking-widest text-zinc-500">What I did</p>
            <ul className="space-y-3">
              {project.contributions.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-zinc-300">
                  <span className="text-lime">✦</span>
                  {item}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              {project.views.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={i === view}
                  onClick={() => setView(i)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                    i === view ? "bg-white text-ink" : "bg-white/5 text-zinc-400 hover:text-white"
                  }`}
                >
                  {name} view
                </button>
              ))}
            </div>
            <DashboardPreview project={project} view={project.views[view]} />
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default FeaturedProjects;
