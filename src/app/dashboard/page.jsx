"use client";

import React from "react";
import { useSession, signIn } from "next-auth/react";
import { Github, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import UserProfileStats from "@/components/stats/UserProfileStats";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
        <div className="animate-pulse flex items-center gap-3 text-purple-400 font-medium">
          <Github className="w-6 h-6 animate-spin" /> Loading your GitHub profile...
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-[80vh] bg-black text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-gray-900/60 border border-purple-900/40 backdrop-blur-xl rounded-2xl p-8 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 bg-purple-950/80 border border-purple-800/50 rounded-2xl flex items-center justify-center mx-auto text-purple-400">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Sign in to Git View</h1>
            <p className="text-gray-400 text-sm">
              Connect your GitHub account to view your private & public stats, repository analytics, and commit activity.
            </p>
          </div>

          <Button
            onClick={() => signIn("github")}
            className="w-full bg-purple-700 hover:bg-purple-600 text-white py-6 rounded-xl font-semibold flex items-center justify-center gap-3 cursor-pointer shadow-lg shadow-purple-950/50 transition-all"
          >
            <Github className="w-5 h-5" />
            <span>Sign in with GitHub</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pb-16">
      <UserProfileStats
        isOwnProfile={true}
        username={session.user?.name || session.user?.email}
        accessToken={session.accessToken}
      />
    </div>
  );
}
