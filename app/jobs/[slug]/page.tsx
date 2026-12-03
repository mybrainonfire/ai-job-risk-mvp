import jobs from '../../../data/jobs.json';
import { notFound } from 'next/navigation';

export default function JobPage({ params }: { params: { slug: string } }) {
  const allJobs = jobs as Record<string, any>;
  const job = allJobs[params.slug];
  if (!job) return notFound();

  return (
    <main style={{ padding: '2rem', maxWidth: 800, fontFamily: 'system-ui' }}>
      <h1>{job.title}</h1>
      <h2>{job.score}/100 — {job.tier} exposure</h2>
      <p><strong>Most exposed tasks:</strong></p>
      <ul>{job.top_exposed.map((t: string, i: number) => <li key={i}>{t}</li>)}</ul>
      <p><strong>Human strengths that remain:</strong></p>
      <ul>{job.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}</ul>
      <p><strong>Concrete next steps:</strong></p>
      <ol>{job.next_steps.map((s: string, i: number) => <li key={i}>{s}</li>)}</ol>
      <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#666' }}>
        Illustrative scores from public data approximations. Not a forecast of job loss.
      </p>
    </main>
  );
}

export function generateStaticParams() {
  return Object.keys(jobs as Record<string, any>).map(slug => ({ slug }));
}