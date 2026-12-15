import { skills } from "../data/content";

const Skills = () => (
  <section id="skills" className="section-space">
    <div className="mb-10"><p className="section-kicker">Tools I use / 04</p><h2 className="heading mb-0 mt-2">A stack built for scale.</h2></div>
    <div className="grid gap-4 md:grid-cols-2">
      {skills.map(({ category, items }) => (
        <div key={category} className="card skill-card">
          <h3 className="mb-4 font-display text-lg font-semibold">{category}</h3>
          <ul className="flex flex-wrap gap-2">
            {items.map((item) => (
              <li key={item} className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-zinc-300">{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
