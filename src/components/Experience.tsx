import { motion } from "framer-motion";
import { experiences } from "../data/content";

const Experience = () => (
  <section id="experience" className="section-space">
    <div className="mb-10"><p className="section-kicker">The journey / 03</p><h2 className="heading mb-0 mt-2">Experience that ships.</h2></div>
    <ol className="relative space-y-5 before:absolute before:bottom-8 before:left-3 before:top-8 before:w-px before:bg-lime/30">
      {experiences.map((job) => (
        <motion.li
          key={job.company}
          className="card relative ml-7 grid gap-4 md:grid-cols-[1fr_2fr] md:gap-10 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="absolute -left-[2.05rem] top-8 h-3 w-3 rounded-full border-4 border-ink bg-lime" />
          <div>
            <p className="text-sm text-lime">{job.period}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">{job.company}</h3>
            <p className="text-sm text-zinc-500">{job.title}</p>
          </div>
          <div>
            <p className="font-medium">{job.summary}</p>
            <ul className="mt-3 space-y-2">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-zinc-400">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </motion.li>
      ))}
    </ol>
  </section>
);

export default Experience;
