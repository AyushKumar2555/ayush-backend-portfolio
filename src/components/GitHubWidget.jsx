import { useState, useEffect } from 'react';
import { StarIcon, CodeBracketIcon } from '@heroicons/react/24/outline';

const GITHUB_USER = 'AyushKumar2555';
const CHART_URL = `https://ghchart.rsshub.vercel.app/${GITHUB_USER}`;

const GitHubWidget = () => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchGitHub = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6&type=owner`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API error');

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        setProfile(userData);
        setRepos(reposData.slice(0, 4));
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHub();
  }, []);

  return (
    <div className="card-glass rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900/50">
        <div className="flex items-center gap-2">
          <CodeBracketIcon className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-xs text-zinc-400">github_activity</span>
        </div>
        <a
          href={`https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] text-emerald-400 hover:text-emerald-300"
        >
          @{GITHUB_USER}
        </a>
      </div>

      <div className="p-4">
        {loading && (
          <div className="space-y-3 animate-pulse">
            <div className="h-4 bg-zinc-800 rounded w-2/3" />
            <div className="h-20 bg-zinc-800 rounded" />
            <div className="h-12 bg-zinc-800 rounded" />
          </div>
        )}

        {error && (
          <div className="text-center py-6">
            <p className="font-mono text-xs text-zinc-500 mb-3">Could not load GitHub data</p>
            <a
              href={`https://github.com/${GITHUB_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-emerald-400 hover:underline"
            >
              View profile →
            </a>
          </div>
        )}

        {!loading && !error && profile && (
          <>
            <div className="flex gap-4 mb-4 font-mono text-xs">
              <div>
                <span className="text-white font-semibold">{profile.public_repos}</span>
                <span className="text-zinc-500 ml-1">repos</span>
              </div>
              <div>
                <span className="text-white font-semibold">{profile.followers}</span>
                <span className="text-zinc-500 ml-1">followers</span>
              </div>
            </div>

            <div className="mb-4 rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950/50 p-2">
              <p className="font-mono text-[10px] text-zinc-600 mb-2 uppercase tracking-wider">
                contribution graph
              </p>
              <img
                src={CHART_URL}
                alt="GitHub contribution chart"
                className="w-full h-auto rounded opacity-90 invert hue-rotate-180 brightness-90 contrast-90"
                loading="lazy"
              />
            </div>

            <p className="font-mono text-[10px] text-zinc-600 mb-2 uppercase tracking-wider">
              recent repos
            </p>
            <div className="space-y-2">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2 px-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60 hover:border-emerald-500/30 transition-colors group"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-emerald-400 group-hover:text-emerald-300 truncate">
                      {repo.name}
                    </p>
                    {repo.language && (
                      <p className="font-mono text-[10px] text-zinc-600">{repo.language}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-zinc-600 shrink-0 ml-2">
                    <StarIcon className="h-3 w-3" />
                    <span className="font-mono text-[10px]">{repo.stargazers_count}</span>
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GitHubWidget;
