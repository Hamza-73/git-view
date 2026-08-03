"use client";

import React from "react";
import UserSearchBar from "@/components/stats/UserSearchBar";
import { Search, Sparkles, TrendingUp, Users, Github, ArrowRight } from "lucide-react";
import Link from "next/link";

const FEATURED_PROFILES = [
  { username: "torvalds", name: "Linus Torvalds", bio: "Creator of Linux & Git", avatar: "https://github.com/torvalds.png" },
  { username: "gaearon", name: "Dan Abramov", bio: "Co-author of Redux & Create React App", avatar: "https://github.com/gaearon.png" },
  { username: "shadcn", name: "shadcn", bio: "Creator of shadcn/ui & Taxonomy", avatar: "https://github.com/shadcn.png" },
  { username: "yyx990803", name: "Evan You", bio: "Creator of Vue.js & Vite", avatar: "https://github.com/yyx990803.png" },
  { username: "rich-harris", name: "Rich Harris", bio: "Creator of Svelte & Rollup", avatar: "https://github.com/rich-harris.png" },
  { username: "tj", name: "TJ Holowaychuk", bio: "Apex, Apex Ping, Express.js creator", avatar: "https://github.com/tj.png" },
];

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Title */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/80 text-purple-300 border border-purple-800/50">
            <Sparkles className="w-3.5 h-3.5" /> Explore Any GitHub Developer
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Search GitHub <span className="text-purple-500">Profiles</span>
          </h1>
          <p className="text-gray-400 text-base max-w-xl mx-auto">
            Analyze repository metrics, language breakdowns, star counts, and contribution activity for any developer on GitHub.
          </p>
        </div>

        {/* Search Bar */}
        <UserSearchBar placeholder="Enter GitHub username (e.g. torvalds, gaearon)..." />

        {/* Featured Profiles Section */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" /> Featured Developers
            </h2>
            <span className="text-xs text-gray-500">Popular open-source builders</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {FEATURED_PROFILES.map((profile) => (
              <Link
                key={profile.username}
                href={`/user/${profile.username}`}
                className="group bg-gray-900/60 border border-gray-800 hover:border-purple-500/50 rounded-xl p-4 flex items-center gap-4 transition-all duration-300 hover:shadow-lg hover:shadow-purple-950/30"
              >
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-12 h-12 rounded-full border border-purple-600/40 group-hover:scale-105 transition-transform"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors truncate">
                    {profile.name}
                  </h3>
                  <p className="text-xs text-purple-400 font-mono">@{profile.username}</p>
                  <p className="text-[11px] text-gray-400 truncate mt-1">{profile.bio}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
