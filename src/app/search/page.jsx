"use client";

import UserSearchBar from "@/components/stats/UserSearchBar";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const FEATURED_PROFILES = [
  { username: "torvalds", name: "Linus Torvalds", bio: "Creator of Linux & Git" },
  { username: "gaearon", name: "Dan Abramov", bio: "Co-author of Redux & Create React App" },
  { username: "shadcn", name: "shadcn", bio: "Creator of shadcn/ui" },
  { username: "yyx990803", name: "Evan You", bio: "Creator of Vue.js & Vite" },
  { username: "rich-harris", name: "Rich Harris", bio: "Creator of Svelte & Rollup" },
  { username: "tj", name: "TJ Holowaychuk", bio: "Creator of Express.js" },
];

export default function SearchPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="label-mono">Explore</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Search GitHub profiles
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
          Repository counts, star and fork totals, language mix, and a year of
          contributions. Any public account, no sign-in.
        </p>
        <div className="mt-8">
          <UserSearchBar placeholder="Enter a GitHub username…" />
        </div>
      </div>

      <section className="mt-16">
        <div className="flex items-baseline justify-between border-b border-border pb-3">
          <h2 className="text-[14px] font-medium">Featured developers</h2>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            popular open source
          </span>
        </div>

        <ul className="hairline-grid mt-6 grid sm:grid-cols-2">
          {FEATURED_PROFILES.map((profile) => (
            <li key={profile.username}>
              <Link
                href={`/user/${profile.username}`}
                className="group flex items-center gap-3 p-4 transition-colors hover:bg-accent/40"
              >
                <img
                  src={`https://github.com/${profile.username}.png`}
                  alt=""
                  width={36}
                  height={36}
                  loading="lazy"
                  className="size-9 shrink-0 rounded-full border border-border object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <h3 className="truncate text-[13px] font-medium">{profile.name}</h3>
                    <span className="truncate font-mono text-[11px] text-muted-foreground">
                      @{profile.username}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[12px] text-muted-foreground">
                    {profile.bio}
                  </p>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
