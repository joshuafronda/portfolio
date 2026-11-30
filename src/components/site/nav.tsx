import { navLinks, profile } from "@/lib/site-data";

export function SiteNav() {
  return (
    <header>
      <a href="#top">{profile.name}</a>
      <nav>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.name}
          </a>
        ))}
      </nav>
    </header>
  );
}
