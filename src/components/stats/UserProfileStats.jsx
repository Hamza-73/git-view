"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
  Users,
  UserPlus,
  BookOpen,
  Star,
  GitFork,
  MapPin,
  Building,
  Link as LinkIcon,
  Calendar,
  Search,
  Filter,
  ArrowUpDown,
  Code2,
  Activity,
  Github,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import RepoCard from "./RepoCard";

export default function UserProfileStats({ username, isOwnProfile = false, accessToken = null }) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Sorting state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLang, setSelectedLang] = useState("ALL");
  const [sortBy, setSortBy] = useState("stars"); // "stars", "forks", "updated", "name"

  useEffect(() => {
    let isMounted = true;
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};

        // 1. Fetch Profile
        const profileUrl = isOwnProfile && accessToken
          ? "https://api.github.com/user"
          : `https://api.github.com/users/${encodeURIComponent(username)}`;

        const profileRes = await fetch(profileUrl, { headers });
        if (!profileRes.ok) {
          if (profileRes.status === 404) {
            throw new Error(`GitHub user "${username}" was not found.`);
          }
          if (profileRes.status === 403) {
            throw new Error("GitHub API rate limit exceeded. Please try again later or sign in.");
          }
          throw new Error(`Failed to load profile (${profileRes.status})`);
        }
        const profileData = await profileRes.json();

        // 2. Fetch All Repos (Paginated)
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
        const reposUrl = isOwnProfile && accessToken
          ? "https://api.github.com/user/repos?per_page=100&sort=updated"
          : `https://api.github.com/users/${encodeURIComponent(targetUser)}/repos?per_page=100&sort=updated`;

        const reposData = await fetchRepos(reposUrl);

        // 3. Fetch Recent Public Events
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
          console.warn("Could not fetch events", e);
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

  // Calculated Metrics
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

  // Language Breakdown sorted by count
  const topLanguages = useMemo(() => {
    const entries = Object.entries(stats.languages);
    entries.sort((a, b) => b[1] - a[1]);
    const totalReposWithLang = entries.reduce((acc, curr) => acc + curr[1], 0);
    return entries.map(([lang, count]) => ({
      lang,
      count,
      percent: Math.round((count / totalReposWithLang) * 100),
    }));
  }, [stats.languages]);

  // Filtered & Sorted Repositories
  const filteredRepos = useMemo(() => {
    return repos
      .filter((repo) => {
        const matchesSearch =
          repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase()));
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
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-8">
          <div className="h-44 bg-gray-900/80 rounded-2xl border border-gray-800" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-gray-900/80 rounded-xl border border-gray-800" />
            ))}
          </div>
          <div className="h-96 bg-gray-900/80 rounded-xl border border-gray-800" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="bg-red-950/40 border border-red-900/60 rounded-2xl p-8 backdrop-blur-md">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">User Not Found or Error</h2>
          <p className="text-gray-400 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const joinDate = new Date(profile.created_at).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Profile Header Banner */}
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-950 to-black border border-purple-900/40 rounded-2xl p-6 md:p-8 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
          <div className="relative group">
            <img
              src={profile.avatar_url}
              alt={profile.login}
              className="w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-purple-600/50 shadow-xl object-cover"
            />
            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-1 right-1 bg-purple-700 text-white p-2 rounded-full shadow-lg hover:bg-purple-600 transition-transform transform hover:scale-110"
              title="Open GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

          <div className="flex-1 text-center md:text-left space-y-3">
            <div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-extrabold text-white">
                  {profile.name || profile.login}
                </h1>
                <span className="text-purple-400 font-mono text-sm">@{profile.login}</span>
                {isOwnProfile && (
                  <span className="self-center md:self-auto px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-900/60 text-purple-200 border border-purple-700/50">
                    Your Profile
                  </span>
                )}
              </div>
              {profile.bio && <p className="text-gray-300 text-sm mt-2 max-w-2xl">{profile.bio}</p>}
            </div>

            {/* Profile Meta Info */}
            <div className="flex flex-wrap justify-center md:justify-start gap-y-2 gap-x-5 text-xs text-gray-400">
              {profile.company && (
                <span className="flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-purple-400" />
                  {profile.company}
                </span>
              )}
              {profile.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  {profile.location}
                </span>
              )}
              {profile.blog && (
                <a
                  href={profile.blog.startsWith("http") ? profile.blog : `https://${profile.blog}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-purple-400 transition-colors"
                >
                  <LinkIcon className="w-3.5 h-3.5 text-purple-400" />
                  {profile.blog.replace(/^https?:\/\//, "")}
                </a>
              )}
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-purple-400" /> Joined {joinDate}
              </span>
            </div>

            {/* Social Followers stats */}
            <div className="flex justify-center md:justify-start items-center gap-6 pt-2 text-xs">
              <span className="text-gray-300">
                <strong className="text-white text-sm font-semibold">{profile.followers}</strong>{" "}
                <span className="text-gray-400">followers</span>
              </span>
              <span className="text-gray-300">
                <strong className="text-white text-sm font-semibold">{profile.following}</strong>{" "}
                <span className="text-gray-400">following</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 flex items-center gap-4 hover:border-purple-500/40 transition-colors">
          <div className="p-3 bg-purple-950/80 text-purple-400 rounded-lg border border-purple-800/40">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-medium">Repositories</p>
            <p className="text-xl font-bold text-white">{profile.public_repos + (profile.total_private_repos || 0)}</p>
          </div>
        </div>

        <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 flex items-center gap-4 hover:border-yellow-500/40 transition-colors">
          <div className="p-3 bg-yellow-950/80 text-yellow-400 rounded-lg border border-yellow-800/40">
            <Star className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-medium">Total Stars</p>
            <p className="text-xl font-bold text-white">{stats.totalStars}</p>
          </div>
        </div>

        <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 flex items-center gap-4 hover:border-blue-500/40 transition-colors">
          <div className="p-3 bg-blue-950/80 text-blue-400 rounded-lg border border-blue-800/40">
            <GitFork className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-medium">Total Forks</p>
            <p className="text-xl font-bold text-white">{stats.totalForks}</p>
          </div>
        </div>

        <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 flex items-center gap-4 hover:border-emerald-500/40 transition-colors">
          <div className="p-3 bg-emerald-950/80 text-emerald-400 rounded-lg border border-emerald-800/40">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-medium">Top Language</p>
            <p className="text-base font-bold text-white truncate max-w-[100px]">
              {topLanguages[0]?.lang || "N/A"}
            </p>
          </div>
        </div>
      </div>

      {/* GitHub Contribution Graph & Activity Chart */}
      <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400" /> GitHub Contribution Graph
          </h2>
          <span className="text-xs text-gray-400">Past year contributions</span>
        </div>

        {/* Contribution Heatmap SVG */}
        <div className="overflow-x-auto bg-gray-950/80 p-4 rounded-xl border border-gray-800 flex justify-center items-center">
          <img
            src={`https://ghchart.rshah.org/9333ea/${profile.login}`}
            alt={`${profile.login}'s GitHub Contribution Chart`}
            className="w-full min-w-[700px] h-auto rounded invert-[0.15] contrast-125"
            loading="lazy"
          />
        </div>
      </div>

      {/* Language Distribution Breakdown */}
      {topLanguages.length > 0 && (
        <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Code2 className="w-4 h-4 text-purple-400" /> Language Distribution
          </h2>

          {/* Bar Visualization */}
          <div className="h-3 w-full bg-gray-950 rounded-full flex overflow-hidden gap-0.5 border border-gray-800">
            {topLanguages.slice(0, 6).map((item, idx) => {
              const bgColors = [
                "bg-purple-500",
                "bg-blue-500",
                "bg-yellow-400",
                "bg-emerald-500",
                "bg-pink-500",
                "bg-orange-500",
              ];
              return (
                <div
                  key={item.lang}
                  style={{ width: `${item.percent}%` }}
                  className={`${bgColors[idx % bgColors.length]} h-full transition-all`}
                  title={`${item.lang}: ${item.percent}%`}
                />
              );
            })}
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
            {topLanguages.slice(0, 6).map((item) => (
              <div key={item.lang} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                <span className="text-gray-300 font-medium">{item.lang}</span>
                <span className="text-gray-500">({item.percent}%)</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Repositories Browser & Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-400" />
              Repositories
              <span className="text-xs bg-purple-950 text-purple-300 px-2 py-0.5 rounded-full border border-purple-800/40">
                {filteredRepos.length} of {repos.length}
              </span>
            </h2>
          </div>

          {/* Controls: Search, Language Filter, Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[180px]">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
              <input
                type="text"
                placeholder="Find repo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Language filter */}
            <div className="flex items-center gap-1.5 bg-gray-950 border border-gray-800 rounded-lg px-2 py-1 text-xs">
              <Filter className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="bg-transparent text-gray-300 focus:outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-gray-900 text-white">
                  All Languages
                </option>
                {topLanguages.map((item) => (
                  <option key={item.lang} value={item.lang} className="bg-gray-900 text-white">
                    {item.lang} ({item.count})
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-gray-950 border border-gray-800 rounded-lg px-2 py-1 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-gray-300 focus:outline-none cursor-pointer"
              >
                <option value="stars" className="bg-gray-900 text-white">
                  Most Stars
                </option>
                <option value="forks" className="bg-gray-900 text-white">
                  Most Forks
                </option>
                <option value="updated" className="bg-gray-900 text-white">
                  Recently Updated
                </option>
                <option value="name" className="bg-gray-900 text-white">
                  Name (A-Z)
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Repos Grid */}
        {filteredRepos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRepos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-900/40 rounded-xl border border-gray-800">
            <p className="text-gray-400 text-sm">No repositories found matching your filters.</p>
          </div>
        )}
      </div>

      {/* Recent Public Activity Timeline */}
      {events.length > 0 && (
        <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400" /> Recent Public Activity
          </h2>
          <div className="space-y-3">
            {events.slice(0, 5).map((event) => {
              const eventDate = new Date(event.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });
              let eventLabel = event.type.replace("Event", "");
              if (event.type === "PushEvent") eventLabel = `Pushed ${event.payload?.commits?.length || 1} commit(s) to`;
              if (event.type === "CreateEvent") eventLabel = `Created ${event.payload?.ref_type || "repo"} in`;
              if (event.type === "WatchEvent") eventLabel = "Starred repo";
              if (event.type === "ForkEvent") eventLabel = "Forked repo";

              return (
                <div key={event.id} className="flex items-center justify-between text-xs border-b border-gray-800/50 pb-2">
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
                    <span className="text-gray-400">{eventLabel}</span>
                    <a
                      href={`https://github.com/${event.repo?.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-300 font-semibold hover:underline truncate"
                    >
                      {event.repo?.name}
                    </a>
                  </div>
                  <span className="text-gray-500 text-[11px] shrink-0">{eventDate}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
