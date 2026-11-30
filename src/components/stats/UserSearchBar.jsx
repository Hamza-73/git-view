"use client";

import { useEffect, useState } from "react";
import { Search, X, ArrowRight, History } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const POPULAR_USERS = ["torvalds", "gaearon", "shadcn", "vercel", "facebook"];

export default function UserSearchBar({
  initialValue = "",
  placeholder = "Search a GitHub username…",
  showPopular = true,
}) {
  const [input, setInput] = useState(initialValue);
  const [recentSearches, setRecentSearches] = useState([]);
  const router = useRouter();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("git_view_recent_searches");
      if (stored) setRecentSearches(JSON.parse(stored));
    } catch (e) {
      // ignore malformed storage
    }
  }, []);

  const saveRecentSearch = (username) => {
    const clean = username.trim().toLowerCase();
    if (!clean) return;
    try {
      const updated = [clean, ...recentSearches.filter((s) => s !== clean)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem("git_view_recent_searches", JSON.stringify(updated));
    } catch (e) {
      // ignore storage failures
    }
  };

  const go = (username) => {
    const clean = username.trim();
    if (!clean) return;
    saveRecentSearch(clean);
    router.push(`/user/${encodeURIComponent(clean)}`);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    go(input);
  };

  return (
    <div className="mx-auto w-full max-w-xl">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={placeholder}
          aria-label="GitHub username"
          className="h-11 w-full rounded-md border border-input bg-background pl-10 pr-28 text-[13px] text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/20"
        />
        {input && (
          <button
            type="button"
            onClick={() => setInput("")}
            aria-label="Clear input"
            className="absolute right-[86px] rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="size-3.5" />
          </button>
        )}
        <Button
          type="submit"
          size="sm"
          className="absolute right-1.5 h-8 gap-1.5 px-3 text-[12px] font-medium"
        >
          Search
          <ArrowRight className="size-3.5" />
        </Button>
      </form>

      {showPopular && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[11px]">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Popular
          </span>
          {POPULAR_USERS.map((user) => (
            <button
              key={user}
              type="button"
              onClick={() => go(user)}
              className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              @{user}
            </button>
          ))}
        </div>
      )}

      {recentSearches.length > 0 && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-[11px]">
          <span className="mr-1 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <History className="size-3" /> Recent
          </span>
          {recentSearches.map((user) => (
            <button
              key={user}
              type="button"
              onClick={() => go(user)}
              className="rounded border border-transparent px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-border hover:text-foreground"
            >
              @{user}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
