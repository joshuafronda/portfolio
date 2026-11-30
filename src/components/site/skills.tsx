import { skillGroups } from "@/lib/site-data";

export function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <p>What I build with.</p>

      {skillGroups.map((group) => (
        <div key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
