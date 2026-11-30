import { experience } from "@/lib/site-data";

export function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <p>Professional journey & skills.</p>

      {experience.map((job) => (
        <div key={job.role + job.org}>
          <p>{job.period}</p>
          <h3>{job.role}</h3>
          <p>{job.org}</p>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
