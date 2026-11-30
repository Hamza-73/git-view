import Link from "next/link";
import { Github } from "lucide-react";
import Logo from "./logo";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs space-y-3">
          <Logo />
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            GitHub stats for any public account. Reads the GitHub API directly, with no
            database, no tracking.
          </p>
        </div>

        <div className="flex gap-12 sm:gap-16">
          <div className="space-y-2.5">
            <p className="label-mono text-[10px]">Product</p>
            <Link href="/dashboard" className="block text-[13px] text-muted-foreground transition-colors hover:text-foreground">
              Dashboard
            </Link>
            <Link href="/search" className="block text-[13px] text-muted-foreground transition-colors hover:text-foreground">
              Search profiles
            </Link>
            <Link href="/about" className="block text-[13px] text-muted-foreground transition-colors hover:text-foreground">
              About
            </Link>
          </div>

          <div className="space-y-2.5">
            <p className="label-mono text-[10px]">Elsewhere</p>
            <a
              href="https://github.com/Hamza-73"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="size-3.5" />
              GitHub
            </a>
            <a
              href="https://docs.github.com/en/rest"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub API
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-4 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Hamza-73</p>
          <p>Not affiliated with GitHub, Inc.</p>
        </div>
      </div>
    </footer>
  );
}
