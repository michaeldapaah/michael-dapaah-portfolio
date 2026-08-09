import { useEffect, useState } from 'react';
import { Github, Star, GitFork, ExternalLink, AlertCircle } from 'lucide-react';
import { socialLinks } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  fork: boolean;
}

export default function GitHubProjects() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${socialLinks.githubUsername}/repos?per_page=100&sort=updated`)
      .then((res) => {
        if (!res.ok) throw new Error('GitHub request failed');
        return res.json();
      })
      .then((data: Repo[]) => {
        if (cancelled) return;
        if (!Array.isArray(data)) throw new Error('Unexpected response');
        const filtered = data
          .filter((r) => !r.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6);
        setRepos(filtered);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="github" className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Building in Public"
          title="Selected repositories"
          subtitle={`GitHub: @${socialLinks.githubUsername}`}
        />

        <div className="mt-8 flex justify-end">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline flex items-center gap-2 text-sm font-medium text-accent-400"
          >
            <Github size={16} />
            View GitHub Profile
            <ExternalLink size={13} />
          </a>
        </div>

        {error ? (
          <div className="mt-10 flex items-center gap-3 rounded-2xl border p-6 text-sm text-ink-300" style={{ borderColor: 'var(--border)' }}>
            <AlertCircle size={18} className="shrink-0 text-signal-400" />
            Repositories could not be loaded right now. You can view them directly on GitHub.
          </div>
        ) : repos === null ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card h-48 animate-pulse" style={{ opacity: 0.4 }} />
            ))}
          </div>
        ) : repos.length === 0 ? (
          <div className="mt-10 rounded-2xl border p-6 text-sm text-ink-300" style={{ borderColor: 'var(--border)' }}>
            No public repositories to display yet.
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <article key={repo.id} className="card card-hover group flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base font-semibold transition-colors group-hover:text-accent-400">
                    {repo.name}
                  </h3>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-ink-400 transition-colors hover:text-accent-400"
                    aria-label={`Open ${repo.name} on GitHub`}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-300">
                  {repo.description ?? 'No description provided.'}
                </p>

                <div className="mt-5 flex items-center gap-4 border-t pt-4 text-xs text-ink-400" style={{ borderColor: 'var(--border)' }}>
                  {repo.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-accent-400" />
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Star size={12} />
                    {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={12} />
                    {repo.forks_count}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
