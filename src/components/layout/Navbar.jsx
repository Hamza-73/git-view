"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, LogOut, LayoutDashboard, Info, Search, Menu } from "lucide-react";
import Logo from "./logo";
import ThemeToggle from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LINKS = [
  { href: "/search", label: "Search", icon: Search },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/about", label: "About", icon: Info },
];

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/dashboard"
      ? pathname.startsWith("/dashboard") || pathname.startsWith("/user")
      : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
                  isActive(link.href)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />

          <span className="mx-1 hidden h-4 w-px bg-border sm:block" aria-hidden="true" />

          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
                <img
                  width={28}
                  height={28}
                  src={session?.user?.image || "https://github.com/github.png"}
                  alt={session?.user?.name || "Account"}
                  className="size-7 cursor-pointer rounded-full border border-border object-cover"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 border-border bg-popover p-1.5 text-popover-foreground"
              >
                <DropdownMenuLabel className="px-2 py-1.5 font-normal">
                  <span className="label-mono block text-[10px]">Signed in as</span>
                  <span className="mt-1 block truncate text-[13px] font-medium">
                    {session?.user?.name || session?.user?.email}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem asChild className="cursor-pointer text-[13px]">
                  <Link href="/dashboard" className="flex items-center gap-2">
                    <LayoutDashboard className="size-3.5" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem
                  onClick={() => signOut()}
                  className="cursor-pointer text-[13px] text-destructive focus:text-destructive"
                >
                  <LogOut className="size-3.5" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              size="sm"
              onClick={() => signIn("github")}
              aria-label="Sign in with GitHub"
              className="h-8 gap-2 px-3 text-[13px] font-medium"
            >
              <Github className="size-3.5" />
              <span className="hidden sm:inline">Sign in</span>
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
              >
                <Menu className="size-4" strokeWidth={1.75} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-48 border-border bg-popover p-1.5 text-popover-foreground"
            >
              {LINKS.map((link) => (
                <DropdownMenuItem key={link.href} asChild className="cursor-pointer text-[13px]">
                  <Link href={link.href} className="flex items-center gap-2">
                    <link.icon className="size-3.5" />
                    {link.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
