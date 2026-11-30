import { featuredProjects, moreProjects } from "@/lib/site-data";

export function Projects() {
  return (
    <section id="work">
      <h2>Selected Work</h2>

      {featuredProjects.map((project) => (
        <div key={project.title}>
          <p>{project.tag}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p>{project.tags.join(", ")}</p>
        </div>
      ))}

      <h3>More Work</h3>
      {moreProjects.map((project) => (
        <div key={project.title}>
          <h4>{project.title}</h4>
          <p>{project.description}</p>
          <p>{project.tags.join(", ")}</p>
        </div>
      ))}
    </section>
  );
}
