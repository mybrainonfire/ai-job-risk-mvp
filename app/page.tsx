import Link from 'next/link';
import jobs from '../data/jobs.json';

export default function Home() {
  const entries = Object.entries(jobs);
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>AI Job Risk 2.0</h1>
      <p>Task-level exposure + concrete next steps. Not a prediction of job loss.</p>
      <ul>
        {entries.map(([slug, job]) => (
          <li key={slug} style={{ margin: '0.5rem 0' }}>
            <Link href={`/jobs/${slug}`}>{(job as any).title} — {(job as any).score}/100 ({(job as any).tier})</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}