import Link from 'next/link';
import jobs from '../data/jobs.json';

export default function Home() {
  const entries = Object.entries(jobs as Record<string, any>);
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>AI Job Risk 2.0</h1>
      <p>Task-level exposure + concrete next steps. Not a prediction of job loss.</p>
      <ul>
        {entries.map(([slug, job]) => (
          <li key={slug}>
            <Link href={`/jobs/${slug}`}>{job.title} — {job.score}/100 ({job.tier})</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}