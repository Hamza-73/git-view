import {
  FolderGit2,
  Code2,
  Star,
  Grid3x3,
  Activity,
  Link2,
} from "lucide-react";

const FEATURES = [
  {
    icon: FolderGit2,
    title: "Repository browser",
    description:
      "Search by name or description, filter by language, and sort by stars, forks, or last update.",
  },
  {
    icon: Code2,
    title: "Language mix",
    description:
      "Every repository counted by its primary language and shown as a single percentage bar.",
  },
  {
    icon: Star,
    title: "Stars & forks",
    description:
      "Totals summed across all your public repositories, including private ones when you sign in.",
  },
  {
    icon: Grid3x3,
    title: "Contribution heatmap",
    description:
      "A full year of GitHub contributions rendered as one matrix, from quiet weeks to busy ones.",
  },
  {
    icon: Activity,
    title: "Recent activity",
    description:
      "Pushes, stars, forks, and new repositories, ordered newest first with the date attached.",
  },
  {
    icon: Link2,
    title: "Public profiles",
    description:
      "Every result lives at a plain URL you can share. Looking up a public account needs no login.",
  },
];

export default function Feature() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <p className="label-mono">Features</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            What it actually does.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
            Six things, all built on data that is already public. No generated
            summaries, no invented metrics.
          </p>
        </div>

        <div className="hairline-grid mt-10 grid sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 transition-colors hover:bg-accent/40"
            >
              <div className="flex items-center justify-between">
                <feature.icon
                  className="size-4 text-muted-foreground transition-colors group-hover:text-foreground"
                  strokeWidth={1.75}
                />
                <span className="font-mono text-[10px] tabular-nums text-muted-foreground/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-8 text-[14px] font-medium">{feature.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
