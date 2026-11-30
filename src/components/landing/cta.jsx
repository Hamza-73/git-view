import UserSearchBar from "@/components/stats/UserSearchBar";

export default function CallToAction() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
        <p className="label-mono">Start here</p>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          Look up any GitHub account.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
          Public profiles need no sign-in. Sign in only when you want private
          repositories and a higher API limit.
        </p>

        <div className="mt-8">
          <UserSearchBar showPopular={false} />
        </div>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          No account · No email · No storage
        </p>
      </div>
    </section>
  );
}
