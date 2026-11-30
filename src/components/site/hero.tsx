import { profile, rotatingWords } from "@/lib/site-data";

export function Hero() {
  return (
    <section id="top">
      {profile.available && <p>Open to Opportunities</p>}

      <p>Hi, I&apos;m</p>
      <h1>{profile.name}</h1>
      <p>{rotatingWords.join(" / ")}</p>
      <p>{profile.tagline}</p>
      <p>{profile.location}</p>

      <p>
        <a href="#work">View my work</a>
        {" · "}
        <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
          Resume
        </a>
      </p>

      <p>
        <a href={profile.github}>GitHub</a>
        {" · "}
        <a href={profile.linkedin}>LinkedIn</a>
        {" · "}
        <a href={`mailto:${profile.email}`}>Email</a>
      </p>
    </section>
  );
}
