const STEPS = [
  {
    title: "Sign in, or don't",
    description:
      "GitHub OAuth is only needed for private repositories and the higher rate limit. Public accounts work without an account.",
  },
  {
    title: "Pick a username",
    description:
      "Type any GitHub handle on the search page, or open your own dashboard straight from the header.",
  },
  {
    title: "Read the numbers",
    description:
      "Repositories, language mix, totals, a year of contributions, and the most recent public events.",
  },
];

const ENDPOINTS = [
  ["GET", "/users/{username}"],
  ["GET", "/users/{username}/repos"],
  ["GET", "/users/{username}/events"],
];

export default function HowItWorks() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <p className="label-mono">How it works</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            Three steps, one screen.
          </h2>

          <ol className="mt-8 space-y-0">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[2rem_1fr] gap-4 border-t border-border py-5 first:border-t-0 first:pt-0"
              >
                <span className="pt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[14px] font-medium">{step.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:pt-16">
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                requests
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                200 ok
              </span>
            </div>

            <div className="space-y-2.5 p-4 font-mono text-[12px] leading-relaxed">
              {ENDPOINTS.map(([method, path]) => (
                <p key={path} className="flex gap-3">
                  <span className="shrink-0 text-primary">{method}</span>
                  <span className="truncate text-foreground/90">{path}</span>
                </p>
              ))}
            </div>

            <dl className="grid grid-cols-3 divide-x divide-border border-t border-border">
              {[
                ["Auth", "OAuth"],
                ["Storage", "none"],
                ["Tracking", "none"],
              ].map(([term, value]) => (
                <div key={term} className="px-4 py-3">
                  <dt className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    {term}
                  </dt>
                  <dd className="mt-1 font-mono text-[11px]">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="border-t border-border px-4 py-3 font-mono text-[10px] leading-relaxed text-muted-foreground">
              60 requests/hour unauthenticated · 5,000 when signed in
            </p>
          </div>

          <p className="mt-3 text-right font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            read straight from GitHub
          </p>
        </div>
      </div>
    </section>
  );
}
