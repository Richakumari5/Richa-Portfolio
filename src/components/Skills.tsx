import { skills } from "../data/content";

const Skills = () => (
  <section id="skills" className="pt-24">
    <h2 className="heading">Skills</h2>
    <div className="grid gap-4 md:grid-cols-2">
      {skills.map(({ category, items }) => (
        <div key={category} className="card">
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
