"use client";

import { ArrowRight, Github, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import ProductPreview from "./product-preview";

export default function Hero() {
  const router = useRouter();
  const { data: session } = useSession();

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        <div>
          <p className="label-mono flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            GitHub analytics
          </p>

          <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">
            GitHub stats,
            <br />
            <span className="text-muted-foreground">without the noise.</span>
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Repositories, stars, forks, language mix, and a year of contributions for
            any public GitHub account. No dashboards to configure, no data stored.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              onClick={() => router.push("/dashboard")}
              className="h-11 px-5 text-[13px] font-medium"
            >
              Open dashboard
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => router.push("/search")}
              className="h-11 border-border bg-transparent px-5 text-[13px] font-medium hover:bg-accent"
            >
              <Search className="size-4" />
              Search a profile
            </Button>
          </div>

          <p className="mt-4 flex items-center gap-2 text-[12px] text-muted-foreground">
            <Github className="size-3.5" />
            {session ? (
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="text-foreground underline-offset-4 hover:underline"
              >
                Signed in as {session.user?.name}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => signIn("github")}
                className="text-foreground underline-offset-4 hover:underline"
              >
                Sign in with GitHub
              </button>
            )}
            <span>for private repos and a higher rate limit.</span>
          </p>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-5">
            {[
              ["Search", "no signup"],
              ["Data", "GitHub API"],
              ["Theme", "light / dark"],
            ].map(([term, detail]) => (
              <div key={term}>
                <dt className="label-mono text-[10px]">{term}</dt>
                <dd className="mt-1 font-mono text-[11px] text-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <span>Preview</span>
            <span>sample data</span>
          </div>
          <ProductPreview />
        </div>
      </div>
    </section>
  );
}
