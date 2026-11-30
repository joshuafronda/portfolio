import { achievements } from "@/lib/site-data";

export function Achievements() {
  return (
    <section>
      <h2>Recognition</h2>
      <p>Competitions & national recognition.</p>

      {achievements.map((item) => (
        <div key={item.title}>
          <p>
            {item.kicker} — {item.badge}
          </p>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <p>
            {item.stats
              .map((stat) => `${stat.label}: ${stat.value}`)
              .join(" · ")}
          </p>
        </div>
      ))}
    </section>
  );
}
