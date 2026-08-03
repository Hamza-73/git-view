"use client";

import React from "react";
import { MoveRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";

export default function Hero() {
  const router = useRouter();
  const { data: session } = useSession();

  return (
    <section className="relative bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white lg:py-36 py-20 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/80 text-purple-300 border border-purple-800/50 mb-6">
              ✨ GitHub Analytics & Developer Profiles
            </span>
            <h1 className="lg:text-7xl text-4xl font-extrabold mb-6 tracking-tight leading-tight">
              Visualize Your <span className="text-purple-500">GitHub</span> Repositories & Stats
            </h1>
            <p className="text-lg md:text-xl mb-10 text-gray-400 max-w-2xl mx-auto">
              Track repository metrics, star counts, language distributions, and commit activities effortlessly with Git View.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              className="cursor-pointer bg-purple-700 hover:bg-purple-600 text-white px-8 py-6 rounded-xl font-bold shadow-lg shadow-purple-950/50 transition-all text-base"
              size="lg"
              onClick={() => router.push("/dashboard")}
            >
              View Dashboard <MoveRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              className="cursor-pointer bg-gray-900 hover:bg-gray-800 text-white border border-gray-800 px-8 py-6 rounded-xl font-bold shadow-lg transition-all text-base"
              size="lg"
              onClick={() => (session ? router.push("/dashboard") : signIn("github"))}
            >
              <Github className="mr-2 w-5 h-5 text-purple-400" />
              {session ? "Go to Profile" : "Sign in with GitHub"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
