import { stats } from "@/lib/site-data";

export function Stats() {
  return (
    <section>
      {stats.map((s) => (
        <p key={s.label}>
          {s.value}
          {s.suffix} — {s.label}
        </p>
      ))}
    </section>
  );
}
