"use client";

import React, { useState, useEffect } from "react";
import { Search, X, User, ArrowRight, History } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const POPULAR_USERS = ["torvalds", "gaearon", "shadcn", "vercel", "facebook"];

export default function UserSearchBar({ initialValue = "", placeholder = "Search GitHub username..." }) {
  const [input, setInput] = useState(initialValue);
  const [recentSearches, setRecentSearches] = useState([]);
  const router = useRouter();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("git_view_recent_searches");
      if (stored) setRecentSearches(JSON.parse(stored));
    } catch (e) {
      console.error(e);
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
      console.error(e);
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    const username = input.trim();
    if (!username) return;
    saveRecentSearch(username);
    router.push(`/user/${encodeURIComponent(username)}`);
  };

  const handleSelectUser = (username) => {
    setInput(username);
    saveRecentSearch(username);
    router.push(`/user/${encodeURIComponent(username)}`);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <div className="relative w-full flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-purple-400 pointer-events-none" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-12 pr-28 py-3.5 bg-gray-950/80 border border-purple-900/40 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm shadow-inner"
          />
          {input && (
            <button
              type="button"
              onClick={() => setInput("")}
              className="absolute right-24 text-gray-500 hover:text-white p-1 rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <Button
            type="submit"
            className="absolute right-2 bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-md transition-all"
          >
            Search <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-gray-500 flex items-center gap-1">Popular:</span>
        {POPULAR_USERS.map((user) => (
          <button
            key={user}
            onClick={() => handleSelectUser(user)}
            className="bg-gray-900 hover:bg-purple-950 text-gray-300 hover:text-purple-300 border border-gray-800 hover:border-purple-700/50 px-2.5 py-1 rounded-full transition-all cursor-pointer flex items-center gap-1"
          >
            <User className="w-3 h-3 text-purple-400" />
            {user}
          </button>
        ))}
      </div>

      {recentSearches.length > 0 && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-gray-500 flex items-center gap-1">
            <History className="w-3 h-3 text-gray-500" /> Recent:
          </span>
          {recentSearches.map((user) => (
            <button
              key={user}
              onClick={() => handleSelectUser(user)}
              className="bg-gray-900/50 hover:bg-gray-800 text-gray-400 hover:text-white border border-gray-800 px-2 py-0.5 rounded transition-all cursor-pointer"
            >
              {user}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
