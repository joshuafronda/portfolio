import { education, profile, rightNow } from "@/lib/site-data";

export function About() {
  return (
    <section id="about">
      <h2>About</h2>
      {profile.bio.map((p) => (
        <p key={p}>{p}</p>
      ))}

      <h3>Right now</h3>
      <ul>
        {rightNow.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3>Education</h3>
      <ul>
        {education.map((e) => (
          <li key={e.title}>
            {e.title} — {e.period} — {e.note}
          </li>
        ))}
      </ul>
    </section>
  );
}
