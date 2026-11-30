"use client";

import { AlertCircle, ArrowUpRight, Calendar, GitFork, Globe, Lock, Star } from "lucide-react";

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#8b949e",
  "C#": "#178600",
  Go: "#00add8",
  Rust: "#dea584",
  PHP: "#4f5d95",
  Ruby: "#701516",
  Shell: "#89e051",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Dart: "#00b4ab",
  Kotlin: "#a97bff",
  Swift: "#f05138",
  SCSS: "#c6538c",
  Lua: "#000080",
  "Jupyter Notebook": "#da5b0b",
};

export default function RepoCard({ repo }) {
  const formattedDate = repo.updated_at
    ? new Date(repo.updated_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  const languageColor = LANGUAGE_COLORS[repo.language] || "#8b949e";

  return (
    <article className="group flex flex-col justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:border-foreground/20">
      <div>
        <div className="flex items-start justify-between gap-3">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-1.5 text-[13px] font-medium text-foreground"
          >
            <span className="truncate">{repo.name}</span>
            <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <span className="flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {repo.private ? (
              <>
                <Lock className="size-3" strokeWidth={1.75} /> private
              </>
            ) : (
              <>
                <Globe className="size-3" strokeWidth={1.75} /> public
              </>
            )}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 min-h-[2.25rem] text-[12px] leading-relaxed text-muted-foreground">
          {repo.description || (
            <span className="italic text-muted-foreground/60">No description</span>
          )}
        </p>

        {repo.topics && repo.topics.length > 0 && (
          <p className="mt-2 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[10px] text-muted-foreground/80">
            {repo.topics.slice(0, 4).map((topic) => (
              <span key={topic}>#{topic}</span>
            ))}
            {repo.topics.length > 4 && (
              <span className="text-muted-foreground/50">+{repo.topics.length - 4}</span>
            )}
          </p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5 text-[11px] text-muted-foreground">
        <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums">
          {repo.language && (
            <span className="flex items-center gap-1.5">
              <span
                className="size-2 rounded-full border border-black/20 dark:border-white/20"
                style={{ backgroundColor: languageColor }}
              />
              <span className="font-sans text-[11px] text-muted-foreground">{repo.language}</span>
            </span>
          )}

          <span className="flex items-center gap-1" title="Stars">
            <Star className="size-3" strokeWidth={1.75} />
            {repo.stargazers_count}
          </span>

          <span className="flex items-center gap-1" title="Forks">
            <GitFork className="size-3" strokeWidth={1.75} />
            {repo.forks_count}
          </span>

          {repo.open_issues_count > 0 && (
            <span className="flex items-center gap-1" title="Open issues">
              <AlertCircle className="size-3" strokeWidth={1.75} />
              {repo.open_issues_count}
            </span>
          )}
        </div>

        {formattedDate && (
          <span className="flex items-center gap-1 font-mono text-[10px]" title="Last updated">
            <Calendar className="size-3" strokeWidth={1.75} />
            {formattedDate}
          </span>
        )}
      </div>
    </article>
  );
}
