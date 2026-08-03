"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { Github, LogOut, LayoutDashboard, Info } from "lucide-react";
import { signIn, signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();

  const handleLogin = async () => {
    await signIn("github");
  };

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800/80 text-white">
      <div className="container mx-auto flex items-center justify-between px-4 lg:px-8 py-3.5 gap-4">
        {/* Brand Logo */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight cursor-pointer flex items-center gap-1.5 shrink-0">
          Git <span className="text-purple-500">View</span>
        </Link>

        {/* Navigation Actions */}
        <div className="flex items-center space-x-2 md:space-x-3">
          <Button
            variant="ghost"
            className="cursor-pointer text-gray-300 hover:text-white hover:bg-gray-800/60 text-xs md:text-sm px-3 py-2"
            onClick={() => router.push("/about")}
          >
            <Info className="w-4 h-4 md:hidden" />
            <span className="hidden md:inline">About</span>
          </Button>

          <Button
            variant="ghost"
            className="cursor-pointer text-gray-300 hover:text-white hover:bg-gray-800/60 text-xs md:text-sm px-3 py-2"
            onClick={() => router.push("/dashboard")}
          >
            <LayoutDashboard className="w-4 h-4 md:hidden" />
            <span className="hidden md:inline">Dashboard</span>
          </Button>

          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none focus:ring-2 focus:ring-purple-500 rounded-full">
                <img
                  width={36}
                  height={36}
                  src={session?.user?.image || "https://github.com/github.png"}
                  alt={session?.user?.name || "User Avatar"}
                  className="rounded-full border border-purple-500/50 cursor-pointer object-cover"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-gray-900 border-gray-800 text-white min-w-[200px]">
                <DropdownMenuLabel className="font-normal text-xs text-gray-400">
                  Signed in as <br />
                  <strong className="text-white font-semibold text-sm truncate block">
                    {session?.user?.name || session?.user?.email}
                  </strong>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-800" />
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard")}
                  className="cursor-pointer hover:bg-purple-950 text-xs flex items-center gap-2"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-purple-400" />
                  Your Dashboard
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-800" />
                <DropdownMenuItem
                  onClick={() => signOut()}
                  className="cursor-pointer hover:bg-red-950 text-red-400 text-xs flex items-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              className="cursor-pointer bg-purple-700 hover:bg-purple-600 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-2 shadow-md transition-all"
              onClick={handleLogin}
            >
              <Github className="w-4 h-4" />
              <span>Sign in</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
