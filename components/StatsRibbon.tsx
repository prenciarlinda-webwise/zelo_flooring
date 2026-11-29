import { SITE } from '@/lib/areas';

// Static proof band under the homepage hero. Rendered once in server HTML (no marquee
// cloning). Years in San Diego is computed from the founding year so it never goes stale.
export default function StatsRibbon() {
  const yearsInSanDiego = new Date().getFullYear() - SITE.yearEstablished;
  const stats = [
    { value: `${SITE.projectsCompleted}+`, label: 'Successful Projects' },
    { value: `${SITE.ownerExperienceYears}`, label: 'Years of Experience' },
    { value: `${yearsInSanDiego}`, label: 'Years Based in San Diego' },
  ];
  return (
    <section className="stats-ribbon" aria-label="Zelo Flooring by the numbers">
      <ul className="container stats-ribbon-list">
        {stats.map((s) => (
          <li key={s.label} className="stats-ribbon-item">
            <strong className="stats-ribbon-value">{s.value}</strong>
            <span className="stats-ribbon-label">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
