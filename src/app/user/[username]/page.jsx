"use client";

import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import UserProfileStats from "@/components/stats/UserProfileStats";

export default function UserStatsPage() {
  const params = useParams();
  const username = params?.username;
  const { data: session } = useSession();
  const decodedUsername = username ? decodeURIComponent(username) : "";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6">
      <UserProfileStats
        username={decodedUsername}
        isOwnProfile={false}
        accessToken={session?.accessToken}
      />
    </div>
  );
}
