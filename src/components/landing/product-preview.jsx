const CONTRIBUTION_LEVELS = [
  "bg-muted",
  "bg-[#9be9a8] dark:bg-[#0e4429]",
  "bg-[#40c463] dark:bg-[#006d32]",
  "bg-[#30a14e] dark:bg-[#26a641]",
  "bg-[#216e39] dark:bg-[#39d353]",
];

function levelFor(index) {
  const n = (index * 2654435761 + 1013904223) % 100;
  if (n < 36) return 0;
  if (n < 62) return 1;
  if (n < 81) return 2;
  if (n < 93) return 3;
  return 4;
}

const STATS = [
  { label: "Repos", value: "48" },
  { label: "Stars", value: "2.4k" },
  { label: "Forks", value: "318" },
  { label: "Languages", value: "9" },
];

const LANGUAGES = [
  { name: "TypeScript", width: 38, className: "bg-primary" },
  { name: "Go", width: 26, className: "bg-primary/65" },
  { name: "Rust", width: 16, className: "bg-primary/35" },
  { name: "CSS", width: 12, className: "bg-muted-foreground/40" },
  { name: "Other", width: 8, className: "bg-muted-foreground/20" },
];

export default function ProductPreview() {
  return (
    <div
      className="relative overflow-hidden rounded-lg border border-border bg-card shadow-sm"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span className="text-foreground">git-view</span>
          <span className="text-border">/</span>
          <span>dashboard</span>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" />
          live
        </span>
      </div>

      <div className="space-y-4 p-4">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-full border border-border bg-muted font-mono text-[11px] text-muted-foreground">
            JD
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium leading-tight">Jordan Davis</p>
            <p className="font-mono text-[11px] text-muted-foreground">@jordandavis</p>
          </div>
          <span className="ml-auto rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            you
          </span>
        </div>

        <div className="grid grid-cols-4 divide-x divide-border overflow-hidden rounded-md border border-border">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-2.5 py-2">
              <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-0.5 font-mono text-[13px] font-medium tabular-nums">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Languages
            </p>
            <p className="font-mono text-[10px] text-muted-foreground">by repo count</p>
          </div>
          <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-muted">
            {LANGUAGES.map((lang) => (
              <div
                key={lang.name}
                className={lang.className}
                style={{ width: `${lang.width}%` }}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {LANGUAGES.map((lang) => (
              <span
                key={lang.name}
                className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground"
              >
                <span className={`size-1.5 rounded-full ${lang.className}`} />
                {lang.name}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Contributions
            </p>
            <p className="font-mono text-[10px] text-muted-foreground">1,284 this year</p>
          </div>
          <div className="overflow-hidden rounded-md border border-border bg-background/40 p-2.5">
            <div className="grid grid-flow-col grid-rows-7 gap-[2px] [grid-auto-columns:minmax(0,1fr)]">
              {Array.from({ length: 364 }).map((_, index) => (
                <span
                  key={index}
                  className={`aspect-square w-full rounded-[1.5px] ${CONTRIBUTION_LEVELS[levelFor(index)]}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
