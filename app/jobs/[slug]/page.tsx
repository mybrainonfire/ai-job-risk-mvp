import jobs from '../../../../data/jobs.json';
import { notFound } from 'next/navigation';

type Job = {
  title: string;
  score: number;
  tier: string;
  top_exposed: string[];
  strengths: string[];
  next_steps: string[];
};

const allJobs = jobs as Record<string, Job>;

export default function JobPage({ params }: { params: { slug: string } }) {
  const job = allJobs[params.slug];
  if (!job) notFound();

  return (
    <main style={{ padding: '2rem', maxWidth: 800, fontFamily: 'system-ui, sans-serif' }}>
      <h1>{job.title}</h1>
      <h2>{job.score}/100 — {job.tier} exposure</h2>
      <h3>Most exposed tasks</h3>
      <ul>{job.top_exposed.map((t, i) => <li key={i}>{t}</li>)}</ul>
      <h3>Human strengths that remain</h3>
      <ul>{job.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
      <h3>Concrete next steps</h3>
      <ol>{job.next_steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
      <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#666' }}>
        Illustrative scores from public data approximations. Not a forecast of job loss.
      </p>
    </main>
  );
}

export function generateStaticParams() {
  return Object.keys(allJobs).map((slug) => ({ slug }));
}