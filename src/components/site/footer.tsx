import { contactMethods, profile } from "@/lib/site-data";

export function Footer() {
  return (
    <footer id="contact">
      <h2>Let&apos;s talk</h2>
      <p>Have a project in mind, or just want to say hi? My inbox is open.</p>
      <p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>

      {contactMethods.map((method) => (
        <div key={method.title}>
          <h3>{method.title}</h3>
          <p>{method.description}</p>
          <a href={method.href}>{method.cta}</a>
        </div>
      ))}

      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p>
        <a href={profile.github}>GitHub</a>
        {" · "}
        <a href={profile.linkedin}>LinkedIn</a>
        {" · "}
        <a href={profile.twitter}>Twitter</a>
      </p>
    </footer>
  );
}
