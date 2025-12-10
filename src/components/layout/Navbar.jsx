"use client";
import { Button } from "@/components/ui/button";
import React, { useEffect } from "react";
import { Github } from "lucide-react";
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
import Image from "next/image";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const handleLogin = async () => {
    await signIn("github");
  };
  useEffect(() => {
    console.log("session", session);
  }, [session]);
  return (
    <>
      <div>
        <nav className="py-4 text-white">
          <div className="container mx-auto flex justify-between items-center px-2 lg:px-8">
            <Link href="/" className="text-2xl font-semibold cursor-pointer">
              Git <span className="text-purple-700">View</span>
            </Link>
            <div className="flex space-x-4">
              <Button
                className={
                  "cursor-pointer px-3 py-5 bg-transparent hover:text-purple-700 hover:bg-transparent"
                }
                onClick={() => router.push("/about")}
              >
                About
              </Button>
              <Button
                className={
                  "cursor-pointer px-3 py-5 bg-transparent hover:bg-gray-700"
                }
              >
                Dashboard
              </Button>
              {session ? (
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Image
                      width={40}
                      height={40}
                      src={session?.user?.image}
                      className="rounded-full cursor-pointer"
                    />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel onClick={() => signOut()}>
                      Sign Out
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Billing</DropdownMenuItem>
                    <DropdownMenuItem>Team</DropdownMenuItem>
                    <DropdownMenuItem>Subscription</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  className={
                    "cursor-pointer px-3 py-5 bg-purple-800 hover:bg-purple-700 flex gap-3"
                  }
                  onClick={handleLogin}
                >
                  <Github />
                  <span>Sign in</span>
                </Button>
              )}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
