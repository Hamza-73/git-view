"use client";

import React from "react";
import { Star, GitFork, AlertCircle, ExternalLink, Lock, Globe, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const LANGUAGE_COLORS = {
  JavaScript: "bg-yellow-400 text-black",
  TypeScript: "bg-blue-500 text-white",
  Python: "bg-green-500 text-white",
  HTML: "bg-orange-500 text-white",
  CSS: "bg-purple-500 text-white",
  Java: "bg-red-500 text-white",
  "C++": "bg-pink-500 text-white",
  C: "bg-gray-400 text-black",
  "C#": "bg-green-600 text-white",
  Go: "bg-cyan-500 text-white",
  Rust: "bg-amber-600 text-white",
  PHP: "bg-indigo-400 text-white",
  Ruby: "bg-red-600 text-white",
  Shell: "bg-emerald-500 text-white",
  Vue: "bg-emerald-400 text-black",
  Svelte: "bg-orange-600 text-white",
};

export default function RepoCard({ repo }) {
  const formattedDate = repo.updated_at
    ? new Date(repo.updated_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  const langStyle =
    LANGUAGE_COLORS[repo.language] || "bg-purple-600 text-white";

  return (
    <div className="group relative bg-gray-900/60 backdrop-blur-md border border-gray-800 hover:border-purple-500/50 rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-purple-950/30 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors truncate flex items-center gap-1.5"
            >
              {repo.name}
              <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity inline-block shrink-0" />
            </a>
            {repo.private ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Lock className="w-3 h-3" /> Private
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Globe className="w-3 h-3" /> Public
              </span>
            )}
          </div>
        </div>

        <p className="text-sm text-gray-400 mb-4 line-clamp-2 min-h-[2.5rem]">
          {repo.description || <span className="italic text-gray-600">No description provided</span>}
        </p>

        {repo.topics && repo.topics.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {repo.topics.slice(0, 4).map((topic) => (
              <Badge
                key={topic}
                variant="secondary"
                className="bg-purple-950/50 text-purple-300 border border-purple-800/40 text-[11px] px-2 py-0"
              >
                #{topic}
              </Badge>
            ))}
            {repo.topics.length > 4 && (
              <span className="text-xs text-gray-500 self-center">
                +{repo.topics.length - 4} more
              </span>
            )}
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-gray-800/70 flex items-center justify-between text-xs text-gray-400 gap-2 flex-wrap">
        <div className="flex items-center gap-4">
          {repo.language && (
            <span className="flex items-center gap-1.5 font-medium">
              <span className={`w-2.5 h-2.5 rounded-full inline-block ${langStyle}`} />
              {repo.language}
            </span>
          )}

          <span className="flex items-center gap-1 hover:text-yellow-400 transition-colors" title="Stars">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500/20" />
            {repo.stargazers_count}
          </span>

          <span className="flex items-center gap-1 hover:text-blue-400 transition-colors" title="Forks">
            <GitFork className="w-3.5 h-3.5 text-blue-400" />
            {repo.forks_count}
          </span>

          {repo.open_issues_count > 0 && (
            <span className="flex items-center gap-1 hover:text-amber-400 transition-colors" title="Open Issues">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
              {repo.open_issues_count}
            </span>
          )}
        </div>

        {formattedDate && (
          <span className="flex items-center gap-1 text-gray-500 text-[11px]" title="Last Updated">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
        )}
      </div>
    </div>
  );
}
