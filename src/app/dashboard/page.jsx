"use client";

import { useSession, signIn } from "next-auth/react";
import Link from "next/link";
import { Github, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import UserProfileStats from "@/components/stats/UserProfileStats";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="animate-pulse space-y-8">
          <div className="flex items-center gap-4">
            <div className="size-20 rounded-full border border-border bg-muted" />
            <div className="space-y-2">
              <div className="h-5 w-40 rounded bg-muted" />
              <div className="h-3 w-24 rounded bg-muted" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-card" />
            ))}
          </div>
          <div className="h-72 rounded-lg border border-border bg-card" />
        </div>
        <p className="mt-6 font-mono text-[11px] text-muted-foreground">Loading profile…</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
        <div className="w-full max-w-sm rounded-lg border border-border bg-card p-6">
          <div className="flex size-10 items-center justify-center rounded-md border border-border bg-muted text-muted-foreground">
            <Lock className="size-4" strokeWidth={1.75} />
          </div>
          <h1 className="mt-5 text-lg font-semibold tracking-tight">Sign in to continue</h1>
          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
            Connect GitHub to read your private repositories and lift the API
            rate limit. Public accounts can be searched without signing in.
          </p>

          <Button
            onClick={() => signIn("github")}
            className="mt-6 h-10 w-full gap-2 text-[13px] font-medium"
          >
            <Github className="size-4" />
            Sign in with GitHub
          </Button>

          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            or{" "}
            <Link href="/search" className="text-foreground underline-offset-4 hover:underline">
              search a public profile
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6">
      <UserProfileStats
        isOwnProfile={true}
        username={session.user?.name || session.user?.email}
        accessToken={session.accessToken}
      />
    </div>
  );
}
