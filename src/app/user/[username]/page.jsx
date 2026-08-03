"use client";

import React from "react";
import { useSession } from "next-auth/react";
import UserProfileStats from "@/components/stats/UserProfileStats";
import { useParams } from "next/navigation";

export default function UserStatsPage() {
  const params = useParams();
  const username = params?.username;
  const { data: session } = useSession();

  const decodedUsername = username ? decodeURIComponent(username) : "";

  return (
    <div className="min-h-screen bg-black text-white pb-16">
      <UserProfileStats
        username={decodedUsername}
        isOwnProfile={false}
        accessToken={session?.accessToken}
      />
    </div>
  );
}
