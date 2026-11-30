"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowUpDown,
  ArrowUpRight,
  BookOpen,
  Building,
  Calendar,
  Code2,
  Filter,
  GitFork,
  Github,
  Link as LinkIcon,
  MapPin,
  Search,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import RepoCard from "./RepoCard";

const BAR_SHADES = [
  "bg-primary",
  "bg-primary/75",
  "bg-primary/55",
  "bg-primary/40",
  "bg-primary/25",
  "bg-muted-foreground/30",
];

function compact(value) {
  if (value === null || value === undefined) return "N/A";
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export default function UserProfileStats({
  username,
  isOwnProfile = false,
  accessToken = null,
}) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLang, setSelectedLang] = useState("ALL");
  const [sortBy, setSortBy] = useState("stars");

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};

        const profileUrl =
          isOwnProfile && accessToken
            ? "https://api.github.com/user"
            : `https://api.github.com/users/${encodeURIComponent(username)}`;

        const profileRes = await fetch(profileUrl, { headers });
        if (!profileRes.ok) {
          if (profileRes.status === 404) {
            throw new Error(`GitHub user "${username}" was not found.`);
          }
          if (profileRes.status === 403) {
            throw new Error(
              "GitHub API rate limit exceeded. Sign in or try again later."
            );
          }
          throw new Error(`Failed to load profile (${profileRes.status}).`);
        }
        const profileData = await profileRes.json();

        const fetchRepos = async (url, acc = []) => {
          const res = await fetch(url, { headers });
          if (!res.ok) return acc;
          const data = await res.json();
          if (!Array.isArray(data)) return acc;
          const all = acc.concat(data);
          const link = res.headers.get("Link");
          const nextMatch = link?.match(/<([^>]+)>;\s*rel="next"/);
          if (nextMatch && all.length < 500) {
            return fetchRepos(nextMatch[1], all);
          }
          return all;
        };

        const targetUser = profileData.login;
        const reposUrl =
          isOwnProfile && accessToken
            ? "https://api.github.com/user/repos?per_page=100&sort=updated"
            : `https://api.github.com/users/${encodeURIComponent(targetUser)}/repos?per_page=100&sort=updated`;

        const reposData = await fetchRepos(reposUrl);

        let eventsData = [];
        try {
          const eventsRes = await fetch(
            `https://api.github.com/users/${encodeURIComponent(targetUser)}/events?per_page=10`,
            { headers }
          );
          if (eventsRes.ok) {
            eventsData = await eventsRes.json();
          }
        } catch (e) {
          // activity is optional
        }

        if (isMounted) {
          setProfile(profileData);
          setRepos(reposData);
          setEvents(Array.isArray(eventsData) ? eventsData : []);
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (username || (isOwnProfile && accessToken)) {
      fetchData();
    }

    return () => {
      isMounted = false;
    };
  }, [username, isOwnProfile, accessToken]);

  const stats = useMemo(() => {
    if (!repos.length) return { totalStars: 0, totalForks: 0, languages: {} };
    let totalStars = 0;
    let totalForks = 0;
    const languages = {};

    repos.forEach((repo) => {
      totalStars += repo.stargazers_count || 0;
      totalForks += repo.forks_count || 0;
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1;
      }
    });

    return { totalStars, totalForks, languages };
  }, [repos]);

  const topLanguages = useMemo(() => {
    const entries = Object.entries(stats.languages);
    entries.sort((a, b) => b[1] - a[1]);
    const totalReposWithLang = entries.reduce((acc, curr) => acc + curr[1], 0);
    return entries.map(([lang, count]) => ({
      lang,
      count,
      percent: totalReposWithLang ? Math.round((count / totalReposWithLang) * 100) : 0,
    }));
  }, [stats.languages]);

  const filteredRepos = useMemo(() => {
    return repos
      .filter((repo) => {
        const matchesSearch =
          repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (repo.description &&
            repo.description.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesLang = selectedLang === "ALL" || repo.language === selectedLang;
        return matchesSearch && matchesLang;
      })
      .sort((a, b) => {
        if (sortBy === "stars") return (b.stargazers_count || 0) - (a.stargazers_count || 0);
        if (sortBy === "forks") return (b.forks_count || 0) - (a.forks_count || 0);
        if (sortBy === "updated") return new Date(b.updated_at) - new Date(a.updated_at);
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return 0;
      });
  }, [repos, searchTerm, selectedLang, sortBy]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-8 pt-10">
        <div className="flex items-center gap-4">
          <div className="size-20 rounded-full border border-border bg-muted" />
          <div className="space-y-2">
            <div className="h-5 w-44 rounded bg-muted" />
            <div className="h-3 w-28 rounded bg-muted" />
            <div className="h-3 w-56 rounded bg-muted" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-card" />
          ))}
        </div>
        <div className="h-64 rounded-lg border border-border bg-card" />
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="h-36 rounded-lg border border-border bg-card" />
          <div className="h-36 rounded-lg border border-border bg-card" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-md py-20 text-center">
        <div className="rounded-lg border border-border bg-card p-6">
          <AlertCircle className="mx-auto size-5 text-destructive" strokeWidth={1.75} />
          <h2 className="mt-4 text-[14px] font-medium">Couldn&apos;t load this profile</h2>
          <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{error}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.reload()}
            className="mt-5 border-border bg-transparent text-[12px] hover:bg-accent"
          >
            Try again
          </Button>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const joinDate = new Date(profile.created_at).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const metrics = [
    {
      label: "Repositories",
      value: compact(profile.public_repos + (profile.total_private_repos || 0)),
      icon: BookOpen,
    },
    { label: "Stars", value: compact(stats.totalStars), icon: Star },
    { label: "Forks", value: compact(stats.totalForks), icon: GitFork },
    {
      label: "Top language",
      value: topLanguages[0]?.lang || "N/A",
      icon: Code2,
      compactText: true,
    },
  ];

  return (
    <div className="space-y-10 pt-10">
      {/* Identity */}
      <header className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-start">
        <img
          src={profile.avatar_url}
          alt={profile.login}
          className="size-20 shrink-0 rounded-full border border-border object-cover sm:size-24"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {profile.name || profile.login}
            </h1>
            <span className="font-mono text-[13px] text-muted-foreground">
              @{profile.login}
            </span>
            {isOwnProfile && (
              <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                you
              </span>
            )}
          </div>

          {profile.bio && (
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">
              {profile.bio}
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] text-muted-foreground">
            {profile.company && (
              <span className="flex items-center gap-1.5">
                <Building className="size-3.5" strokeWidth={1.75} />
                {profile.company}
              </span>
            )}
            {profile.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="size-3.5" strokeWidth={1.75} />
                {profile.location}
              </span>
            )}
            {profile.blog && (
              <a
                href={profile.blog.startsWith("http") ? profile.blog : `https://${profile.blog}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <LinkIcon className="size-3.5" strokeWidth={1.75} />
                {profile.blog.replace(/^https?:\/\//, "")}
              </a>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3.5" strokeWidth={1.75} />
              Joined {joinDate}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-5 text-[12px] text-muted-foreground">
            <span>
              <strong className="font-mono text-[13px] font-medium text-foreground">
                {compact(profile.followers)}
              </strong>{" "}
              followers
            </span>
            <span>
              <strong className="font-mono text-[13px] font-medium text-foreground">
                {compact(profile.following)}
              </strong>{" "}
              following
            </span>
          </div>
        </div>

        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-8 w-fit gap-1.5 border-border bg-transparent text-[12px] hover:bg-accent"
        >
          <a href={profile.html_url} target="_blank" rel="noopener noreferrer">
            <Github className="size-3.5" />
            GitHub
            <ArrowUpRight className="size-3" />
          </a>
        </Button>
      </header>

      {/* Totals */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="bg-card p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <p className="label-mono text-[10px]">{metric.label}</p>
              <metric.icon
                className="size-3.5 text-muted-foreground/70"
                strokeWidth={1.75}
              />
            </div>
            <p
              className={`mt-3 font-mono font-medium tabular-nums ${
                metric.compactText
                  ? "truncate text-lg leading-6"
                  : "text-xl leading-6"
              }`}
            >
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Contributions */}
      <section>
        <div className="flex items-baseline justify-between border-b border-border pb-3">
          <h2 className="flex items-center gap-2 text-[14px] font-medium">
            <Activity className="size-4 text-muted-foreground" strokeWidth={1.75} />
            Contributions
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <span className="sm:hidden">swipe · 12 mo</span>
            <span className="hidden sm:inline">last 12 months</span>
          </span>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-card p-4">
          <img
            src={`https://ghchart.rshah.org/2da44e/${profile.login}`}
            alt={`${profile.login}'s GitHub contribution chart`}
            className="h-auto w-full min-w-[680px] dark:invert dark:hue-rotate-180"
            loading="lazy"
          />
        </div>
      </section>

      {/* Languages */}
      {topLanguages.length > 0 && (
        <section>
          <div className="flex items-baseline justify-between border-b border-border pb-3">
            <h2 className="flex items-center gap-2 text-[14px] font-medium">
              <Code2 className="size-4 text-muted-foreground" strokeWidth={1.75} />
              Languages
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              by repo count
            </span>
          </div>

          <div className="mt-4 rounded-lg border border-border bg-card p-5">
            <div className="flex h-2 w-full gap-px overflow-hidden rounded-full bg-muted">
              {topLanguages.slice(0, 6).map((item, index) => (
                <div
                  key={item.lang}
                  style={{ width: `${item.percent}%` }}
                  className={`${BAR_SHADES[index % BAR_SHADES.length]} h-full`}
                  title={`${item.lang}: ${item.percent}%`}
                />
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {topLanguages.slice(0, 6).map((item, index) => (
                <div key={item.lang} className="flex items-center gap-2 text-[12px]">
                  <span
                    className={`size-2 shrink-0 rounded-full ${BAR_SHADES[index % BAR_SHADES.length]}`}
                  />
                  <span className="truncate text-foreground/90">{item.lang}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {item.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Repositories */}
      <section>
        <div className="flex flex-col gap-3 border-b border-border pb-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="flex items-baseline gap-2 text-[14px] font-medium">
            <BookOpen className="size-4 self-center text-muted-foreground" strokeWidth={1.75} />
            Repositories
            <span className="font-mono text-[11px] font-normal text-muted-foreground">
              {filteredRepos.length}/{repos.length}
            </span>
          </h2>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            <div className="relative col-span-2 flex items-center sm:col-span-1">
              <Search className="pointer-events-none absolute left-2.5 size-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Find a repo"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="h-8 w-full rounded-md border border-input bg-background pl-8 pr-2 text-[12px] text-foreground placeholder:text-muted-foreground/70 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/20 sm:w-44"
              />
            </div>

            <div className="relative flex items-center">
              <Filter className="pointer-events-none absolute left-2.5 size-3.5 text-muted-foreground" />
              <select
                value={selectedLang}
                onChange={(event) => setSelectedLang(event.target.value)}
                aria-label="Filter by language"
                className="h-8 w-full cursor-pointer appearance-none rounded-md border border-input bg-background pl-8 pr-7 text-[12px] text-muted-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/20"
              >
                <option value="ALL">All languages</option>
                {topLanguages.map((item) => (
                  <option key={item.lang} value={item.lang}>
                    {item.lang} ({item.count})
                  </option>
                ))}
              </select>
            </div>

            <div className="relative flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-2.5 size-3.5 text-muted-foreground" />
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Sort repositories"
                className="h-8 w-full cursor-pointer appearance-none rounded-md border border-input bg-background pl-8 pr-7 text-[12px] text-muted-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/20"
              >
                <option value="stars">Most stars</option>
                <option value="forks">Most forks</option>
                <option value="updated">Recently updated</option>
                <option value="name">Name (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {filteredRepos.length > 0 ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {filteredRepos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-lg border border-dashed border-border py-10 text-center text-[13px] text-muted-foreground">
            No repositories match these filters.
          </div>
        )}
      </section>

      {/* Activity */}
      {events.length > 0 && (
        <section>
          <div className="flex items-baseline justify-between border-b border-border pb-3">
            <h2 className="flex items-center gap-2 text-[14px] font-medium">
              <Activity className="size-4 text-muted-foreground" strokeWidth={1.75} />
              Recent activity
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              public events
            </span>
          </div>

          <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
            {events.slice(0, 6).map((event) => {
              const eventDate = new Date(event.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });

              let eventLabel = event.type.replace("Event", "");
              if (event.type === "PushEvent")
                eventLabel = `Pushed ${event.payload?.commits?.length || 1} commit(s) to`;
              if (event.type === "CreateEvent")
                eventLabel = `Created ${event.payload?.ref_type || "repository"} in`;
              if (event.type === "WatchEvent") eventLabel = "Starred";
              if (event.type === "ForkEvent") eventLabel = "Forked";
              if (event.type === "IssuesEvent") eventLabel = "Opened an issue in";
              if (event.type === "PullRequestEvent") eventLabel = "Opened a pull request in";

              return (
                <li
                  key={event.id}
                  className="flex items-start justify-between gap-4 px-4 py-2.5"
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/70" />
                    <p className="truncate text-[12px] text-muted-foreground">
                      {eventLabel}{" "}
                      <a
                        href={`https://github.com/${event.repo?.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground underline-offset-4 hover:underline"
                      >
                        {event.repo?.name}
                      </a>
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                    {eventDate}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
