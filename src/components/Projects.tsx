import { motion } from "framer-motion";
import { projects } from "../data/content";

// Reusable alternative project grid for future pages.
const Projects = () => (
  <section id="projects-grid" className="py-20">
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((project) => (
        <motion.article key={project.name} className="card" whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <p className="text-sm text-lime">{project.domain}</p>
          <h3 className="mt-1 font-display text-2xl font-semibold">{project.name}</h3>
          <ul className="mt-4 space-y-2 text-sm text-zinc-400">
            {project.contributions.slice(0, 3).map((contribution) => (
              <li key={contribution}>✦ {contribution}</li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((technology) => (
              <span key={technology} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
                {technology}
              </span>
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Projects;
