import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const PRINCIPLES = [
  {
    term: "Direct reads",
    description: "Data is fetched in the browser from api.github.com. There is no proxy database in between.",
  },
  {
    term: "No storage",
    description: "Nothing about you is saved server-side. Theme and recent searches stay in localStorage.",
  },
  {
    term: "No tracking",
    description: "No analytics scripts, no cookies beyond the optional auth session, no ad pixels.",
  },
  {
    term: "Optional auth",
    description: "GitHub OAuth exists only for private repositories and a higher API rate limit.",
  },
];

const STACK = [
  ["Framework", "Next.js 15 · App Router"],
  ["Styling", "Tailwind CSS v4"],
  ["Components", "Radix UI primitives"],
  ["Auth", "NextAuth.js · GitHub OAuth"],
  ["Type", "Geist Sans & Geist Mono"],
  ["Icons", "Lucide"],
];

const NOT_INCLUDED = [
  "AI-written contribution summaries",
  "Pull request analytics",
  "Leaderboards or scoring",
  "Server-side profiles or a database",
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:py-20">
      <header className="max-w-2xl">
        <p className="label-mono">About</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          A thin layer over the GitHub API.
        </h1>
        <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
          git-view reads a public GitHub profile, lays the numbers out in a fixed
          grid, and gets out of the way. It is deliberately small.
        </p>
      </header>

      <section className="mt-14 grid gap-10 border-t border-border pt-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="space-y-4 text-[14px] leading-relaxed text-muted-foreground">
          <p>
            Most developer dashboards try to be a product: accounts, charts,
            recommendations, generated summaries. git-view does one thing: it
            shows what GitHub already knows about an account, using the same data
            you could read yourself.
          </p>
          <p>
            Every figure on a profile page comes from a REST request listed
            openly on the page. Star totals are a sum, language percentages are
            counts, and the contribution heatmap is GitHub&apos;s own chart. If a
            number looks wrong, it is wrong at the source.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card">
          <div className="border-b border-border px-4 py-3">
            <p className="label-mono text-[10px]">Principles</p>
          </div>
          <dl>
            {PRINCIPLES.map((item) => (
              <div key={item.term} className="border-b border-border px-4 py-3 last:border-b-0">
                <dt className="font-mono text-[11px] text-foreground">{item.term}</dt>
                <dd className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="border-b border-border pb-3 text-[14px] font-medium">Stack</h2>
          <dl className="mt-1">
            {STACK.map(([term, value]) => (
              <div
                key={term}
                className="flex items-baseline justify-between gap-6 border-b border-border py-2.5"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {term}
                </dt>
                <dd className="text-right font-mono text-[12px]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="border-b border-border pb-3 text-[14px] font-medium">
            Not included, on purpose
          </h2>
          <ul className="mt-1">
            {NOT_INCLUDED.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border-b border-border py-2.5 text-[13px] text-muted-foreground"
              >
                <X className="size-3.5 shrink-0 text-muted-foreground/50" strokeWidth={1.75} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
        <p className="text-[13px] text-muted-foreground">
          Start with a public account, or open your own dashboard.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button asChild size="lg" className="h-10 px-4 text-[13px] font-medium">
            <Link href="/dashboard">
              Open dashboard
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-10 border-border bg-transparent px-4 text-[13px] font-medium hover:bg-accent"
          >
            <Link href="/search">
              <Search className="size-4" />
              Search profiles
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
