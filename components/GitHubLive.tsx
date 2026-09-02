import React, { useEffect, useState } from 'react';

interface RepoData {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  homepage: string | null;
}

export const GitHubLive: React.FC = () => {
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/mohamedeyaf820/repos?per_page=8&type=owner&sort=updated')
      .then(res => res.json())
      .then(data => {
        const publicRepos = (data || []).filter((r: any) => !r.private);
        setRepos(publicRepos.slice(0, 6));
      })
      .catch(() => setRepos([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="glass rounded-[2.5rem] border-white/5 overflow-hidden shadow-2xl bg-slate-900/40">
      <div className="px-8 pt-8 pb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.42-1.305.76-1.605-2.665-.305-5.466-1.334-5.466-5.93 0-1.31.47-2.382 1.236-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.654 1.653.243 2.874.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.81 1.102.81 2.222v3.293c0 .32.216.694.825.577C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
          </div>
          <div>
            <h4 className="font-black text-white tracking-tight">GitHub — En temps réel</h4>
            <p className="text-[10px] text-slate-400 font-medium">Repos publics · Langages · Activité récente</p>
          </div>
        </div>
      </div>
      <div className="px-4 pb-4 space-y-2">
        {loading ? (
          [1,2,3,4].map(i => (
            <div key={i} className="h-16 rounded-xl bg-white/5 animate-pulse border border-white/5 mx-4 mb-2" />
          ))
        ) : repos.length === 0 ? (
          <div className="text-xs text-slate-400 px-4">Aucun repo public disponible.</div>
        ) : (
          repos.map(repo => (
            <a key={repo.name} href={repo.html_url} target="_blank" rel="noopener noreferrer" className="block mx-4 mb-2 p-4 rounded-xl glass hover:bg-white/5 hover:border-blue-500/30 transition-all border border-transparent group">
              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <h5 className="font-bold text-sm text-white truncate group-hover:text-blue-400 transition-colors">{repo.name}</h5>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">{repo.description || 'Aucune description.'}</p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 whitespace-nowrap">{repo.language || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-4 mt-3 text-[10px] text-slate-500 font-medium">
                <span>⭐ {repo.stargazers_count}</span>
                <span>● {repo.language || '-'}</span>
              </div>
            </a>
          ))
        )}
      </div>
      <div className="px-4 pb-4 pt-1 border-t border-white/5">
        <a href="https://github.com/mohamedeyaf820" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 text-[11px] font-bold text-blue-400 hover:text-blue-300 transition-colors">
          Voir tous les repos sur GitHub <span>→</span>
        </a>
      </div>
    </div>
  );
};
